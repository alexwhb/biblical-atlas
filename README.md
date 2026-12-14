# Ecclesia Atlas

An interactive prototype for exploring **all churches of the Bible**, **biblical archaeological discoveries**, and **location-linked Scripture reading** on a synchronized historical atlas.

## Key Capabilities

- **Split Study Mode (Map + Bible Reader)**
  - Read all **66 books (1,189 chapters / 31,098 verses)** of the World English Bible offline with zero external API keys.
  - **Adaptive Geographic Context**: Displays **chapter/letter-level** provenance & destination context (e.g., *Ephesians 2* — written from Rome to Ephesus; *1 Corinthians 13* — written from Ephesus to Corinth) AND **verse-level** inline place highlighting (e.g., *Acts 16*, *Revelation 2–3*, *Joshua*, *2 Kings*) depending on what fits each passage.
  - Click any verse or highlighted place to fly the synced map directly there, trace narrative chapter trails in verse order, and open linked churches or archaeological dossiers.
- **Interactive Cartographic Atlas (`Atlas Map`)**
  - Custom SVG markers distinguishing the **Seven Churches of Revelation**, **New Testament Churches**, **Excavations**, **Inscriptions**, **Manuscripts**, **Artifacts**, and **Active Scripture Places**.
  - Zoom-aware radial decluttering for co-located sites (Jerusalem, Corinth, Ephesus, Caesarea Maritima).
  - Toggleable historical routes: Revelation Seven Churches Postal Circuit, Paul's 1st, 2nd, and 3rd Missionary Journeys, Paul's Voyage to Rome, and Early Apostolic Spread.
  - Four free basemaps (`Atlas`, `Topo`, `Satellite`, `Clean`) and regional quick-jump presets.
- **Churches of the Bible Directory (`Churches`)**
  - **50 New Testament churches & apostolic centers** across 6 regional groups, including a spotlight on the **Seven Churches of Revelation** with structured letter breakdowns (Christ's title, commendation, critique, exhortation, promise, and local historical allusion).
- **Archaeological Discoveries & Chronological Timeline (`Archaeology`)**
  - **110 archaeological discoveries** spanning Old Testament, Second Temple & Gospels, Apostolic Churches, and Early Christian eras — covering physical artifacts (Merneptah Stele, Black Obelisk of Shalmaneser III, Sennacherib's Taylor Prism, Hezekiah & Jeremiah Bullae, Yehohanan Crucifixion Heel Bone, Arch of Titus Relief, Tyrian Shekels, Stone Water Jars, Cyrus Cylinder, Caiaphas Ossuary), manuscripts (Dead Sea Scrolls, En-Gedi Leviticus Scroll, Elephantine & Amarna Archives, Rylands P52, Bodmer P66/P75, Chester Beatty P45/P46, Codex Sinaiticus/Vaticanus/Alexandrinus, Aleppo & Leningrad Codices), inscriptions (Tel Dan, Mesha, Pilate, Erastus, Gallio, Politarchs, Deir Alla Balaam, Alexamenos Graffito, Abercius, Miletus God-fearers), and excavations (Dura-Europos, Megiddo Prayer Hall, Pool of Siloam, Masada, Susa, Damascus Straight Street, Tyre, Gortyn St. Titus, Nicopolis, and more).
  - Switch between **Catalog Grid** and **Chronological Timeline**, with scholarly confidence ratings, museum/in-situ locations, key findings, and candid scholarly notes.
- **Global Search (`⌘K` / `Ctrl+K`) & Slide-Over Detail Inspector**
  - Search churches, archaeological finds, 1,335 geocoded biblical places, Bible books, or jump directly to any reference (e.g., `Acts 16:12`, `Rev 3:14`, `1 Cor 13`, `2 Kings 20`).

## Running Locally

```bash
bun install
bun run dev
```

Or build and preview the production bundle:

```bash
bun run build
bun run preview
```

### Scripts

- `bun run dev` — Start the Vite dev server (default port `5178`)
- `bun run typecheck` — Run strict TypeScript checking (`tsc --noEmit`)
- `bun run build` — Typecheck and create production bundle in `dist/`
- `bun run build:data` — Re-fetch and rebuild offline Bible & geocoding JSON datasets into `public/data/`
- `bun run fetch:media` — Re-fetch and verify Wikimedia Commons artifact/site photographs into `public/media/`
- `bun run deploy` — Run integrity verification, build `dist/`, and sync `dist/` to a remote static host configured via `.env.deploy` (`DEPLOY_SSH_HOST`, `DEPLOY_REMOTE_DIR`, `DEPLOY_PUBLIC_URL`)
- `bun scripts/verify-atlas.mjs` — Validate cross-links, coordinates, chapter counts, local photographs, key facts, citations, and geo summaries across all datasets

## License & Data Attribution

- **Code & Curated Metadata**: [MIT License](./LICENSE).
- **Scripture Text**: World English Bible (Public Domain), compiled from [`TehShrike/world-english-bible`](https://github.com/TehShrike/world-english-bible).
- **Verse-Level Place Geocoding**: [OpenBible.info Bible Geocoding Data](https://github.com/openbibleinfo/Bible-Geocoding-Data) (CC-BY 4.0).
- **Artifact & Site Photography**: Locally cached photographs from [Wikimedia Commons](https://commons.wikimedia.org/), each retaining its individual Public Domain / CC0 / CC-BY / CC-BY-SA credit, license, and source URL in `src/data/mediaCatalog.ts` and `src/data/mediaCatalogExpanded.ts`.
- **Map Tiles**: Esri National Geographic World Map, Esri World Topo, Esri World Imagery & Esri World Physical Relief.
