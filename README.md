# NaviSphere

**NaviSphere (Vazhithunai)** is a Google Maps & Street View–inspired **360° Campus Walkthrough and 2D Indoor Navigation** web app built for **Sri Eshwar College of Engineering (SECE)** (hostel areas excluded).

---

## Features

- **360° Street View Walkthrough (`StreetViewNavigator`)**
  - Starts directly at **Main Gate** with smooth 60fps CSS 3D cube-map panning (`360°` yaw, vertical pitch, zoom, and keyboard arrows/`W`).
  - **198 interconnected non-hostel SECE panoramas** using real campus tour imagery (`https://campustour.sece.ac.in/`).
  - **Google Blue Ground Ribbon & Movable Arrows**: Pick any destination to compute the shortest path via Dijkstra, render an animated blue path ribbon on the ground, and push forward step-by-step into the next real 360° view.
  - **Side `3 / 2 / 1 / G` Floor Buttons**: Jump between Ground (`Admin`), Floor `1`, Floor `2`, and Floor `3` (`IT Centre`).
  - **Expandable 2D Corner Minimap**: Live FOV radar cone, active route overlay, click-to-jump nodes, and quick switch to the full 2D Floor Plan view.

- **2D Indoor Floor Plan Navigator (`IndoorMapView`)**
  - **7 Campus Buildings & 11 Floor Plans**: Main Block (`G, 1, 2, 3`), AI & DS Block (`G`), Mechanical Block (`G`), Auditorium & Guest Block (`1, 2, 3`), Amenity Centre (`G, 1`), Medical Centre (`G`), and NCC & NSS Block (`G`).
  - **Google Maps–style Directions**: Pick Start (`A`) and Destination (`B`) via dropdowns or by clicking directly on the map, with corridor-aligned routing, stairs-first multi-floor transitions, and clickable transfer badges.
  - **Room Info Cards**: Displays room type, description, tags, and real SECE 360° preview photos.

---

## Architecture

```
NaviSphere_Vazhithunai/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx                   # React DOM bootstrap
    ├── App.jsx                    # Mode switcher (360° Street View ↔ 2D Indoor Map)
    ├── index.css                  # Tailwind + custom animations (.route-flow, transitions)
    ├── data/
    │   ├── seceTourData.json      # 198 non-hostel 360° panoramas, cube folders & edge graph
    │   └── floorPlanData.js       # 7 buildings, 11 floor plans, room metadata & graph edges
    ├── utils/
    │   ├── projection360.js       # Spherical-to-screen projection, angle normalization & labels
    │   ├── streetRouting.js       # Dijkstra shortest path across 198 real 360° panoramas
    │   └── indoorRouting.js       # Dijkstra + corridor-waypoint geometry for 2D floor plans
    ├── views/
    │   ├── StreetViewNavigator.jsx # Full-screen 360° Street View experience
    │   └── IndoorMapView.jsx       # Full 2D Google Maps–style indoor floor plan view
    └── components/
        ├── streetview/            # CubePanorama360, GroundPathOverlay, StreetArrowHotspots, CornerMiniMap, SearchRouteBar, FloorSelector, CameraControls
        └── indoormap/             # Header, Sidebar, DirectionsPanel, FloorMapCanvas, RoomInfoCard, FloorSelectorOverlay, ZoomControls, Legend, MapLabel, roomTheme
```

---

## Tech Stack

- **React 18** + **Vite 6**
- **Tailwind CSS v3**
- **Lucide React** icons

---

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
