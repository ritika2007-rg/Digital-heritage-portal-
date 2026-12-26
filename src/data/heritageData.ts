import { CulturalEvent, HeritageCategory, HeritageSite } from '../types';
import heroHeritageImg from '../assets/images/hero_heritage_india_1798185159397.jpg';
import mysorePalaceImg from '../assets/images/mysore_palace_1798185161257.jpg';
import murudeshwarTempleImg from '../assets/images/murudeshwar_temple_1798185159837.jpg';
import yanaCavesImg from '../assets/images/yana_caves_1798185159687.jpg';
import tajMahalImg from '../assets/images/taj_mahal_1798185159885.jpg';
import mysuruDasaraImg from '../assets/images/mysuru_dasara_1798185161838.jpg';

export const HERO_IMAGE = heroHeritageImg;

export const HERITAGE_CATEGORIES: HeritageCategory[] = [
  'Palaces',
  'Temples',
  'Caves',
  'Monuments',
  'Forts',
  'Museums',
  'Natural Heritage',
];

export const HERITAGE_SITES: HeritageSite[] = [
  {
    id: 'mysore-palace',
    accessionId: 'DHP-KA-MYS-001',
    name: 'Mysore Palace',
    alternateName: 'Amba Vilas Palace',
    state: 'Karnataka',
    district: 'Mysuru',
    category: 'Palaces',
    secondaryCategories: ['Monuments', 'Museums'],
    era: '1897–1912 CE',
    builtBy: 'Wadiyar Dynasty (Architect: Henry Irwin)',
    architecturalStyle: 'Indo-Saracenic (Hindu, Mughal, Rajput & Gothic synthesis)',
    coordinates: {
      lat: 12.3052,
      lng: 76.6552,
    },
    address: 'Sayyaji Rao Road, Agrahara, Chamrajpura, Mysuru, Karnataka 570001',
    image: mysorePalaceImg,
    imageAlt: 'Mysore Palace illuminated at twilight in Mysuru, Karnataka',
    shortDescription:
      'The historic royal residence of the Wadiyar dynasty, famed for its Indo-Saracenic domes, stained glass ceilings, and nearly 97,000 ceremonial illumination bulbs.',
    historicalBackground:
      'Following a devastating fire that destroyed the earlier wooden palace during a royal wedding in 1897, Maharani Kempananjammanni Vanivilasa Sannidhana commissioned British architect Henry Irwin to design the present three-story stone palace. Completed in 1912 for the 24th Wadiyar ruler, Krishnaraja Wadiyar IV, it incorporates fine grey granite, deep pink marble domes, carved rosewood doors, and stained-glass galleries.',
    importance:
      'One of India’s most visited historic residences and the ceremonial heart of the annual Mysuru Dasara festival. Inside, the palace houses the Golden Howdah (Ambari), royal weapons, Tanjore paintings, and the ornate Kalyana Mantapa (marriage pavilion).',
    conservationStatus: 'State Protected Heritage Residence (Karnataka)',
    visitingHours: 'Daily, 10:00 AM – 5:30 PM (Evening Illumination: Sun & Public Holidays, 7:00 PM – 7:45 PM)',
    bestTimeToVisit: 'October to February (especially during Mysuru Dasara)',
    keyHighlights: [
      'Three-story stone facade with five-story central tower topped by a gilded dome',
      'Durbar Hall featuring ornate sculpted pillars and panoramic balcony views',
      'Kalyana Mantapa octagonal hall crowned with peacock-motif stained glass',
      'Over 97,000 incandescent bulbs illuminate the exterior during festivals',
    ],
    modelLabel: 'Illustrative Architectural Representation — Mysore Palace',
    modelDescription:
      'Procedural multi-part 3D model representing the symmetrical Indo-Saracenic facade, arched colonnades, crimson-maroon corner domes, central gilded spire, and landscaped forecourt.',
    dimensionsSummary: 'Approx. 74.5 m long × 47.5 m wide · Central tower height: ~44 m',
    sources: [
      { label: 'Mysore Palace Official Portal (Govt. of Karnataka)', url: 'https://mysorepalace.karnataka.gov.in/' },
      { label: 'Karnataka Tourism — Mysuru Heritage', url: 'https://www.karnatakatourism.org/tour-item/mysore-palace/' },
      { label: 'Incredible India — Mysore Palace', url: 'https://www.incredibleindia.gov.in/' },
    ],
    tourStops: [
      {
        id: 'mp-1',
        title: 'Eastern Ceremonial Forecourt',
        subtitle: 'Grand Indo-Saracenic Elevation',
        description:
          'Approaching from the Jayamarthanda Gate opens a full axial view of the three-story grey granite facade, framed by wide arched colonnades and manicured royal lawns.',
        historicalFact:
          'The palace stands on the site of the former 14th-century Yaduraya stronghold; earlier palaces stood here before the 1897 fire prompted the masonry reconstruction.',
        viewpointNote: 'Image-based guided tour · Wide establishing perspective',
        image: mysorePalaceImg,
        objectPosition: '50% 50%',
        zoomScale: 1,
      },
      {
        id: 'mp-2',
        title: 'Central Five-Story Tower & Gilded Dome',
        subtitle: 'Crowning Axial Spire',
        description:
          'Rising roughly 44 meters above the courtyard, the central gilded spire anchors the bilateral symmetry of the Amba Vilas complex and aligns with the public Durbar pavilion below.',
        historicalFact:
          'Architect Henry Irwin fused Rajput chhatris, Dravidian motifs, and Mughal onion domes so the palace reflected both South Indian royal lineage and pan-Indian craftsmanship.',
        viewpointNote: 'Image-based guided tour · Upper central detail',
        image: mysorePalaceImg,
        objectPosition: '50% 24%',
        zoomScale: 1.55,
      },
      {
        id: 'mp-3',
        title: 'Arched Colonnade & Durbar Terrace',
        subtitle: 'Royal Procession Gallery',
        description:
          'The vaulted lower arcade leads toward the public Durbar Hall, where rulers addressed citizens during ceremonies and viewed the Dasara procession across the open courtyard.',
        historicalFact:
          'Decorative cusped arches, deep red marble accents, and carved teakwood lintels were handcrafted by artisans brought from across Karnataka, Rajasthan, and Kerala.',
        viewpointNote: 'Image-based guided tour · Lower facade study',
        image: mysorePalaceImg,
        objectPosition: '50% 62%',
        zoomScale: 1.6,
      },
      {
        id: 'mp-4',
        title: 'Evening Illumination & Festival Heritage',
        subtitle: 'Living Cultural Spectacle',
        description:
          'When lit at dusk, warm golden reflections cascade across the rain-washed stone courtyard, recalling the pageantry of the Wadiyar court during Navaratri and Vijayadashami.',
        historicalFact:
          'Every Sunday evening and throughout Dasara, tens of thousands of bulbs trace every cornice, dome, and arch along the entire perimeter.',
        viewpointNote: 'Image-based guided tour · Festival atmosphere',
        image: mysuruDasaraImg,
        objectPosition: '50% 45%',
        zoomScale: 1.05,
      },
    ],
  },
  {
    id: 'murudeshwar-temple',
    accessionId: 'DHP-KA-UK-002',
    name: 'Murudeshwar Temple',
    alternateName: 'Mrideshwara Temple, Kanduka Hill',
    state: 'Karnataka',
    district: 'Uttara Kannada',
    category: 'Temples',
    secondaryCategories: ['Monuments', 'Natural Heritage'],
    era: 'Ancient origin; modern complex reconstructed late 20th–early 21st c. CE',
    builtBy: 'Reconstructed under patronage of R. N. Shetty',
    architecturalStyle: 'Dravidian Coastal Temple Architecture (Modern Granite Complex)',
    coordinates: {
      lat: 14.0942,
      lng: 74.4845,
    },
    address: 'Murudeshwar Temple Road, Bhatkal Taluk, Uttara Kannada, Karnataka 581350',
    image: murudeshwarTempleImg,
    imageAlt: 'Murudeshwar Temple Raja Gopura and monumental Shiva statue overlooking the Arabian Sea',
    shortDescription:
      'Set on a scenic Arabian Sea peninsula, Murudeshwar is distinguished by its towering 20-story Raja Gopura and a 37-meter seated statue of Lord Shiva.',
    historicalBackground:
      'Tradition links Murudeshwar to the legend of the Atmalinga from the Ramayana, wherein a fragment of the sacred lingam fell on Kanduka Hill. While worship on the promontory dates back centuries, the monumental complex visible today—including the granite shrine, the 20-story Raja Gopura completed in 2008, and the colossal Shiva statue completed in 2002—was built through large-scale modern patronage honoring classical Dravidian temple craft.',
    importance:
      'Surrounded on three sides by the Arabian Sea, the temple is one of coastal Karnataka’s most recognizable sacred landmarks. Its 237-foot (72 m) Raja Gopura ranks among the tallest temple entrance towers in the world, featuring an observation lift facing the coastline.',
    conservationStatus: 'Active Pilgrimage Shrine & Coastal Heritage Site',
    visitingHours: 'Daily, 6:00 AM – 1:00 PM & 3:00 PM – 8:30 PM',
    bestTimeToVisit: 'October to March (clear coastal skies and gentle sea breeze)',
    keyHighlights: [
      '20-story Raja Gopura rising approximately 72 m (237 ft) with sculpted tiers',
      'Monumental seated statue of Lord Shiva standing about 37 m (123 ft) tall',
      'Dramatic Kanduka Hill peninsula surrounded on three sides by the Arabian Sea',
      'Carved granite Chalukya- and Kadamba-inspired shrines along the terrace',
    ],
    modelLabel: 'Illustrative Architectural Representation — Murudeshwar Temple',
    modelDescription:
      'Procedural multi-part 3D model representing the tiered Raja Gopura entrance tower, coastal cliff promontory, monumental seated statue silhouette, temple mandapa, Arabian Sea waters, and palm grove.',
    dimensionsSummary: 'Raja Gopura: ~72 m tall · Shiva Statue: ~37 m tall',
    sources: [
      { label: 'Karnataka Tourism — Murudeshwar', url: 'https://www.karnatakatourism.org/tour-item/murudeshwar/' },
      { label: 'Uttara Kannada District Portal (NIC India)', url: 'https://uttarakannada.nic.in/en/tourist-place/murdeshwar/' },
    ],
    tourStops: [
      {
        id: 'mt-1',
        title: 'Coastal Peninsula Overview',
        subtitle: 'Kanduka Hill & Arabian Sea',
        description:
          'From above the headland, the entire sacred precinct unfolds as a meeting point of towering Dravidian stone geometry and the shimmering waters of the Arabian Sea.',
        historicalFact:
          'The promontory is bounded by water on three sides, creating natural coastal vistas toward Netrani Island offshore.',
        viewpointNote: 'Image-based guided tour · Peninsula panorama',
        image: murudeshwarTempleImg,
        objectPosition: '50% 50%',
        zoomScale: 1,
      },
      {
        id: 'mt-2',
        title: 'Twenty-Story Raja Gopura',
        subtitle: 'Monumental Entrance Tower',
        description:
          'Tier upon tier of sculpted plasterwork and gilded finials rise vertically to roughly 72 meters, echoing classic South Indian vimana and gopura proportions at modern engineering scale.',
        historicalFact:
          'Visitors can ascend by lift to the 18th floor viewing gallery inside the tower for sweeping panoramic views of the statue and coastline.',
        viewpointNote: 'Image-based guided tour · Tower elevation detail',
        image: murudeshwarTempleImg,
        objectPosition: '24% 38%',
        zoomScale: 1.5,
      },
      {
        id: 'mt-3',
        title: 'Colossal Seated Statue on the Headland',
        subtitle: 'Iconic Coastal Sculpture',
        description:
          'Positioned facing east over the sea terrace, the 37-meter reinforced concrete statue is designed to catch direct morning sunlight across the Konkan–Karwar shoreline.',
        historicalFact:
          'Sculptors worked for roughly two years to complete the seated figure above a sculpted lotus plinth and landscaped coastal hillock.',
        viewpointNote: 'Image-based guided tour · Coastal statue study',
        image: murudeshwarTempleImg,
        objectPosition: '70% 42%',
        zoomScale: 1.75,
      },
      {
        id: 'mt-4',
        title: 'Sacred Courtyard & Rocky Shoreline',
        subtitle: 'Pilgrimage Walk Along the Sea',
        description:
          'Palm-fringed stone walkways connect the main sanctum, mandapa halls, and outer granite ramparts above basalt boulders washed by Arabian Sea waves.',
        historicalFact:
          'While modern towers dominate the skyline, the inner sanctum preserves the long-standing coastal Shaivite pilgrimage tradition of Bhatkal taluk.',
        viewpointNote: 'Image-based guided tour · Courtyard & shoreline',
        image: murudeshwarTempleImg,
        objectPosition: '42% 82%',
        zoomScale: 1.45,
      },
    ],
  },
  {
    id: 'yana-caves',
    accessionId: 'DHP-KA-UK-003',
    name: 'Yana Caves',
    alternateName: 'Bhairaveshwara & Mohini Shikhara',
    state: 'Karnataka',
    district: 'Uttara Kannada',
    category: 'Caves',
    secondaryCategories: ['Natural Heritage', 'Temples'],
    era: 'Prehistoric geological formation (karst crystalline limestone)',
    builtBy: 'Natural geological formation in the Sahyadri hills (Western Ghats)',
    architecturalStyle: 'Natural Karst Rock Monoliths & Subterranean Cave Shrine',
    coordinates: {
      lat: 14.5882,
      lng: 74.5673,
    },
    address: 'Yana Village, Kumta Taluk, Uttara Kannada, Karnataka 581403',
    image: yanaCavesImg,
    imageAlt: 'Towering black crystalline limestone rock spires of Yana Caves surrounded by misty Western Ghats forest',
    shortDescription:
      'Rare black crystalline karst limestone monoliths rising sharply out of dense Western Ghats evergreen rainforest, sheltering natural cave chambers and a sacred shrine.',
    historicalBackground:
      'Hidden deep within the Sahyadri range between Kumta and Sirsi, Yana’s towering dark spires were sculpted over millennia by tropical monsoon weathering of solid crystalline limestone. The two principal formations are Bhairaveshwara Shikhara (approx. 120 m tall) and Mohini Shikhara (approx. 90 m tall). Local Puranic folklore associates the charred black rock with the legend of Bhasmasura and Mohini.',
    importance:
      'Recognized for its exceptional geological rarity, biodiversity, and cultural pilgrimage heritage, Yana lies inside the ecologically sensitive Western Ghats corridor. Beneath the Bhairaveshwara peak sits a natural cave housing a Swayambhu Shiva lingam and perennial spring seepage.',
    conservationStatus: 'Protected Forest & Biodiversity Heritage Zone (Karnataka)',
    visitingHours: 'Daily, 6:00 AM – 6:00 PM (daylight hours recommended)',
    bestTimeToVisit: 'October to March (post-monsoon greenery and safe forest trails)',
    keyHighlights: [
      'Bhairaveshwara Shikhara rising about 120 m above the forest floor',
      'Mohini Shikhara rising about 90 m as a jagged neighbouring spire',
      'Subterranean cave chamber with a naturally formed Shiva lingam',
      'Rich Western Ghats flora, mossy boulders, and seasonal mist canopy',
    ],
    modelLabel: 'Illustrative Geological Representation — Yana Caves',
    modelDescription:
      'Procedural multi-part 3D model representing the dramatic dark jagged karst spires of Bhairaveshwara and Mohini Shikhara, recessed cave entrance archway, stone pilgrimage stairway, and surrounding Western Ghats canopy.',
    dimensionsSummary: 'Bhairaveshwara Peak: ~120 m · Mohini Peak: ~90 m',
    sources: [
      { label: 'Uttara Kannada District Portal (NIC India)', url: 'https://uttarakannada.nic.in/en/tourist-place/yana/' },
      { label: 'Karnataka Tourism — Yana Rocks', url: 'https://www.karnatakatourism.org/tour-item/yana/' },
    ],
    tourStops: [
      {
        id: 'yc-1',
        title: 'Forest Trail Approach',
        subtitle: 'Entering the Sahyadri Canopy',
        description:
          'A stone-stepped forest path winds uphill beneath towering tropical trees before the jagged obsidian-grey limestone towers abruptly break through the mist.',
        historicalFact:
          'The rocks are composed of solid black karst crystalline limestone—a geological formation far rarer in southern India than Deccan basalt or granite.',
        viewpointNote: 'Image-based guided tour · Forest trail perspective',
        image: yanaCavesImg,
        objectPosition: '50% 58%',
        zoomScale: 1,
      },
      {
        id: 'yc-2',
        title: 'Bhairaveshwara Shikhara Summit',
        subtitle: '120-Meter Karst Pinnacle',
        description:
          'Fluted vertical fissures carved by centuries of heavy monsoon rainfall give the central spire its dramatic, cathedral-like serrated silhouette against the mountain sky.',
        historicalFact:
          'Heavy rainfall in Uttara Kannada exceeds 3,000 mm annually, accelerating natural chemical dissolution along vertical cracks in the limestone.',
        viewpointNote: 'Image-based guided tour · Upper spire study',
        image: yanaCavesImg,
        objectPosition: '52% 24%',
        zoomScale: 1.65,
      },
      {
        id: 'yc-3',
        title: 'Cave Sanctuary Threshold',
        subtitle: 'Natural Subterranean Chamber',
        description:
          'Climbing the final stone stairs brings visitors directly into the cool shadowed opening at the base of the cliff where pilgrims gather around the Swayambhu lingam.',
        historicalFact:
          'Natural mineral-rich water steadily drips from the limestone ceiling inside the cavern, creating a cool microclimate year-round.',
        viewpointNote: 'Image-based guided tour · Lower cavern threshold',
        image: yanaCavesImg,
        objectPosition: '58% 66%',
        zoomScale: 1.7,
      },
      {
        id: 'yc-4',
        title: 'Western Ghats Ecological Corridor',
        subtitle: 'Monsoon Mist & Evergreen Forest',
        description:
          'Surrounding slopes harbor dense semi-evergreen flora, ferns, palms, and forest birds, making conservation essential for both biodiversity and geological integrity.',
        historicalFact:
          'The Western Ghats is a UNESCO World Heritage mountain chain recognized as one of the world’s eight hottest biodiversity hotspots.',
        viewpointNote: 'Image-based guided tour · Surrounding landscape',
        image: yanaCavesImg,
        objectPosition: '22% 45%',
        zoomScale: 1.4,
      },
    ],
  },
  {
    id: 'taj-mahal',
    accessionId: 'DHP-UP-AGR-004',
    name: 'Taj Mahal',
    alternateName: 'Rauza-i-Munawwara (UNESCO World Heritage Site)',
    state: 'Uttar Pradesh',
    district: 'Agra',
    category: 'Monuments',
    secondaryCategories: ['Natural Heritage'],
    era: '1631–1648 CE (outbuildings completed 1653 CE)',
    builtBy: 'Mughal Emperor Shah Jahan (Chief Architect: Ustad Ahmad Lahauri)',
    architecturalStyle: 'Mughal Architecture (Persian, Islamic & Indian synthesis)',
    coordinates: {
      lat: 27.1751,
      lng: 78.0421,
    },
    address: 'Dharmapuri, Forest Colony, Tajganj, Agra, Uttar Pradesh 282001',
    image: tajMahalImg,
    imageAlt: 'Taj Mahal ivory marble mausoleum reflecting in the Charbagh pool at sunrise in Agra',
    shortDescription:
      'An ivory-white Makrana marble mausoleum on the south bank of the Yamuna River, universally celebrated as the pinnacle of Mughal symmetrical architecture.',
    historicalBackground:
      'Commissioned in 1631 by Emperor Shah Jahan in memory of his wife Mumtaz Mahal, the main mausoleum was completed in 1648, with surrounding gardens, mosque, and gateway finished by 1653. Constructed by an estimated 20,000 artisans using white marble from Makrana (Rajasthan), red sandstone, and semi-precious inlay stones (pietra dura), it stands upon an elevated marble terrace flanked by symmetrical red sandstone buildings.',
    importance:
      'Inscribed as a UNESCO World Heritage Site in 1983, the Taj Mahal exemplifies balanced proportion, optical harmony, and exquisite floral stone inlay. Each of its four minarets tilts slightly outward by a subtle margin to protect the central tomb in the event of an earthquake.',
    conservationStatus: 'UNESCO World Heritage Site · ASI Protected Monument',
    visitingHours: 'Saturday to Thursday, 30 min before sunrise to 30 min before sunset (Closed Fridays)',
    bestTimeToVisit: 'October to March (dawn for soft light and cooler temperatures)',
    keyHighlights: [
      'Double-shelled Makrana marble onion dome rising ~73 m above garden level',
      'Four 40 m tapering minarets tilted slightly outward for seismic safety',
      'Pietra dura botanical inlays using jasper, jade, carnelian, and lapis lazuli',
      '300-meter Charbagh Mughal garden divided by reflecting water channels',
    ],
    modelLabel: 'Illustrative Architectural Representation — Taj Mahal',
    modelDescription:
      'Procedural multi-part 3D model representing the red sandstone plinth, white Makrana marble platform, chamfered mausoleum with arched pishtaqs, central onion dome with finial, four corner chhatris, four tapering minarets, and Charbagh reflecting pool.',
    dimensionsSummary: 'Base terrace: 95 m × 95 m · Apex height: ~73 m · Minarets: ~40 m',
    sources: [
      { label: 'UNESCO World Heritage Centre — Taj Mahal', url: 'https://whc.unesco.org/en/list/252/' },
      { label: 'Archaeological Survey of India (ASI) — Taj Mahal', url: 'https://asi.nic.in/' },
      { label: 'Taj Mahal Official Website (UP Tourism)', url: 'https://www.tajmahal.gov.in/' },
    ],
    tourStops: [
      {
        id: 'tm-1',
        title: 'Darwaza-i-Rauza & Charbagh Axis',
        subtitle: 'Symmetrical Garden Framing',
        description:
          'Stepping through the red sandstone Great Gate frames the white marble mausoleum across a 300-meter Persian-style four-part garden bisected by marble water channels and cypress trees.',
        historicalFact:
          'In Mughal garden symbolism, the intersecting water channels represent the four rivers of paradise meeting at a central raised tank (Al-Hawd al-Kawthar).',
        viewpointNote: 'Image-based guided tour · Axial reflecting pool view',
        image: tajMahalImg,
        objectPosition: '50% 54%',
        zoomScale: 1,
      },
      {
        id: 'tm-2',
        title: 'Grand Onion Dome & Lotus Finial',
        subtitle: 'Double-Shell Engineering',
        description:
          'The soaring central dome sits atop a high cylindrical drum adorned with an inverted lotus crest and gilded bronze finial, creating a light, buoyant silhouette against the sky.',
        historicalFact:
          'A concealed double-dome structure raises the exterior silhouette dramatically while keeping the interior burial chamber acoustically and proportionally harmonious.',
        viewpointNote: 'Image-based guided tour · Dome & chhatri study',
        image: tajMahalImg,
        objectPosition: '50% 24%',
        zoomScale: 1.65,
      },
      {
        id: 'tm-3',
        title: 'Central Pishtaq & Pietra Dura Work',
        subtitle: 'Marble Inlay Craftsmanship',
        description:
          'The tall recessed pointed arch draws the eye inward toward calligraphic borders and delicate botanical parchment-stone inlays executed in colored jasper, carnelian, and jade.',
        historicalFact:
          'The Quranic calligraphy framing the archway appears uniform in size from ground level because calligrapher Amanat Khan subtly increased letter size as the text ascends.',
        viewpointNote: 'Image-based guided tour · Archway & facade detail',
        image: tajMahalImg,
        objectPosition: '50% 45%',
        zoomScale: 1.85,
      },
      {
        id: 'tm-4',
        title: 'Four Corner Minarets',
        subtitle: 'Structural Framing & Proportion',
        description:
          'Each free-standing minaret rises in three tapering storeys separated by projecting balconies and crowned with an open eight-columned chhatri pavilion.',
        historicalFact:
          'Builders angled each minaret subtly outward away from the tomb so that in a severe earthquake they would fall clear of the central marble dome.',
        viewpointNote: 'Image-based guided tour · East minaret study',
        image: tajMahalImg,
        objectPosition: '82% 38%',
        zoomScale: 1.55,
      },
    ],
  },
];

