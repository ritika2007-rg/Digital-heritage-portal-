# Digital Heritage Portal

A responsive, interactive web application showcasing Indian architectural monuments, coastal temples, geological caves, and living cultural festivals. Built as a college-level engineering project using **React 19**, **TypeScript**, **Tailwind CSS v4**, **Three.js**, **Leaflet + OpenStreetMap (no API key required)**, keyless **Google Maps** links, and **LocalStorage**.

**Zero API keys required:** This project builds and deploys independently on Netlify, Vercel, GitHub Pages, or any static host without Gemini, Google Cloud, or Google Maps API keys.

## Key Features

1. **Explore India (State → District → Heritage)**
   - Complete index of **all 28 Indian States and 8 Union Territories** with their administrative districts.
   - Dynamic cascading dropdowns: changing the state updates the available districts; changing the district updates the displayed heritage records.
   - Live search and category filters (`Palaces`, `Temples`, `Caves`, `Monuments`, `Forts`, `Museums`, `Natural Heritage`).
   - Initial curated heritage sites:
     - **Mysore Palace** — Mysuru, Karnataka (`12.3052° N, 76.6552° E`)
     - **Murudeshwar Temple** — Uttara Kannada, Karnataka (`14.0942° N, 74.4845° E`)
     - **Yana Caves** — Uttara Kannada, Karnataka (`14.5882° N, 74.5673° E`)
     - **Taj Mahal** — Agra, Uttar Pradesh (`27.1751° N, 78.0421° E`)
   - Graceful empty state message when a selected district has no recorded heritage entries yet.

2. **Key-Free Interactive Map & Google Maps Links**
   - Live interactive map powered by **Leaflet** using free **OpenStreetMap** street tiles and **Esri World Imagery** satellite tiles (no API key or billing account needed).
   - Custom heritage pins for all four monuments and event venue markers with interactive popups.
   - Secondary toggle for **OpenStreetMap Embed View** (`<iframe>`, also keyless).
   - Zoom in/out, Reset view, Roadmap/Satellite toggle, verified coordinate readout, **Open in Google Maps**, and **Get Directions** buttons using public Google Maps HTTPS URLs.

3. **Interactive 3D Heritage Explorer (Three.js)**
   - Four distinct procedural multi-part 3D models built in real time: Mysore Palace, Murudeshwar Temple (Raja Gopura + seated Shiva statue), Yana Caves (Bhairaveshwara & Mohini karst monoliths), and Taj Mahal (double onion dome, four chhatris, tilted minarets, Charbagh reflecting pool).
   - Mouse/touch `OrbitControls` rotation and zoom, Zoom In/Out buttons, Reset View, Auto-Rotate toggle, Daylight/Twilight lighting switch, Fullscreen mode, loading indicator, WebGL error fallback, and collapsible control dock.
   - Clearly labeled as **illustrative procedural representations** (not photogrammetric laser scans).

4. **Virtual Heritage Walk**
   - Individual 4-stop guided tour for each of the four heritage locations.
   - Previous/Next navigation, stop counter (`Stop X of 4`), progress bar, jump-to-stop buttons, historical facts, and Return to Tour Selection view.
   - Clearly identified as a high-resolution **image-based guided tour**.

5. **Cultural Events**
   - Features **Mysuru Dasara** and **Taj Mahotsav** with descriptions, cultural significance, traditions, documentary YouTube links, interactive dossier modal, and direct venue map pinning.

6. **Digital Heritage Archive**
   - Searchable catalog with accession IDs, category filter, historical records, and detailed accession modal linking directly to Map, 3D, and Virtual Walk views.

7. **Favourites, Recently Viewed & Preserve Heritage**
   - Save/remove favourites and track recently viewed sites persistently in browser `localStorage`.
   - Validated contribution form (`Heritage Location Suggestion`, `Historical Information`, `Conservation Suggestion`) saved to `localStorage` with an explicit demo storage notice.

## Folder Structure

