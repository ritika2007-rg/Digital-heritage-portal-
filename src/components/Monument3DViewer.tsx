import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
  ZoomIn,
  ZoomOut,
  AlertTriangle,
  Loader2,
} from 'lucide-react';
import { HERITAGE_SITES } from '../data/heritageData';
import { ModelKey } from '../types';
import { BuiltMonument, buildMonumentModel, disposeObject3D } from '../three/monumentModels';
import { createProceduralTexturePack, ProceduralTexturePack } from '../three/proceduralTextures';

interface Monument3DViewerProps {
  selectedSiteId: ModelKey;
  onSelectSite: (id: ModelKey) => void;
}

type LightingPreset = 'day' | 'dusk';

export function Monument3DViewer({ selectedSiteId, onSelectSite }: Monument3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [autoRotate, setAutoRotate] = useState(false);
  const [lighting, setLighting] = useState<LightingPreset>('dusk');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(true);

  const autoRotateRef = useRef(autoRotate);
  const lightingRef = useRef<LightingPreset>(lighting);
  const activeSite = HERITAGE_SITES.find((s) => s.id === selectedSiteId) || HERITAGE_SITES[0];

  const engineRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    controls: OrbitControls;
    textures: ProceduralTexturePack;
    currentMonument: BuiltMonument | null;
    keyLight: THREE.DirectionalLight;
    rimLight: THREE.DirectionalLight;
    hemiLight: THREE.HemisphereLight;
    isSoftwareGl: boolean;
    targetCamPos: THREE.Vector3 | null;
    targetLookAt: THREE.Vector3 | null;
    requestRender: () => void;
    loadMonument: (id: ModelKey) => void;
    applyLighting: (preset: LightingPreset) => void;
  } | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (engineRef.current) {
      const eng = engineRef.current;
      eng.controls.autoRotate = autoRotate && !eng.isSoftwareGl;
      if (autoRotate) {
        eng.requestRender();
      }
    }
  }, [autoRotate]);

  useEffect(() => {
    lightingRef.current = lighting;
    if (engineRef.current) {
      engineRef.current.applyLighting(lighting);
      engineRef.current.requestRender();
    }
  }, [lighting]);

  useEffect(() => {
    const mountEl = mountRef.current;
    if (!mountEl) return;

    let frameId = 0;
    let disposed = false;

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setErrorMsg('WebGL is unavailable in this browser. Please enable hardware acceleration or use a modern browser to view 3D models.');
      setIsLoading(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(mountEl.clientWidth, 320);
    const height = Math.max(mountEl.clientHeight, 320);
    renderer.setSize(width, height);
    mountEl.innerHTML = '';
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111f33);
    scene.fog = new THREE.FogExp2(0x111f33, 0.018);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.2, 160);
    camera.position.set(14, 7.8, 17.5);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = true;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minPolarAngle = 0.14;
    controls.autoRotateSpeed = 1.15;

    // 3-point warm/cool architectural lighting rig
    const hemiLight = new THREE.HemisphereLight(0x88b4e8, 0x3b3124, 0.72);
    const keyLight = new THREE.DirectionalLight(0xffe0b2, 2.1);
    keyLight.position.set(16, 22, 14);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 70;
    keyLight.shadow.camera.left = -18;
    keyLight.shadow.camera.right = 18;
    keyLight.shadow.camera.top = 18;
    keyLight.shadow.camera.bottom = -18;
    keyLight.shadow.bias = -0.0006;
    keyLight.shadow.normalBias = 0.03;

    const rimLight = new THREE.DirectionalLight(0x6e9ed6, 0.9);
    rimLight.position.set(-14, 12, -16);

    scene.add(hemiLight, keyLight, rimLight);

    const textures = createProceduralTexturePack(renderer.capabilities.getMaxAnisotropy());

    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.ALREADY_SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 8);
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        const now = performance.now();
        const delta = Math.min((now - lastTime) / 1000, 0.08);
        lastTime = now;
        renderDirty = false;

        const eng = engineRef.current;
        let needsMore = false;

        if (eng && eng.targetCamPos && eng.targetLookAt) {
          if (isSoftwareGl) {
            camera.position.copy(eng.targetCamPos);
            controls.target.copy(eng.targetLookAt);
            eng.targetCamPos = null;
            eng.targetLookAt = null;
          } else {
            const alpha = 1 - Math.exp(-6.5 * delta);
            camera.position.lerp(eng.targetCamPos, alpha);
            controls.target.lerp(eng.targetLookAt, alpha);
            if (
              camera.position.distanceTo(eng.targetCamPos) < 0.08 &&
              controls.target.distanceTo(eng.targetLookAt) < 0.08
            ) {
              eng.targetCamPos = null;
              eng.targetLookAt = null;
            } else {
              needsMore = true;
            }
          }
        }

        if (autoRotateRef.current && !isSoftwareGl) {
          needsMore = true;
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (!disposed && (renderDirty || needsMore)) {
            requestRender();
          }
        };
        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    };

    const applyLighting = (preset: LightingPreset) => {
      if (preset === 'day') {
        scene.background = new THREE.Color(0xcbdbe8);
        scene.fog = new THREE.FogExp2(0xcbdbe8, 0.014);
        hemiLight.color.setHex(0xffffff);
        hemiLight.groundColor.setHex(0x82735e);
        hemiLight.intensity = 1.05;
        keyLight.color.setHex(0xfff4df);
        keyLight.intensity = 2.2;
        keyLight.position.set(18, 28, 16);
        rimLight.color.setHex(0x9bc4e8);
        rimLight.intensity = 0.7;
        renderer.toneMappingExposure = 1.02;
        if (engineRef.current?.currentMonument?.animatedObjects.lampMaterials) {
          engineRef.current.currentMonument.animatedObjects.lampMaterials.forEach((m) => {
            m.emissiveIntensity = 0.2;
          });
        }
      } else {
        scene.background = new THREE.Color(0x0f1d31);
        scene.fog = new THREE.FogExp2(0x0f1d31, 0.018);
        hemiLight.color.setHex(0x7ca7db);
        hemiLight.groundColor.setHex(0x33271c);
        hemiLight.intensity = 0.72;
        keyLight.color.setHex(0xffd296);
        keyLight.intensity = 2.05;
        keyLight.position.set(15, 19, 13);
        rimLight.color.setHex(0x5b8ec7);
        rimLight.intensity = 1.05;
        renderer.toneMappingExposure = 1.1;
        if (engineRef.current?.currentMonument?.animatedObjects.lampMaterials) {
          engineRef.current.currentMonument.animatedObjects.lampMaterials.forEach((m) => {
            m.emissiveIntensity = 0.85;
          });
        }
      }
    };

    const loadMonument = (id: ModelKey) => {
      setIsLoading(true);
      setErrorMsg(null);
      try {
        const eng = engineRef.current;
        if (eng?.currentMonument) {
          scene.remove(eng.currentMonument.group);
          disposeObject3D(eng.currentMonument.group);
          eng.currentMonument = null;
        }
        const built = buildMonumentModel(id, textures);
        scene.add(built.group);
        camera.position.copy(built.cameraPosition);
        controls.target.copy(built.cameraTarget);
        controls.minDistance = built.minDistance;
        controls.maxDistance = built.maxDistance;
        controls.update();

        if (eng) {
          eng.currentMonument = built;
          eng.targetCamPos = null;
          eng.targetLookAt = null;
        }
        applyLighting(lightingRef.current);
        requestRender();
        setIsLoading(false);
      } catch (err) {
        console.error('Failed to build 3D monument model:', err);
        setErrorMsg('Unable to generate the selected 3D architectural model.');
        setIsLoading(false);
      }
    };

    engineRef.current = {
      scene,
      camera,
      renderer,
      controls,
      textures,
      currentMonument: null,
      keyLight,
      rimLight,
      hemiLight,
      isSoftwareGl,
      targetCamPos: null,
      targetLookAt: null,
      requestRender,
      loadMonument,
      applyLighting,
    };

    controls.addEventListener('change', requestRender);
    controls.addEventListener('start', () => {
      if (engineRef.current) {
        engineRef.current.targetCamPos = null;
        engineRef.current.targetLookAt = null;
      }
    });

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setErrorMsg('WebGL rendering context was interrupted. Please click a monument tab to reload.');
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const handleResize = () => {
      if (!mountRef.current || disposed) return;
      const w = Math.max(mountRef.current.clientWidth, 300);
      const h = Math.max(mountRef.current.clientHeight, 300);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mountEl);

    loadMonument(selectedSiteId);
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      controls.dispose();
      if (engineRef.current?.currentMonument) {
        disposeObject3D(engineRef.current.currentMonument.group);
      }
      textures.dispose();
      renderer.dispose();
      engineRef.current = null;
    };
    // Initialize WebGL scene once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.loadMonument(selectedSiteId);
    }
  }, [selectedSiteId]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleZoom = (factor: number) => {
    const eng = engineRef.current;
    if (!eng) return;
    const offset = eng.camera.position.clone().sub(eng.controls.target);
    const nextDist = THREE.MathUtils.clamp(
      offset.length() * factor,
      eng.controls.minDistance,
      eng.controls.maxDistance
    );
    offset.setLength(nextDist);
    eng.targetCamPos = eng.controls.target.clone().add(offset);
    eng.targetLookAt = eng.controls.target.clone();
    eng.requestRender();
  };

  const handleResetCamera = () => {
    const eng = engineRef.current;
    if (!eng || !eng.currentMonument) return;
    eng.targetCamPos = eng.currentMonument.cameraPosition.clone();
    eng.targetLookAt = eng.currentMonument.cameraTarget.clone();
    eng.requestRender();
  };

  const handleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by iframe policy
    }
  };

  return (
    <section
      id="explorer-3d"
      className="bg-[#0E1B2E] py-20 text-[#F7F4EE] sm:py-24"
      aria-labelledby="explorer-3d-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-[#D4B062] uppercase">
              Interactive Three.js Studio
            </p>
            <h2
              id="explorer-3d-heading"
              className="mt-2 font-serif text-3xl font-semibold text-[#F7F4EE] sm:text-4xl lg:text-[42px]"
            >
              3D Heritage Monument Explorer
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              Rotate, zoom, and inspect procedurally crafted architectural models for each heritage
              site. Each model is an <span className="text-[#F7F4EE] font-medium">illustrative 3D representation</span> built
              in real time using Three.js geometry and procedural surface textures.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Select 3D monument model">
            {HERITAGE_SITES.map((site) => {
              const active = site.id === selectedSiteId;
              return (
                <button
                  key={site.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectSite(site.id)}
                  className={`whitespace-nowrap shrink-0 cursor-pointer border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? 'border-[#D4B062] bg-[#D4B062] text-[#0E1B2E]'
                      : 'border-[#F7F4EE]/20 bg-[#152842] text-[#E2E8F0] hover:border-[#D4B062]/60 hover:text-white'
                  }`}
                >
                  {site.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dedicated 3D Viewport Container */}
        <div
          ref={containerRef}
          className="relative h-[500px] w-full overflow-hidden border border-[#D4B062]/30 bg-[#0F1D31] sm:h-[580px] lg:h-[620px]"
        >
          {/* Isolated empty canvas mount div */}
          <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

          {/* Minimal Top-Left Specification Label (solid rgba, zero backdrop-blur over WebGL) */}
          <div className="pointer-events-none absolute top-4 left-4 right-4 flex flex-wrap items-start justify-between gap-3 sm:right-auto sm:max-w-md">
            <div className="border border-[#D4B062]/35 bg-[#0E1B2E]/90 px-4 py-3 text-[#F7F4EE]">
              <p className="font-mono text-[11px] tracking-wide text-[#D4B062]">
                {activeSite.accessionId} · Illustrative 3D Model
              </p>
              <h3 className="mt-0.5 font-serif text-xl font-semibold text-white">
                {activeSite.name}
              </h3>
              <p className="mt-0.5 text-xs text-[#CBD5E1]">
                {activeSite.district}, {activeSite.state} · {activeSite.dimensionsSummary}
              </p>
            </div>
          </div>

          {/* Loading Overlay */}
          {isLoading && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0E1B2E]/88 text-[#F7F4EE]">
              <Loader2 className="h-7 w-7 animate-spin text-[#D4B062]" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium">Loading {activeSite.name} 3D model…</p>
            </div>
          )}

          {/* Error Fallback */}
          {errorMsg && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0E1B2E] p-8 text-center text-[#F7F4EE]">
              <AlertTriangle className="h-8 w-8 text-[#D4B062]" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-2xl font-semibold">3D Viewport Unavailable</h3>
              <p className="mt-2 max-w-md text-sm text-[#CBD5E1]">{errorMsg}</p>
            </div>
          )}

          {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
          <div className="pointer-events-none absolute right-0 bottom-4 left-0 z-10 flex flex-col items-center px-3">
            <button
              type="button"
              onClick={() => setControlsOpen((prev) => !prev)}
              className="pointer-events-auto mb-1.5 inline-flex cursor-pointer items-center gap-1.5 border border-[#D4B062]/40 bg-[#0E1B2E]/92 px-3 py-1 text-[11px] font-medium text-[#E2E8F0] transition-colors hover:text-[#D4B062]"
              aria-expanded={controlsOpen}
            >
              {controlsOpen ? (
                <>
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hide Controls</span>
                </>
              ) : (
                <>
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Show Controls</span>
                </>
              )}
            </button>

            {controlsOpen && (
              <div className="pointer-events-auto flex max-w-[94vw] flex-wrap items-center justify-center gap-1.5 border border-[#D4B062]/35 bg-[#0E1B2E]/94 px-3 py-2 sm:gap-2">
                <button
                  type="button"
                  onClick={() => handleZoom(0.8)}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 border border-[#F7F4EE]/15 px-3 py-1.5 text-xs font-medium text-[#F7F4EE] transition-colors hover:border-[#D4B062] hover:text-[#D4B062] whitespace-nowrap shrink-0"
                  aria-label="Zoom in 3D model"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zoom In</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleZoom(1.25)}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 border border-[#F7F4EE]/15 px-3 py-1.5 text-xs font-medium text-[#F7F4EE] transition-colors hover:border-[#D4B062] hover:text-[#D4B062] whitespace-nowrap shrink-0"
                  aria-label="Zoom out 3D model"
                >
                  <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zoom Out</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetCamera}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 border border-[#F7F4EE]/15 px-3 py-1.5 text-xs font-medium text-[#F7F4EE] transition-colors hover:border-[#D4B062] hover:text-[#D4B062] whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset View</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAutoRotate((r) => !r)}
                  aria-pressed={autoRotate}
                  className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    autoRotate
                      ? 'border-[#D4B062] bg-[#D4B062] text-[#0E1B2E]'
                      : 'border-[#F7F4EE]/15 text-[#F7F4EE] hover:border-[#D4B062] hover:text-[#D4B062]'
                  }`}
                >
                  {autoRotate ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{autoRotate ? 'Stop Rotate' : 'Auto Rotate'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLighting((l) => (l === 'dusk' ? 'day' : 'dusk'))}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 border border-[#F7F4EE]/15 px-3 py-1.5 text-xs font-medium text-[#F7F4EE] transition-colors hover:border-[#D4B062] hover:text-[#D4B062] whitespace-nowrap shrink-0"
                >
                  {lighting === 'dusk' ? (
                    <>
                      <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Daylight</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Twilight</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleFullscreen}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 border border-[#F7F4EE]/15 px-3 py-1.5 text-xs font-medium text-[#F7F4EE] transition-colors hover:border-[#D4B062] hover:text-[#D4B062] whitespace-nowrap shrink-0"
                >
                  {isFullscreen ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Exit Full</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Fullscreen</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Architectural Model Caption & Usage Note */}
        <div className="mt-5 grid gap-6 border-t border-[#F7F4EE]/15 pt-5 text-sm text-[#CBD5E1] md:grid-cols-3">
          <div className="md:col-span-2">
            <p className="font-medium text-[#F7F4EE]">{activeSite.modelLabel}</p>
            <p className="mt-1 leading-relaxed">{activeSite.modelDescription}</p>
          </div>
          <div className="text-xs leading-relaxed text-[#94A3B8] md:text-right">
            <p>Drag to rotate · Scroll or pinch to zoom · Right-drag to pan.</p>
            <p className="mt-1">Note: Built procedurally in Three.js as an educational visualization, not a photogrammetric laser scan.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