export const CULTURAL_EVENTS: CulturalEvent[] = [
  {
    id: 'mysuru-dasara',
    name: 'Mysuru Dasara',
    state: 'Karnataka',
    district: 'Mysuru',
    city: 'Mysuru',
    season: 'September – October (Ashwin month, 10 days)',
    duration: '10 Days',
    relatedSiteId: 'mysore-palace',
    image: mysuruDasaraImg,
    imageAlt: 'Mysuru Dasara royal procession and illuminated Mysore Palace at dusk',
    shortDescription:
      'Karnataka’s official state festival (Nadahabba), celebrated for over 400 years with royal palace illuminations, classical concerts, and the grand Jumbo Savari procession.',
    description:
      'Mysuru Dasara marks the ten-day celebration of Navaratri culminating on Vijayadashami, symbolizing the triumph of Goddess Chamundeshwari over the demon Mahishasura. Initiated by the Wadiyar rulers in 1610 CE following the traditions of the Vijayanagara Empire, the festival transforms Mysuru with illuminated boulevards, cultural performances, folk tableaux, and craft exhibitions centered around the Amba Vilas Palace.',
    culturalSignificance:
      'Recognized as the Nadahabba (state festival) of Karnataka, Mysuru Dasara preserves living traditions of South Indian classical music, Yakshagana and Dollu Kunitha folk dance, heritage wrestling (Kusti), and royal ceremonial pageantry. On Vijayadashami, the grand Jumbo Savari carries the idol of Goddess Chamundeshwari seated inside the 750-kilogram Golden Howdah from the palace to Bannimantap.',
    traditions: [
      'Jumbo Savari royal elephant procession carrying the Golden Howdah',
      'Evening illumination of Mysore Palace with nearly 97,000 golden lamps',
      'Torchlight Parade (Panjina Kavayathu) at Bannimantap Grounds',
      'Classical Carnatic concerts, floral exhibitions, and state tableaux',
    ],
    locationLabel: 'Mysore Palace Forecourt & Sayyaji Rao Road, Mysuru, Karnataka',
    coordinates: {
      lat: 12.3052,
      lng: 76.6552,
    },
    videos: [
      {
        title: 'Mysuru Dasara Jumbo Savari — Official Documentary Highlights',
        channel: 'Karnataka Tourism (Official YouTube)',
        duration: 'Watch on YouTube',
        description: 'Explore footage of the Vijayadashami procession, folk art troupes, and Mysore Palace illumination.',
        youtubeEmbedUrl: 'https://www.youtube.com/results?search_query=Mysuru+Dasara+Jumbo+Savari+official+Karnataka+Tourism',
        watchUrl: 'https://www.youtube.com/results?search_query=Mysuru+Dasara+Jumbo+Savari+official+Karnataka+Tourism',
      },
      {
        title: 'Mysore Palace Illumination & Cultural Evenings',
        channel: 'Incredible India / Cultural Archives',
        duration: 'Watch on YouTube',
        description: 'Aerial and courtyard views of Mysore Palace during the ten-day Nadahabba festival.',
        youtubeEmbedUrl: 'https://www.youtube.com/results?search_query=Mysore+Palace+Dasara+illumination+documentary',
        watchUrl: 'https://www.youtube.com/results?search_query=Mysore+Palace+Dasara+illumination+documentary',
      },
    ],
    officialLink: {
      label: 'Mysuru Dasara Official Portal',
      url: 'https://mysoredasara.gov.in/',
    },
  },
  {
    id: 'taj-mahotsav',
    name: 'Taj Mahotsav',
    state: 'Uttar Pradesh',
    district: 'Agra',
    city: 'Agra',
    season: 'February (18–27 February annually)',
    duration: '10 Days',
    relatedSiteId: 'taj-mahal',
    image: tajMahalImg,
    imageAlt: 'Taj Mahal backdrop representing the annual Taj Mahotsav festival at Shilpgram, Agra',
    shortDescription:
      'An annual ten-day arts, crafts, cuisine, and classical performance festival held at Shilpgram near the eastern gate of the Taj Mahal in Agra.',
    description:
      'Organized every February since 1992 by Uttar Pradesh Tourism at Shilpgram—just east of the Taj Mahal—Taj Mahotsav celebrates India’s regional arts and craft traditions. Hundreds of master artisans from across the country showcase marble inlay, wood carving, silk weaving, brassware, terracotta, and regional textiles alongside classical music, dance, and culinary traditions.',
    culturalSignificance:
      'Taj Mahotsav serves as a national platform preserving intangible cultural heritage and supporting rural master craftspeople directly. Its cultural evenings bring together Hindustani classical recitals, Kathak, folk ensembles from Braj and Rajasthan, mushaira poetry sessions, and dramatic storytelling evoking Mughal-era craft guilds.',
    traditions: [
      'Grand inaugural procession honoring regional folk artists and artisans',
      'National handicraft bazaar featuring marble inlay, Chikankari, and Zardozi',
      'Evening recitals of classical Hindustani music, Kathak, and Braj folk dance',
      'Regional Indian culinary pavilion showcasing Awadhi and Mughlai heritage dishes',
    ],
    locationLabel: 'Shilpgram, Near Eastern Gate of Taj Mahal, Agra, Uttar Pradesh',
    coordinates: {
      lat: 27.1704,
      lng: 78.0518,
    },
    videos: [
      {
        title: 'Taj Mahotsav Agra — Crafts, Culture & Performances',
        channel: 'Uttar Pradesh Tourism (Official YouTube)',
        duration: 'Watch on YouTube',
        description: 'Highlights of Shilpgram artisan pavilions, folk dance ensembles, and inaugural celebrations in Agra.',
        youtubeEmbedUrl: 'https://www.youtube.com/results?search_query=Taj+Mahotsav+Agra+official+UP+Tourism',
        watchUrl: 'https://www.youtube.com/results?search_query=Taj+Mahotsav+Agra+official+UP+Tourism',
      },
      {
        title: 'Agra Marble Inlay (Pietra Dura) & Shilpgram Heritage',
        channel: 'Indian Craft Heritage Archives',
        duration: 'Watch on YouTube',
        description: 'Inside the traditional stonework and inlay craft workshops connected to Agra’s Mughal legacy.',
        youtubeEmbedUrl: 'https://www.youtube.com/results?search_query=Agra+Taj+Mahal+pietra+dura+marble+inlay+artisan',
        watchUrl: 'https://www.youtube.com/results?search_query=Agra+Taj+Mahal+pietra+dura+marble+inlay+artisan',
      },
    ],
    officialLink: {
      label: 'Taj Mahotsav Official Information (UP Tourism)',
      url: 'https://www.tajmahotsav.org/',
    },
  },
];