```
/
├── index.html                          # Entry HTML, meta tags, Google Fonts
├── netlify.toml                        # Netlify build & SPA routing config
├── public/
│   └── _redirects                      # SPA fallback rule for Netlify
├── package.json                        # Clean client-side dependencies (no AI/key SDKs)
├── README.md                           # Setup, Netlify deployment & testing checklist
├── vite.config.ts                      # Vite & Tailwind v4 configuration
└── src/
    ├── main.tsx                        # React mount
    ├── index.css                       # Tailwind v4 theme tokens & heritage rules
    ├── types.ts                        # Shared TypeScript interfaces
    ├── App.tsx                         # Main portal layout, top bar, LocalStorage state
    ├── assets/images/                  # Bundled heritage photography (imported as ES modules)
    ├── data/
    │   ├── indiaDistricts.ts           # All 28 States + 8 UTs & districts database
    │   └── heritageData.ts             # Sites, tour stops, 2 events & verified sources
    ├── three/
    │   ├── proceduralTextures.ts       # Procedural PBR CanvasTexture generator
    │   └── monumentModels.ts           # 4 multi-part procedural 3D monument builders
    └── components/
        ├── HeritageImage.tsx           # Resilient image component with fallback
        ├── ArchiveAndExplore.tsx       # State→District→Heritage & searchable Archive
        ├── HeritageMapSection.tsx      # Key-free Leaflet/OSM map + Google Maps links
        ├── Monument3DViewer.tsx        # Three.js interactive 3D explorer
        ├── VirtualWalkSection.tsx      # Guided stop-by-stop virtual tours
        ├── EventsSection.tsx           # Mysuru Dasara & Taj Mahotsav section
        └── PreserveAndAbout.tsx        # Favourites, contribution form & About/Sources
```

## Local Setup

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Deploying to Netlify (No API Keys Required)

1. Push or upload this repository to GitHub/GitLab/Bitbucket (or drag-and-drop the built `dist/` folder directly into Netlify Drop).
2. `netlify.toml` and `public/_redirects` are already included with:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** `20`
3. No environment variables or API keys need to be configured.

## Verification Checklist

| Feature | Implementation Status | Verification Status |
| :--- | :--- | :--- |
| Zero API keys required at runtime or build | Complete | Verified via source grep (`GEMINI`, `VITE_GOOGLE_MAPS_API_KEY`, `@google/genai`, `@vis.gl/react-google-maps` removed) |
| Unused server/AI packages removed | Complete | `@google/genai`, `@vis.gl/react-google-maps`, `express`, `dotenv`, `tsx`, `@types/express` removed from `package.json` |
| Static image bundling for independent hosting | Complete | All 6 local photographs in `src/assets/images/` imported as ES modules in `heritageData.ts` |
| Home navigation & mobile menu | Complete | Verified in source & TypeScript build |
| State dropdown (28 States + 8 UTs) | Complete | Verified data structure & handler |
| Dynamic District dropdown | Complete | Verified state→district reset & filtering logic |
| Heritage category filters & search | Complete | Verified case-insensitive & secondary category matching |
| Key-free interactive map (Leaflet + OSM/Satellite) | Complete | Replaced API-key component with Leaflet + OpenStreetMap & Esri World Imagery tiles |
| Key-free OSM Embed iframe view | Complete | Verified keyless `openstreetmap.org/export/embed.html` URL builder |
| Google Maps search & directions links | Complete | Verified public `google.com/maps/search/?api=1` and `dir/?api=1` URLs |
| 3D models (4 distinct monuments) | Complete | Preserved intact (`monumentModels.ts` & `proceduralTextures.ts` untouched) |
| 3D rotation, zoom, reset & auto-rotate | Complete | Preserved intact in `Monument3DViewer.tsx` |
| Virtual walk Prev/Next & progress bar | Complete | Preserved intact in `VirtualWalkSection.tsx` |
| Cultural event videos & modal | Complete | Preserved intact in `EventsSection.tsx` |
| Contribution form validation & LocalStorage | Complete | Preserved intact in `PreserveAndAbout.tsx` |
| Favourites & Recently Viewed persistence | Complete | Preserved intact in `App.tsx` |
| Netlify config (`netlify.toml` + `public/_redirects`) | Complete | Added SPA redirect and build settings |

## Limitations & Transparency

- **3D Models**: Procedural illustrative visualizations generated in Three.js, not photogrammetric scans.
- **Virtual Walks**: High-resolution image-based guided tours rather than 360° equirectangular Street View panoramas.
- **Local Demo Storage**: Contributions, favourites, and recently viewed items are stored only in browser `localStorage`.
- **Map Tile Availability**: OpenStreetMap and Esri World Imagery tiles load over the public internet without API keys; if blocked on an offline network, a notice appears and direct Google Maps links remain available.