export const REFERENCE_SOURCES = [
  {
    title: 'UNESCO World Heritage Centre — Taj Mahal (Ref. 252)',
    organization: 'United Nations Educational, Scientific and Cultural Organization',
    url: 'https://whc.unesco.org/en/list/252/',
    scope: 'Historical inscription, architectural criteria, and conservation status',
  },
  {
    title: 'Archaeological Survey of India (ASI)',
    organization: 'Ministry of Culture, Government of India',
    url: 'https://asi.nic.in/',
    scope: 'Protected monument records and architectural conservation guidelines',
  },
  {
    title: 'Mysore Palace Official Portal',
    organization: 'Mysore Palace Board, Government of Karnataka',
    url: 'https://mysorepalace.karnataka.gov.in/',
    scope: 'Amba Vilas Palace history, architecture, and visiting information',
  },
  {
    title: 'Karnataka Tourism — Official Heritage Directory',
    organization: 'Department of Tourism, Government of Karnataka',
    url: 'https://www.karnatakatourism.org/',
    scope: 'Mysore Palace, Murudeshwar Temple, and Yana Caves documentation',
  },
  {
    title: 'Uttara Kannada District Administration (NIC)',
    organization: 'Government of Karnataka & National Informatics Centre',
    url: 'https://uttarakannada.nic.in/',
    scope: 'Regional location, taluk records, and site descriptions for Murudeshwar and Yana',
  },
  {
    title: 'Taj Mahal & Taj Mahotsav Official Portals',
    organization: 'Department of Tourism, Government of Uttar Pradesh',
    url: 'https://www.tajmahal.gov.in/',
    scope: 'Visiting schedules, monument background, and Taj Mahotsav event dates',
  },
];
