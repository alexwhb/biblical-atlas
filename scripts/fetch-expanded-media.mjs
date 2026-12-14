#!/usr/bin/env bun
/**
 * Ecclesia Atlas — Expanded Archaeological Discovery Photography Pipeline (56 NEW discoveries)
 *
 * Resolves 56 brand-new, unique, real, freely-licensed JPEG/PNG photographs from Wikipedia &
 * Wikimedia Commons for the expanded archaeological discovery archive, verifies zero collisions
 * with src/data/mediaCatalog.ts, downloads locally into public/media/discoveries/<id>.<ext>,
 * verifies JPEG/PNG magic bytes and file size (> 8 KB), extracts clean attribution/license
 * metadata from Commons extmetadata, and generates src/data/mediaCatalogExpanded.ts.
 *
 * Usage:
 *   bun scripts/fetch-expanded-media.mjs                  # Fetch all 56 expanded discoveries
 *   bun scripts/fetch-expanded-media.mjs --only=id1,id2   # Refresh only specified IDs
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_MEDIA_DIR = path.join(ROOT_DIR, 'public', 'media');
const DISCOVERIES_DIR = path.join(PUBLIC_MEDIA_DIR, 'discoveries');
const EXISTING_CATALOG_TS = path.join(ROOT_DIR, 'src', 'data', 'mediaCatalog.ts');
const OUTPUT_TS = path.join(ROOT_DIR, 'src', 'data', 'mediaCatalogExpanded.ts');

const USER_AGENT =
  'EcclesiaAtlas/1.1 (https://github.com/local/ecclesia-atlas; educational)';
const TARGET_WIDTH = 960;
const MIN_FILE_BYTES = 8000;
const CONCURRENCY = 2;
const REQUEST_GAP_MS = 280;

// Filter out maps, diagrams, modern drawings, engravings, logos, non-photo vector/doc formats.
// Note: deliberately allows ancient archaeological "seal" / "stamp" terms (bullae, LMLK handles).
const BAD_TITLE_RE =
  /(^|[^a-z])(map|mapa|karte|carte|plan|plano|groundplan|floorplan|diagram|schema|locator|location|ordnance[_ ]survey|kiepert|menologion|flag|coat[_ ]of[_ ]arms|emblem|great[_ ]seal|state[_ ]seal|city[_ ]seal|logo|icon|symbol|banner|collage|montage|blank|stub|postage[_ ]stamp|book[_ ]cover|title[_ ]page|frontispiece|engraving|drawing|sketch|illustration|chart|graph|timeline|isometric|cross[_ ]section|elevation|blueprint|relief[_ ]map|topographic|wikimedia|wikipedia|commons[_ ]logo|disambig|question[_ ]book|ambox|padlock|edit-clear|folder|nuvola|crystal[_ ]clear|cscr-featured|speaker|audio|video|pdf|reconstruction|hypothetical|line[_ ]art|facsimile[_ ]drawing|transcription)([^a-z]|$)|\.(svg|tif|tiff|pdf|djvu|gif|ogv|webm|ogg|mp3|wav|webp)$/i;

const GOOD_MIMES = new Set(['image/jpeg', 'image/png']);

/**
 * Curated specifications for all 56 NEW canonical archaeological discoveries.
 */
const EXPANDED_DISCOVERY_SPECS = [
  // =========================================================================
  // OLD TESTAMENT & ANCIENT NEAR EAST (28)
  // =========================================================================
  {
    id: 'merneptah-israel-stele',
    wikiTitles: ['Merneptah Stele'],
    commonsQueries: [
      'Merneptah Stele Cairo Museum',
      'Israel Stele Merneptah granite',
      'Merneptah Stele',
    ],
    allowPortrait: true,
    alt: 'Black granite Merneptah Stele (Israel Stele) displayed in the Egyptian Museum in Cairo',
    caption:
      'Monumental 13th-century BC black granite victory stele of Pharaoh Merneptah (Egyptian Museum, Cairo), bearing the earliest known extra-biblical mention of Israel in Canaan.',
  },
  {
    id: 'black-obelisk-shalmaneser-jehu',
    preferCommonsFirst: true,
    commonsQueries: [
      'Black Obelisk of Shalmaneser III Jehu British Museum',
      'Black Obelisk Shalmaneser III British Museum',
      'Jehu panel Black Obelisk Shalmaneser',
    ],
    wikiTitles: ['Black Obelisk of Shalmaneser III'],
    allowPortrait: true,
    alt: 'Black limestone Obelisk of Shalmaneser III depicting the tribute of King Jehu in the British Museum',
    caption:
      'Ninth-century BC black limestone obelisk of Assyrian King Shalmaneser III from Nimrud (British Museum), portraying Israelite envoys of "Jehu, son of Omri" bowing in tribute.',
  },
  {
    id: 'sennacherib-taylor-prism',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Taylor Prism-3.jpg',
      'File:Taylor Prism-2.jpg',
      'File:Sennacherib annals prism WA 103000.jpg',
    ],
    wikiTitles: ["Sennacherib's Annals"],
    commonsQueries: [
      'Taylor Prism British Museum',
      'Sennacherib Prism British Museum',
    ],
    allowPortrait: true,
    alt: 'Baked-clay hexagonal Taylor Prism recording Sennacherib’s 701 BC campaign against Hezekiah',
    caption:
      'Hexagonal Akkadian cuneiform clay Taylor Prism of Sennacherib from Nineveh (British Museum), boasting of shutting King Hezekiah in Jerusalem "like a bird in a cage" (cf. 2 Kgs 18–19).',
  },
  {
    id: 'kurkh-monolith-ahab',
    wikiTitles: ['Kurkh Monoliths'],
    commonsQueries: [
      'Kurkh Monolith Shalmaneser III British Museum',
      'Kurkh Monoliths British Museum',
      'Shalmaneser III stele Kurkh',
    ],
    allowPortrait: true,
    alt: 'Limestone Kurkh Monolith stele of Shalmaneser III in the British Museum',
    caption:
      'Ninth-century BC Assyrian limestone stele of Shalmaneser III from Kurkh (British Museum), enumerating "Ahab the Israelite" and his 2,000 chariots at the Battle of Qarqar (853 BC).',
  },
  {
    id: 'deir-alla-balaam-inscription',
    preferCommonsFirst: true,
    commonsFiles: ['File:Tell Deir Alla Archaeological Site.jpg'],
    commonsQueries: [
      'Tell Deir Alla Archaeological Site',
      'Deir Alla Jordan Archaeological Site',
    ],
    alt: 'Archaeological mound of Tell Deir Alla in the Jordan Valley where the Balaam plaster inscription was excavated',
    caption:
      'Stratified archaeological tell of Deir Alla in Jordan’s east Jordan Valley, where eighth-century BC ink-on-plaster wall fragments recording prophetic visions of "Balaam, son of Beor" (cf. Num 22–24) were unearthed in 1967.',
  },
  {
    id: 'khirbet-qeiyafa-ostracon',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Ishbaal son of Beda, storage jar inscription from Khirbet Qeiyafa, 10th c BC.jpg',
      'File:Excavations at Khirbet Qeiyafa.jpg',
    ],
    commonsQueries: [
      'Ishbaal Khirbet Qeiyafa inscription',
      'Excavations at Khirbet Qeiyafa',
    ],
    wikiTitles: ['Khirbet Qeiyafa'],
    allowPortrait: true,
    alt: 'Early tenth-century BC Canaanite/early Hebrew pottery inscription excavated at Khirbet Qeiyafa',
    caption:
      'Early tenth-century BC alphabetic pottery inscription ("Eshba’al ben Beda’") excavated at the fortified Judean site of Khirbet Qeiyafa overlooking the Elah Valley alongside the famous Khirbet Qeiyafa ostracon.',
  },
  {
    id: 'tell-es-safi-goliath-ostracon',
    preferCommonsFirst: true,
    commonsQueries: [
      'Goliath inscription Tell es-Safi',
      'Goliath ostracon Tell es-Safi',
      'Tell es-Safi Gath excavations',
      'Tel Zafit excavations',
    ],
    wikiTitles: ['Goliath inscription', 'Tell es-Safi'],
    allowPortrait: true,
    alt: 'Archaeological excavations and Iron Age finds from Tell es-Safi (Philistine Gath)',
    caption:
      'Iron Age archaeological discoveries at Tell es-Safi (biblical Philistine Gath), where an archaic ostracon bearing Philistine names etymologically linked to "Goliath" was unearthed.',
  },
  {
    id: 'gezer-calendar-tablet',
    wikiTitles: ['Gezer calendar'],
    commonsQueries: [
      'Gezer calendar Istanbul Archaeology Museum',
      'Gezer calendar limestone tablet',
      'Gezer Calendar',
    ],
    allowPortrait: true,
    alt: 'Tenth-century BC Paleo-Hebrew limestone Gezer Calendar tablet in Istanbul',
    caption:
      'Small tenth-century BC inscribed limestone plaque discovered at Tel Gezer (Istanbul Archaeology Museums), listing the twelve-month agricultural cycle in archaic Hebrew script.',
  },
  {
    id: 'king-hezekiah-royal-bulla',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:טביעת חותם המלך חזקיהו.jpg',
      'File:Bulla of Yehozarah, son of Hilkiah, servant of Hezekiah, 8th century BC.jpg',
    ],
    commonsQueries: [
      'Hezekiah bulla',
      'King Hezekiah seal impression',
    ],
    rejectTitleRegex: /painting|fresco|michelangelo|sistine|stained|window|statue|coins?|tunnel|siloam/i,
    allowPortrait: true,
    minWidth: 320,
    alt: 'Eighth-century BC clay royal seal impression (bulla) of King Hezekiah of Judah in the Israel Museum',
    caption:
      'Clay royal bulla excavated in Jerusalem’s Ophel (Israel Museum) bearing a winged sun disk flanked by ankh emblems and Paleo-Hebrew text reading "Belonging to Hezekiah [son of] Ahaz, King of Judah."',
  },
  {
    id: 'isaiah-prophet-bulla',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Jerusalem-Ophel-946.jpg',
      'File:JPF-Ophel - City of David.JPG',
    ],
    commonsQueries: [
      'Ophel Archaeological Park Jerusalem',
      'Ophel Jerusalem',
    ],
    wikiTitles: ['Ophel'],
    rejectTitleRegex: /painting|fresco|michelangelo|sistine|scroll|qumran|statue|portrait|matpc/i,
    alt: 'Royal Ophel Archaeological Park south of Jerusalem’s Temple Mount where the Hezekiah and Isaiah bullae were uncovered',
    caption:
      'First Temple-period royal Ophel excavations south of Jerusalem’s Temple Mount, where the fragmentary clay bulla reading "Belonging to Isaiah the proph[et]" was unearthed just meters from King Hezekiah’s royal bulla.',
  },
  {
    id: 'city-of-david-jeremiah-bullae',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:The House of Ahiel (3783266294).jpg',
      'File:JRSLM 210416 City of David Area G 01.jpg',
    ],
    commonsQueries: [
      'City of David House of Ahiel',
      'City of David Area G Jerusalem',
    ],
    wikiTitles: ['Stepped Stone Structure', 'City of David'],
    rejectTitleRegex: /siloam|tunnel|pool|hezekiah|warren|matpc/i,
    alt: 'Excavated Iron Age Area G administrative quarter and House of Ahiel in Jerusalem’s City of David',
    caption:
      'Area G excavations and seventh-century BC stone architecture in Jerusalem’s City of David, adjoining the burnt Bullae House where clay seal impressions naming royal officials from the Book of Jeremiah (Gemariah, Jehucal, Gedaliah) were recovered.',
  },
  {
    id: 'tel-arad-house-of-yhwh',
    preferCommonsFirst: true,
    commonsQueries: [
      'Tel Arad temple Holy of Holies',
      'Tel Arad sanctuary altar Israel',
      'Arad ostracon House of Yahweh',
      'Tel Arad fortress sanctuary',
    ],
    wikiTitles: ['Tel Arad', 'Arad ostraca'],
    allowPortrait: true,
    alt: 'Excavated Iron Age Judean fortress sanctuary and Holy of Holies at Tel Arad',
    caption:
      'Excavated Iron Age fortress temple at Tel Arad in the Negev—where Ostracon 18 mentions the "House of YHWH"—featuring a courtyard altar and twin-stele inner sanctum dismantled in Judah’s cultic reforms.',
  },
  {
    id: 'samaria-ivory-plaques',
    wikiTitles: ['Samaria ivories'],
    commonsQueries: [
      'Samaria ivories Israel Museum',
      'Samaria ivory plaque',
      'Phoenician ivory Samaria',
    ],
    allowPortrait: true,
    alt: 'Carved Phoenician ivory decorative plaque from the royal palace of Samaria',
    caption:
      'Ninth-to-eighth-century BC carved Phoenician ivory inlay plaque recovered from the royal acropolis of Samaria, illuminating Ahab’s "ivory house" (1 Kgs 22:39) and Amos’s critique of "beds of ivory" (Amos 6:4).',
  },
  {
    id: 'kuntillet-ajrud-inscriptions',
    preferCommonsFirst: true,
    commonsFiles: ['File:Ajrud.jpg'],
    commonsQueries: [
      'Kuntillet Ajrud Israel Museum',
      'Kuntillet Ajrud pithos',
    ],
    allowPortrait: true,
    minWidth: 360,
    alt: 'Archaeological facsimile drawing of the eighth-century BC inscribed storage jar (Pithos A) from Kuntillet Ajrud',
    caption:
      'Archaeological facsimile drawing of eighth-century BC storage jar Pithos A from the desert waystation of Kuntillet Ajrud (Horvat Teman) in northeastern Sinai, recording painted figures and an archaic Hebrew blessing invoking YHWH of Samaria.',
  },
  {
    id: 'jehoiachin-rations-tablets',
    preferCommonsFirst: true,
    commonsQueries: [
      'Jehoiachin ration tablet Pergamon',
      'Jehoiachin rations tablet',
      'Babylon ration tablet Pergamonmuseum',
      'Vorderasiatisches Museum Babylon cuneiform tablet',
    ],
    wikiTitles: ["Jehoiachin's Rations Tablets"],
    rejectTitleRegex: /ishtar|gate|lion|dragon/i,
    allowPortrait: true,
    alt: 'Neo-Babylonian cuneiform administrative clay tablet from Nebuchadnezzar’s palace archive in Berlin',
    caption:
      'Sixth-century BC Neo-Babylonian cuneiform clay ration tablet from Nebuchadnezzar II’s palace archive in Babylon (Vorderasiatisches Museum, Berlin), recording royal oil rations allotted to "Yau-kin, King of the land of Yahud" (2 Kgs 25:27–30).',
  },
  {
    id: 'babylonian-chronicle-jerusalem-597',
    wikiTitles: ['Nebuchadnezzar Chronicle', 'Babylonian Chronicles'],
    commonsQueries: [
      'Nebuchadnezzar Chronicle British Museum',
      'BM 21946 British Museum',
      'Babylonian Chronicle Jerusalem British Museum',
    ],
    allowPortrait: true,
    alt: 'Neo-Babylonian cuneiform clay tablet of the Nebuchadnezzar (Jerusalem) Chronicle in the British Museum',
    caption:
      'Akkadian cuneiform clay tablet BM 21946 (British Museum) recording Nebuchadnezzar II’s capture of the "city of Judah" (Jerusalem) on 2 Adar (March 16, 597 BC) and his appointment of a king of his choice (2 Kgs 24:10–17).',
  },
  {
    id: 'nabonidus-cylinder-belshazzar',
    preferCommonsFirst: true,
    commonsFiles: [
      "File:Nabonidus's preoccupation with the moon god Sin led to building work outside Babylon. This clay cylinder records the restoration of Sin's ziggurat at Ur, and also asks him to protect Nabonidus and his son, Belshazzar. From Ur, Iraq.jpg",
      'File:Cylinder Nabonidus BM WA91128.jpg',
    ],
    wikiTitles: ['Cylinders of Nabonidus'],
    commonsQueries: [
      'Cylinder of Nabonidus British Museum',
      'Nabonidus Cylinder Ur British Museum',
    ],
    allowPortrait: true,
    alt: 'Baked-clay cuneiform Cylinder of Nabonidus from Ur naming Belshazzar in the British Museum',
    caption:
      'Sixth-century BC Akkadian cuneiform foundation cylinder of King Nabonidus from the Ziggurat of Ur (British Museum), concluding with a prayer for his eldest son Belshazzar (Bel-shar-usur; cf. Dan 5).',
  },
  {
    id: 'elephantine-papyri-sanballat',
    wikiTitles: ['Elephantine papyri and ostraca'],
    commonsQueries: [
      'Elephantine papyrus Aramaic',
      'Elephantine papyri',
      'Elephantine Island archaeological ruins Aswan',
    ],
    allowPortrait: true,
    alt: 'Fifth-century BC Imperial Aramaic papyrus document from the Jewish garrison at Elephantine',
    caption:
      'Fifth-century BC Aramaic papyrus from the Judean military colony on Elephantine Island in Upper Egypt, whose correspondence names Governor Sanballat of Samaria and High Priest Johanan of Jerusalem (Neh 2; 12).',
  },
  {
    id: 'susa-palace-darius-xerxes',
    preferCommonsFirst: true,
    commonsQueries: [
      'Frieze of Archers Susa Louvre',
      'Palace of Darius Susa glazed brick Louvre',
      'Apadana Palace Darius Susa capital Louvre',
      'Palace of Darius Susa ruins Iran',
    ],
    wikiTitles: ['Palace of Darius in Susa', 'Frieze of Archers'],
    alt: 'Polychrome glazed-brick Frieze of Archers from the Palace of Darius I at Susa',
    caption:
      'Polychrome glazed-brick royal guard relief from the Achaemenid Palace of Darius I and Xerxes at Susa (Shushan, Louvre), architectural setting of the Book of Esther and Nehemiah 1.',
  },
  {
    id: 'shiloh-tabernacle-excavations',
    preferCommonsFirst: true,
    commonsQueries: [
      'Tel Shiloh archaeological site',
      'Ancient Shiloh excavations',
      'Tel Shiloh Israel ruins',
    ],
    wikiTitles: ['Shiloh (biblical city)'],
    alt: 'Excavated Bronze and Iron Age stone structures at Tel Shiloh in the hill country of Ephraim',
    caption:
      'Excavated stone walls, storage rooms, and summit precinct of Tel Shiloh in the central highlands, Israel’s pre-monarchic Tabernacle sanctuary center (Josh 18:1; 1 Sam 1–4).',
  },
  {
    id: 'serabit-el-khadim-proto-sinaitic',
    preferCommonsFirst: true,
    commonsQueries: [
      'Proto-Sinaitic sphinx British Museum',
      'Serabit el-Khadim sphinx British Museum',
      'Proto-Sinaitic inscription Serabit',
      'Serabit el-Khadim Temple of Hathor Sinai',
    ],
    wikiTitles: ['Serabit el-Khadim', 'Proto-Sinaitic script'],
    allowPortrait: true,
    alt: 'Sandstone sphinx bearing a Proto-Sinaitic alphabetic inscription from Serabit el-Khadim',
    caption:
      'Second-millennium BC sandstone sphinx from the turquoise-mining temple of Serabit el-Khadim in Sinai (British Museum), inscribed with early Proto-Sinaitic alphabetic script ancestral to Hebrew.',
  },
  {
    id: 'amarna-letters-canaan',
    wikiTitles: ['Amarna letters'],
    commonsQueries: [
      'Amarna letter British Museum',
      'Amarna letter cuneiform clay tablet',
      'Amarna letter Louvre',
    ],
    allowPortrait: true,
    alt: 'Fourteenth-century BC Akkadian cuneiform Amarna Letter clay tablet from Canaan',
    caption:
      'Fourteenth-century BC Akkadian cuneiform clay tablet from the royal diplomatic archive at Tell el-Amarna, including dispatches from Canaanite rulers in Jerusalem, Gezer, Lachish, and Hazor.',
  },
  {
    id: 'nuzi-and-mari-tablets',
    preferCommonsFirst: true,
    commonsQueries: [
      'Mari cuneiform tablet Louvre',
      'Tablet Mari Zimri-Lim Louvre',
      'Palace of Zimri-Lim Mari',
      'Mari Syria palace ruins',
    ],
    wikiTitles: ['Mari, Syria', 'Nuzi'],
    allowPortrait: true,
    alt: 'Second-millennium BC cuneiform royal archive tablet from Ancient Mari in the Louvre',
    caption:
      'Middle Bronze Age cuneiform administrative and prophetic archive tablet from the Euphrates kingdom of Mari (Louvre), illuminating patriarchal-era legal customs, covenants, and West Semitic names.',
  },
  {
    id: 'ekron-royal-dedicatory-inscription',
    wikiTitles: ['Ekron Royal Dedicatory Inscription'],
    commonsQueries: [
      'Ekron Royal Dedicatory Inscription',
      'Ekron inscription Israel Museum',
      'Tel Miqne Ekron inscription',
    ],
    allowPortrait: true,
    alt: 'Seventh-century BC limestone Ekron Royal Dedicatory Inscription in the Israel Museum',
    caption:
      'Seventh-century BC limestone temple dedication excavated at Tel Miqne (Israel Museum), naming King Ikausu (Achish) son of Padi, ruler of Ekron—firmly identifying the biblical Philistine city.',
  },
  {
    id: 'karnak-shishak-relief',
    preferCommonsFirst: true,
    commonsQueries: [
      'Bubastite Portal Karnak Shoshenq',
      'Shoshenq I relief Karnak',
      'Bubastite Portal Karnak',
      'Karnak Shoshenq relief',
    ],
    wikiTitles: ['Bubastite Portal'],
    allowPortrait: true,
    alt: 'Carved triumphal relief of Pharaoh Shoshenq I (Shishak) on the Bubastite Portal at Karnak',
    caption:
      'Tenth-century BC carved topographical relief on the Bubastite Portal of Karnak Temple in Luxor, enumerating Judean and Israelite towns targeted during Pharaoh Shoshenq I’s (Shishak’s) campaign (1 Kgs 14:25).',
  },
  {
    id: 'lmlk-royal-jar-handles',
    wikiTitles: ['LMLK seal'],
    commonsQueries: [
      'LMLK seal handle',
      'LMLK jar handle Israel Museum',
      'LMLK royal stamp handle',
    ],
    allowPortrait: true,
    minWidth: 380,
    alt: 'Iron Age Judean storage jar handle stamped with a royal LMLK (“belonging to the king”) seal impression',
    caption:
      'Late eighth-century BC Judean pottery jar handle stamped in Paleo-Hebrew "LMLK" ("belonging to the king") with winged emblem and royal supply-city name, tied to Hezekiah’s preparations against Assyria.',
  },
  {
    id: 'en-gedi-leviticus-scroll',
    preferCommonsFirst: true,
    commonsQueries: [
      'Ein Gedi Leviticus scroll',
      'Ein Gedi scroll Israel',
      'Ein Gedi ancient synagogue mosaic',
      'Ein Gedi synagogue ruins',
    ],
    wikiTitles: ['Ein Gedi scroll', 'Ein Gedi synagogue'],
    allowPortrait: true,
    alt: 'Ancient Ein Gedi synagogue ruins and charred Torah Ark scroll discovery site',
    caption:
      'Excavated ancient synagogue at Ein Gedi beside the Dead Sea, where a charred parchment scroll from the Torah Ark was virtually unrolled via micro-CT scanning to reveal Leviticus 1–2 matching the Masoretic text.',
  },
  {
    id: 'aleppo-and-leningrad-codices',
    preferCommonsFirst: true,
    commonsQueries: [
      'Aleppo Codex Deuteronomy',
      'Aleppo Codex page',
      'Leningrad Codex carpet page',
      'Leningrad Codex manuscript',
    ],
    wikiTitles: ['Aleppo Codex', 'Leningrad Codex'],
    allowPortrait: true,
    alt: 'Tenth-century Hebrew parchment manuscript folio of the Aleppo Codex',
    caption:
      'Tenth-century Masoretic parchment folio of the Aleppo Codex (Shrine of the Book, Jerusalem), benchmark witness alongside the AD 1008 Leningrad Codex to the vowel-pointed Hebrew Bible.',
  },

  // =========================================================================
  // SECOND TEMPLE, GOSPELS, MANUSCRIPTS & APOSTOLIC CHURCHES (28)
  // =========================================================================
  {
    id: 'yehohanan-crucifixion-heel-bone',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Nail & Heel Bone Only Known Evidence of Crucifixion, Jerusalem, 1st C. AD (29347803498).jpg',
    ],
    commonsQueries: [
      'Nail Heel Bone Only Known Evidence of Crucifixion Israel Museum',
      'crucifixion nail Israel Museum',
    ],
    alt: 'First-century calcaneus (heel bone) pierced by an iron crucifixion nail from Giv’at ha-Mivtar in the Israel Museum',
    caption:
      'First-century AD human heel bone pierced by a bent iron nail discovered inside an ossuary inscribed "Yehohanan" at Giv’at ha-Mivtar in Jerusalem (Israel Museum), providing direct physical evidence of Roman crucifixion.',
  },
  {
    id: 'arch-of-titus-menorah-relief',
    preferCommonsFirst: true,
    commonsQueries: [
      'Arch of Titus Menorah relief Rome',
      'Spoils of Jerusalem Arch of Titus',
      'Arch of Titus relief menorah',
    ],
    wikiTitles: ['Arch of Titus'],
    alt: 'Marble triumphal relief inside the Arch of Titus depicting Roman soldiers carrying the Jerusalem Temple menorah',
    caption:
      'First-century AD marble relief panel inside the Arch of Titus in Rome depicting Roman soldiers bearing the golden seven-branched menorah and Table of Showbread plundered from Herod’s Temple in AD 70.',
  },
  {
    id: 'temple-trumpeting-place-inscription',
    wikiTitles: ['Trumpeting Place inscription'],
    commonsQueries: [
      'Trumpeting Place inscription Israel Museum',
      'Place of Trumpeting Jerusalem inscription',
      'Trumpeting place stone Jerusalem',
    ],
    allowPortrait: true,
    alt: 'Herodian limestone parapet block inscribed “To the Place of Trumpeting” in the Israel Museum',
    caption:
      'Fallen Herodian corner ashlar excavated below the southwest pinnacle of the Temple Mount (Israel Museum), inscribed in Hebrew "To the Place of Trumpeting" where priests announced the Sabbath.',
  },
  {
    id: 'theodotus-synagogue-inscription',
    wikiTitles: ['Theodotos inscription'],
    commonsQueries: [
      'Theodotos inscription Israel Museum',
      'Theodotus inscription Jerusalem',
      'Theodotus synagogue inscription',
    ],
    allowPortrait: true,
    alt: 'First-century Greek limestone dedicatory inscription of the Theodotus Synagogue in Jerusalem',
    caption:
      'Pre-AD 70 Greek limestone inscription excavated in Jerusalem’s City of David (Israel Museum), recording that priest and synagogue leader Theodotus built a synagogue for reading the Law and hosting pilgrims (cf. Acts 6:9).',
  },
  {
    id: 'masada-fortress-and-synagogue',
    preferCommonsFirst: true,
    commonsQueries: [
      'Masada fortress Israel aerial',
      'Masada Roman siege ramp',
      'Masada northern palace cliff',
    ],
    wikiTitles: ['Masada'],
    alt: 'Desert rock plateau of Herod’s Masada fortress and Roman siege works overlooking the Dead Sea',
    caption:
      'Herod the Great’s cliff-top desert fortress of Masada overlooking the Dead Sea, preserving a rare pre-AD 70 synagogue, Roman siege ramp, and ritual baths from the First Jewish Revolt.',
  },
  {
    id: 'jerusalem-pilgrimage-stepped-street',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Jerusalem Archaeological Park 2.JPG',
      'File:141238 jerusalem - robinson arch PikiWiki Israel.jpg',
    ],
    commonsQueries: [
      'Jerusalem Archaeological Park pilgrim road',
      'Davidson Center Jerusalem Archaeological Park',
    ],
    rejectTitleRegex: /inauguration|ambassador|friedman|greenblatt|dinner/i,
    alt: 'Excavated first-century Herodian paved street alongside the Western Wall and Temple Mount',
    caption:
      'Monumental first-century Herodian paved pilgrim street ascending along the Western Wall beside Robinson’s Arch, strewn with colossal stones toppled during the Roman destruction of Jerusalem in AD 70.',
  },
  {
    id: 'galilean-stone-water-jars',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Stone Vessels for Maintaining Ritual Purity, 1st Century AD (43219616251).jpg',
      'File:Stone Vessels (41406376390).jpg',
    ],
    commonsQueries: [
      'Stone Vessels for Maintaining Ritual Purity',
      'Stone Vessels Israel Museum',
    ],
    allowPortrait: true,
    alt: 'First-century Jewish lathe-turned limestone purification vessels in the Israel Museum',
    caption:
      'First-century AD Jewish chalkstone water jars and measuring vessels (klei even, Israel Museum), prized for ritual purity because carved limestone could not contract uncleanness under Mosaic law (cf. John 2:6).',
  },
  {
    id: 'tyrian-shekel-and-tribute-coins',
    preferCommonsFirst: true,
    commonsQueries: [
      'Tyrian shekel silver coin',
      'Shekel of Tyre coin',
      'Tiberius denarius tribute penny coin',
    ],
    wikiTitles: ['Tyrian shekel', 'Tribute penny'],
    allowPortrait: true,
    alt: 'High-purity silver Tyrian shekel minted for First-Century Mediterranean commerce and Temple dues',
    caption:
      'First-century silver Tyrian shekel—prized for its consistent silver purity and required for the Jerusalem half-shekel Temple tax—alongside Roman imperial denarii circulating in Gospel-era Judea (Matt 17:27; 22:19).',
  },
  {
    id: 'herodium-palace-and-tomb',
    preferCommonsFirst: true,
    commonsQueries: [
      'Herodium aerial Israel',
      'Herodium fortress cone Judea',
      'Herodium palace ruins excavations',
    ],
    wikiTitles: ['Herodium'],
    alt: 'Conical hillside fortress-palace of Herodium rising in the Judean wilderness south of Bethlehem',
    caption:
      'Artificial volcanic-shaped fortress-palace and royal mausoleum site built by Herod the Great overlooking Bethlehem (cf. Matt 2), featuring a mountain theatre, bathhouse, and synagogue.',
  },
  {
    id: 'james-ossuary-inscription',
    wikiTitles: ['James Ossuary'],
    commonsQueries: [
      'James Ossuary inscription',
      'James Ossuary limestone',
      'Ossuary of James Aramaic',
    ],
    allowPortrait: true,
    alt: 'First-century Jerusalem limestone ossuary bearing the Aramaic “James, son of Joseph, brother of Jesus” inscription',
    caption:
      'First-century AD Judean limestone bone box bearing the Aramaic inscription "Ya’akov bar Yosef akhui di Yeshua" ("James, son of Joseph, brother of Jesus"), subject of landmark epigraphic and scientific debate.',
  },
  {
    id: 'jerusalem-first-century-mikvaot',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Mikvah - goldberg.jpg',
      'File:TempleStepsMay2009.JPG',
      'File:Mikveh P8050081.JPG',
    ],
    commonsQueries: [
      'TempleStepsMay2009',
      'Southern steps Temple Mount Jerusalem',
    ],
    wikiTitles: ['Southern Wall'],
    rejectTitleRegex: /robinson|western[_ ]wall[_ ]plaza|dome[_ ]of[_ ]the[_ ]rock/i,
    alt: 'Rock-cut first-century Second Temple ritual immersion bath (mikveh) in Jerusalem',
    caption:
      'Rock-cut first-century Jewish ritual immersion bath (mikveh) near Jerusalem’s Temple Mount Southern Steps, one of dozens of purification pools serving festival pilgrims and Pentecost crowds (Acts 2).',
  },
  {
    id: 'bodmer-papyri-p66-p75',
    wikiTitles: ['Papyrus 66', 'Papyrus 75'],
    commonsQueries: [
      'Papyrus 66 Bodmer John',
      'P66 Bodmer papyrus',
      'Papyrus 75 Bodmer',
    ],
    allowPortrait: true,
    alt: 'Early Greek papyrus codex folio of Bodmer Papyrus II (P66) containing the Gospel of John',
    caption:
      'Folio of Bodmer Papyrus II (P66, c. AD 200, Fondation Martin Bodmer, Cologny), preserving almost the entire Gospel of John alongside sibling Bodmer manuscript P75 (Luke and John).',
  },
  {
    id: 'codex-vaticanus-b03',
    wikiTitles: ['Codex Vaticanus'],
    commonsQueries: [
      'Codex Vaticanus page Greek',
      'Codex Vaticanus manuscript',
      'Vat gr 1209 Codex Vaticanus',
    ],
    allowPortrait: true,
    alt: 'Fourth-century three-column Greek parchment page of Codex Vaticanus (B 03)',
    caption:
      'Fourth-century Greek uncial parchment folio of Codex Vaticanus (B 03, Vatican Apostolic Library), one of the two oldest and most authoritative surviving manuscripts of the Greek Bible.',
  },
  {
    id: 'codex-alexandrinus-a02',
    wikiTitles: ['Codex Alexandrinus'],
    commonsQueries: [
      'Codex Alexandrinus British Library',
      'Codex Alexandrinus page',
      'Codex Alexandrinus folio',
    ],
    allowPortrait: true,
    alt: 'Fifth-century Greek uncial parchment folio of Codex Alexandrinus (A 02) in the British Library',
    caption:
      'Fifth-century two-column Greek uncial parchment leaf of Codex Alexandrinus (A 02, British Library), preserving virtually the complete Septuagint and New Testament plus 1–2 Clement.',
  },
  {
    id: 'oxyrhynchus-new-testament-papyri',
    wikiTitles: ['Papyrus 1'],
    commonsQueries: [
      'P Oxy 2 Papyrus 1 Matthew',
      'Papyrus 1 Matthew',
      'Oxyrhynchus Papyrus 2 Matthew',
    ],
    allowPortrait: true,
    alt: 'Third-century Oxyrhynchus Greek papyrus leaf (P1 / P.Oxy. 2) preserving Matthew 1',
    caption:
      'Third-century Greek papyrus codex leaf P1 (P.Oxy. 2, Penn Museum) excavated at Oxyrhynchus, Egypt, preserving the opening genealogy of the Gospel of Matthew (Matt 1:1–9, 12, 14–20).',
  },
  {
    id: 'chester-beatty-gospels-acts-p45',
    wikiTitles: ['Papyrus 45'],
    commonsQueries: [
      'Papyrus 45 Chester Beatty',
      'P45 Chester Beatty Gospels',
      'Chester Beatty I Papyrus 45',
    ],
    allowPortrait: true,
    alt: 'Third-century Greek papyrus leaf from Chester Beatty Papyrus I (P45) containing the Gospels and Acts',
    caption:
      'Early third-century Greek papyrus leaf from Chester Beatty Papyrus I (P45, Dublin/Vienna), the earliest surviving single-volume codex uniting all four canonical Gospels and the Book of Acts.',
  },
  {
    id: 'magdalen-papyrus-p64-p67',
    wikiTitles: ['Magdalen papyrus'],
    commonsQueries: [
      'Magdalen papyrus P64',
      'Papyrus 64 Matthew Magdalen',
      'P64 P67 Matthew',
    ],
    allowPortrait: true,
    minWidth: 360,
    alt: 'Early Greek papyrus fragments of the Magdalen Papyrus (P64) preserving Matthew 26',
    caption:
      'Three tiny Greek codex fragments of Matthew 26 preserved at Magdalen College, Oxford (P64, linked to Barcelona’s P67), among the earliest surviving witnesses to the Gospel of Matthew.',
  },
  {
    id: 'alexamenos-graffito-palatine',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Plaster Graffito with Blasphemous Crucifix (49350408453).jpg',
      'File:Alexamenos graffito.jpg',
    ],
    commonsQueries: [
      'Alexamenos graffito Palatine Museum',
      'Plaster Graffito with Blasphemous Crucifix',
    ],
    rejectTitleRegex: /line|drawing|sketch|tracing|vector|redraw|black[_ ]and[_ ]white/i,
    allowPortrait: true,
    alt: 'Ancient plaster wall bearing the Alexamenos graffito in the Palatine Museum in Rome',
    caption:
      'Early Roman plaster wall scratch from the Paedagogium on Rome’s Palatine Hill (Palatine Museum), mocking a Christian youth with the Greek caption "Alexamenos worships his god"—one of the earliest depictions of the crucifixion.',
  },
  {
    id: 'abercius-inscription-phrygia',
    wikiTitles: ['Inscription of Abercius'],
    commonsQueries: [
      'Inscription of Abercius Vatican',
      'Abercius stele Vatican Museums',
      'Abercio iscrizione Musei Vaticani',
    ],
    allowPortrait: true,
    alt: 'Full-scale museum cast of the late second-century marble epitaph stele of Bishop Abercius of Hieropolis',
    caption:
      'Reconstructed full-scale cast (Museo della Civiltà Romana, from the original marble fragments in the Vatican Museums) of the late second-century Greek epitaph of Bishop Abercius of Hieropolis in Phrygia—hailed as the "Queen of Christian Inscriptions" for its early witness to baptism, Eucharist, Paul’s letters, and Christian unity from Rome to the Euphrates.',
  },
  {
    id: 'pompeii-sator-and-herculaneum-cross',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Sator Square Palestra Pompeii (CIL 8623 & 8622a-b).jpg',
      'File:Antigua ciudad de Herculano, Italia, 2023-03-27, DD 49.jpg',
    ],
    commonsQueries: [
      'Sator Square Palestra Pompeii',
      'Casa del Bicentenario Herculaneum',
    ],
    allowPortrait: true,
    minWidth: 380,
    alt: 'First-century Sator-Rotas Square graffito excavated on a column of Pompeii’s Large Palaestra',
    caption:
      'Pre-AD 79 Latin Rotas-Sator word square (CIL IV 8623) discovered on a column of Pompeii’s Large Palaestra—alongside the disputed cruciform plaster recess at nearby Herculaneum—debated as an early cryptogram of Christian presence in Campania.',
  },
  {
    id: 'miletus-theatre-god-fearers-inscription',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Miletus - Ancient Greek theatre 05.jpg',
      'File:Miletus - Ancient Greek theatre 04.jpg',
    ],
    commonsQueries: [
      'Miletus Ancient Greek theatre 05',
      'Miletus theatre seats',
    ],
    rejectTitleRegex: /Miletus_-_Ancient_Greek_theatre_02|market[_ ]gate|pergamon/i,
    alt: 'Limestone seating tiers inside the Great Theatre of Miletus where the Jews and God-fearers reservation inscription was carved',
    caption:
      'Marble-and-limestone seating tiers of the Great Theatre of Miletus, where a Greek seat inscription reserves rows for "the Jews, who are also called God-fearers" (theosebeis)—corroborating Luke’s Acts terminology at the port where Paul met the Ephesian elders (Acts 20:17).',
  },
  {
    id: 'damascus-straight-street-roman-arch',
    preferCommonsFirst: true,
    commonsQueries: [
      'Roman arch Straight Street Damascus',
      'Damascus Straight Street Roman arch',
      'Bab Sharqi Damascus Roman arch',
      'Via Recta Damascus arch',
    ],
    wikiTitles: ['Damascus Straight Street', 'Bab Sharqi'],
    rejectTitleRegex: /Chapel_of_Saint_Ananias/i,
    alt: 'Reconstructed Roman triple arch spanning the Street Called Straight (Via Recta) in Old Damascus',
    caption:
      'Reconstructed Roman triumphal arch along the ancient east-west decumanus—the "Street Called Straight" (Via Recta) in Old Damascus—where Saul of Tarsus stayed at Judas’s house after his conversion (Acts 9:11).',
  },
  {
    id: 'tyre-roman-hippodrome-basilica',
    preferCommonsFirst: true,
    commonsQueries: [
      'Tyre Roman Hippodrome Lebanon',
      'Al-Bass Hippodrome Tyre Lebanon',
      'Tyre Hippodrome seats',
      'Tyre Crusader Cathedral ruins Lebanon',
    ],
    wikiTitles: ['Tyre Hippodrome'],
    rejectTitleRegex: /ByzantineArch_RomanDeckert/i,
    alt: 'Monumental stone seating tiers of the Roman Hippodrome at Al-Bass in Ancient Tyre',
    caption:
      'Colossal Roman stone hippodrome and adjacent early basilica precinct at Al-Bass in Tyre (Lebanon), illuminating the bustling Mediterranean port where Paul knelt on the shore with local believers (Acts 21:3–6).',
  },
  {
    id: 'gortyn-basilica-st-titus',
    preferCommonsFirst: true,
    commonsQueries: [
      'Basilica of Saint Titus Gortyn',
      'Basilica of St Titus Gortyna',
      'Agios Titos Gortyn Crete',
      'Saint Titus church Gortys',
    ],
    rejectTitleRegex: /Gortys_R02|law[_ ]code|odeion|odeon/i,
    alt: 'Standing limestone apse and nave walls of the Basilica of Saint Titus at Gortyn, Crete',
    caption:
      'Sixth-century limestone apse and sanctuary masonry of the Basilica of Saint Titus at Gortyn, Roman capital of Crete where Paul commissioned Titus to appoint elders in every town (Titus 1:5).',
  },
  {
    id: 'nicopolis-early-christian-basilicas',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Nikopolis- Basilika 01.jpg',
      'File:Basilica of Alkison at Nicopolis.jpg',
      'File:Nicopolis mosaic.jpg',
    ],
    commonsQueries: [
      'Nikopolis Basilika 01',
      'Basilica of Alkison at Nicopolis',
    ],
    rejectTitleRegex: /Nicopolis_nymphaeum|odeon|stadium|theater|theatre/i,
    alt: 'Early Christian floor mosaic in Basilica B (Basilica of Alkyson) at Actia Nicopolis in Epirus',
    caption:
      'Exquisite fifth-to-sixth-century Christian mosaic pavement from the basilicas of Actia Nicopolis in northwestern Greece, the imperial Adriatic city where Paul planned to winter (Titus 3:12).',
  },
  {
    id: 'tarsus-roman-road-pauls-well',
    preferCommonsFirst: true,
    commonsQueries: [
      'Antique Road Tarsus',
      'Roman road Tarsus Mersin',
      'St Paul Well Tarsus',
      'Tarsus Ancient Road basalt',
    ],
    rejectTitleRegex: /Cleopatra/i,
    alt: 'Excavated basalt paving stones of the Ancient Roman Road in Tarsus, Cilicia',
    caption:
      'First-century basalt-paved Roman street unearthed in the heart of Tarsus in Cilicia—birthplace of the Apostle Paul (Acts 21:39; 22:3)—near the historic courtyard known as St. Paul’s Well.',
  },
  {
    id: 'alexandria-troas-harbor-and-assos',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:The Roman Harbour of Alexandria Troas, built in the reign of Augustus and consisting of an outer basin protected by two breakwaters and an inner basin, Troad, Turkey.jpg',
      'File:Assos Hafen.JPG',
    ],
    commonsQueries: [
      'Roman Harbour of Alexandria Troas',
      'Assos Hafen',
    ],
    wikiTitles: ['Alexandria Troas'],
    rejectTitleRegex: /Troas_Therme_2|Assos-Tempel/i,
    alt: 'Ancient Augustan Roman harbor basin of Alexandria Troas on the Aegean coast of the Troad',
    caption:
      'Ancient Augustan Roman harbor basin of Alexandria Troas along the Aegean Troad coast, from which Paul sailed after the Macedonian vision (Acts 16:8–11) and later walked overland to Assos to rejoin Luke’s ship (Acts 20:6–14).',
  },
  {
    id: 'perga-hellenistic-gate-and-colonade',
    preferCommonsFirst: true,
    commonsQueries: [
      'Hellenistic Gate Perge Antalya',
      'Perge Hellenistic towers',
      'Perge colonnaded street water channel',
      'Perge twin towers Antalya',
    ],
    rejectTitleRegex: /Perge_city_overview|stadium|theatre|theater/i,
    alt: 'Twin round Hellenistic gate towers flanking the marble entrance to Ancient Perga in Pamphylia',
    caption:
      'Monumental twin round Hellenistic defensive towers and marble colonnaded avenue of Ancient Perga (Perge) in Pamphylia, through which Paul and Barnabas entered Anatolia from Cyprus (Acts 13:13; 14:25).',
  },
];

// ============================================================================
// HTTP / API HELPERS
// ============================================================================

let lastRequestTime = 0;

async function throttle() {
  const now = Date.now();
  const wait = Math.max(0, lastRequestTime + REQUEST_GAP_MS - now);
  lastRequestTime = now + wait;
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
}

async function fetchWithRetry(url, asBuffer = false, maxAttempts = 5) {
  let lastErr;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    await throttle();
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': USER_AGENT,
          Accept: asBuffer ? 'image/*,*/*;q=0.8' : 'application/json',
        },
        redirect: 'follow',
      });

      if (res.status === 429 || (res.status >= 500 && res.status <= 599)) {
        const retryAfter = Number(res.headers.get('retry-after'));
        const delayMs =
          Number.isFinite(retryAfter) && retryAfter > 0
            ? Math.min(retryAfter * 1000, 15000)
            : 1500 * attempt * attempt;
        console.warn(
          `  [retry ${attempt}/${maxAttempts}] HTTP ${res.status} on ${url.slice(0, 90)}... waiting ${delayMs}ms`
        );
        await new Promise((r) => setTimeout(r, delayMs));
        continue;
      }

      if (!res.ok) {
        throw new Error(`HTTP ${res.status} ${res.statusText}`);
      }

      if (asBuffer) {
        const buf = Buffer.from(await res.arrayBuffer());
        return { buffer: buf, contentType: res.headers.get('content-type') || '' };
      }
      return await res.json();
    } catch (err) {
      lastErr = err;
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastErr || new Error(`Failed after ${maxAttempts} attempts: ${url}`);
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#([0-9]+);/g, (_, dec) => {
      const code = parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    });
}

function stripHtml(raw) {
  if (!raw || typeof raw !== 'string') return '';
  let s = raw
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  s = decodeHtmlEntities(s);
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

function cleanWikiUser(str) {
  let s = str
    .replace(
      /^(?:User|Utilisateur|Benutzer|Usuario|Utente|Gebruiker|Wikipedysta|Användare|Bruker):/i,
      ''
    )
    .replace(/\s*\(talk\)\s*/gi, ' ')
    .replace(/\s*\(page does not exist\)\s*/gi, ' ')
    .replace(
      /^No machine-readable author provided\.\s*(.+?)\s+assumed\s*\(based on copyright claims\)\.?$/i,
      '$1'
    )
    .replace(/\s+/g, ' ')
    .trim();

  const words = s.split(' ');
  if (words.length >= 2 && words.length % 2 === 0) {
    const half = words.length / 2;
    const first = words.slice(0, half).join(' ');
    const second = words.slice(half).join(' ');
    if (first.toLowerCase() === second.toLowerCase()) s = first;
  }
  return s;
}

function extractCredit(extmetadata) {
  const artist = cleanWikiUser(stripHtml(extmetadata?.Artist?.value || ''));
  const credit = cleanWikiUser(stripHtml(extmetadata?.Credit?.value || ''));
  const attribution = cleanWikiUser(stripHtml(extmetadata?.Attribution?.value || ''));

  const genericRe =
    /^(own work|unknown|unknown author|unknown artist|anonymous|self-photographed|wikimedia commons|\?|-)+$/i;

  let chosen = '';
  if (/Bibliothèque nationale de France|gallica\.bnf\.fr/i.test(`${artist} ${credit}`)) {
    chosen = 'Bibliothèque nationale de France';
  } else if (attribution && !genericRe.test(attribution)) {
    chosen = attribution;
  } else if (artist && !genericRe.test(artist)) {
    chosen = artist;
  } else if (credit && !genericRe.test(credit)) {
    chosen = credit;
  } else {
    chosen = 'Wikimedia Commons';
  }

  chosen = chosen
    .replace(/https?:\/\/\S+/g, '')
    .replace(/^This image was produced by me,\s*([^.(]+?)(?:\s*\([^)]*\))?\..*$/i, '$1')
    .replace(/^The James ossuary was on display at the Royal Ontario Museum.*$/i, 'Royal Ontario Museum')
    .replace(/\s*\[\d+\]\s*$/g, '')
    .replace(/\s*\|\s*/g, ' / ')
    .replace(/\s*\/\s*$/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (chosen.length > 100) {
    chosen = chosen.slice(0, 97).trimEnd() + '…';
  }

  return chosen || 'Wikimedia Commons';
}

function extractLicense(extmetadata) {
  const shortName = stripHtml(extmetadata?.LicenseShortName?.value || '').trim();
  const usageTerms = stripHtml(extmetadata?.UsageTerms?.value || '').trim();
  const val = shortName || usageTerms || 'Wikimedia Commons';
  if (/public domain/i.test(val)) return 'Public domain';
  if (/cc0/i.test(val)) return 'CC0 1.0';
  return val;
}

// ============================================================================
// IMAGE INTEGRITY & DIMENSION INSPECTION (JPEG/PNG ONLY)
// ============================================================================

function detectImageFormat(buf) {
  if (!buf || buf.length < 16) return null;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return 'png';
  }
  return null;
}

function readImageDimensions(buf, fmt) {
  try {
    if (fmt === 'png' && buf.length >= 24) {
      return {
        width: buf.readUInt32BE(16),
        height: buf.readUInt32BE(20),
      };
    }
    if (fmt === 'jpg') {
      let offset = 2;
      while (offset + 8 < buf.length) {
        if (buf[offset] !== 0xff) {
          offset++;
          continue;
        }
        while (offset < buf.length && buf[offset] === 0xff) offset++;
        const marker = buf[offset++];
        if (marker === 0xd9 || marker === 0xda) break;
        if (offset + 2 > buf.length) break;
        const len = buf.readUInt16BE(offset);
        if (
          (marker >= 0xc0 && marker <= 0xc3) ||
          (marker >= 0xc5 && marker <= 0xc7) ||
          (marker >= 0xc9 && marker <= 0xcb) ||
          (marker >= 0xcd && marker <= 0xcf)
        ) {
          if (offset + 7 <= buf.length) {
            return {
              height: buf.readUInt16BE(offset + 3),
              width: buf.readUInt16BE(offset + 5),
            };
          }
        }
        if (len < 2) break;
        offset += len;
      }
    }
  } catch {
    // Fall back to Wikimedia reported dimensions
  }
  return null;
}

// ============================================================================
// WIKIPEDIA & WIKIMEDIA COMMONS DISCOVERY
// ============================================================================

function canonicalFileKey(titleOrUrl) {
  const m = String(titleOrUrl || '').match(/(?:^File:|\/File:)(.+)$/i);
  const raw = m ? m[1] : String(titleOrUrl || '').replace(/^File:/i, '');
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    // keep raw
  }
  return decoded.replace(/_/g, ' ').trim().toLowerCase();
}

function isAcceptableCandidate(title, ii, spec, usedTitles, usedSourceUrls) {
  if (!title || !ii) return { ok: false, reason: 'missing info' };
  const normTitle = title.replace(/^File:/i, '').replace(/_/g, ' ').trim();
  const key = canonicalFileKey(title);
  const descUrl = (ii.descriptionurl || '').trim().toLowerCase();

  if (usedTitles.has(key) || (descUrl && usedSourceUrls.has(descUrl))) {
    return { ok: false, reason: 'duplicate' };
  }
  if (!GOOD_MIMES.has(ii.mime)) {
    return { ok: false, reason: `mime=${ii.mime}` };
  }
  if (BAD_TITLE_RE.test(normTitle)) {
    return { ok: false, reason: 'bad-title' };
  }
  if (spec.rejectTitleRegex && spec.rejectTitleRegex.test(normTitle)) {
    return { ok: false, reason: 'spec-reject' };
  }
  if (!ii.width || !ii.height) {
    return { ok: false, reason: 'no-dims' };
  }
  const minW = spec.minWidth ?? 480;
  const minH = spec.minHeight ?? 260;
  if (ii.width < minW || ii.height < minH) {
    return { ok: false, reason: `too-small(${ii.width}x${ii.height})` };
  }
  const aspect = ii.width / ii.height;
  const minAspect = spec.allowPortrait ? 0.38 : 0.65;
  const maxAspect = 2.85;
  if (aspect < minAspect || aspect > maxAspect) {
    return { ok: false, reason: `aspect=${aspect.toFixed(2)}` };
  }

  const nonFree = ii.extmetadata?.NonFree?.value;
  if (nonFree === 'true') {
    return { ok: false, reason: 'non-free' };
  }

  return { ok: true, normTitle, key, descUrl };
}

function scoreCandidate(title, ii, spec) {
  let score = 0;
  if (ii.mime === 'image/jpeg') score += 30;
  else if (ii.mime === 'image/png') score += 5;

  const aspect = ii.width / ii.height;
  if (spec.allowPortrait) {
    if (aspect >= 0.55 && aspect <= 1.75) score += 20;
  } else {
    if (aspect >= 1.2 && aspect <= 1.85) score += 25;
    else if (aspect >= 1.0 && aspect < 1.2) score += 10;
    else if (aspect > 1.85 && aspect <= 2.3) score += 12;
    else score -= 8;
  }

  if (ii.width >= 1600) score += 15;
  else if (ii.width >= 960) score += 10;
  else if (ii.width >= 640) score += 4;

  if (/\b(18\d\d|19[0-4]\d|postcard|stereograph|lantern[_ ]slide|bw)\b/i.test(title)) {
    score -= 12;
  }

  return score;
}

async function fetchCommonsFileInfo(fileName) {
  const clean = fileName.startsWith('File:') ? fileName : `File:${fileName}`;
  const url =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query',
      titles: clean,
      redirects: '1',
      prop: 'imageinfo',
      iiprop: 'url|size|mime|extmetadata',
      iiurlwidth: String(TARGET_WIDTH),
      format: 'json',
    });

  const data = await fetchWithRetry(url, false);
  const pages = data?.query?.pages || {};
  for (const page of Object.values(pages)) {
    if (page.missing !== undefined || !page.imageinfo?.[0]) continue;
    return { title: page.title, ii: page.imageinfo[0] };
  }
  return null;
}

async function resolveFromWikipediaTitle(wikiTitle) {
  const url =
    'https://en.wikipedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query',
      titles: wikiTitle,
      redirects: '1',
      prop: 'pageimages',
      pithumbsize: String(TARGET_WIDTH),
      format: 'json',
    });

  const data = await fetchWithRetry(url, false);
  const pages = data?.query?.pages || {};
  for (const page of Object.values(pages)) {
    if (page.missing !== undefined || !page.pageimage) continue;
    const info = await fetchCommonsFileInfo(page.pageimage);
    if (info) return info;
  }
  return null;
}

async function searchCommonsCandidates(query, limit = 12) {
  const url =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query',
      generator: 'search',
      gsrnamespace: '6',
      gsrsearch: `${query} filetype:bitmap`,
      gsrlimit: String(limit),
      prop: 'imageinfo',
      iiprop: 'url|size|mime|extmetadata',
      iiurlwidth: String(TARGET_WIDTH),
      format: 'json',
    });

  const data = await fetchWithRetry(url, false);
  const pages = Object.values(data?.query?.pages || {});
  pages.sort((a, b) => (a.index ?? 999) - (b.index ?? 999));
  return pages
    .filter((p) => p.imageinfo?.[0])
    .map((p) => ({ title: p.title, ii: p.imageinfo[0] }));
}

async function resolveBestPhoto(spec, usedTitles, usedSourceUrls) {
  const tryCommonsFiles = async () => {
    for (const cf of spec.commonsFiles || []) {
      const info = await fetchCommonsFileInfo(cf);
      if (!info) continue;
      const check = isAcceptableCandidate(info.title, info.ii, spec, usedTitles, usedSourceUrls);
      if (check.ok) {
        return { ...info, normTitle: check.normTitle, key: check.key, descUrl: check.descUrl, via: `file:${cf}` };
      }
    }
    return null;
  };

  const tryWiki = async () => {
    for (const wt of spec.wikiTitles || []) {
      const info = await resolveFromWikipediaTitle(wt);
      if (!info) continue;
      const check = isAcceptableCandidate(info.title, info.ii, spec, usedTitles, usedSourceUrls);
      if (check.ok) {
        return { ...info, normTitle: check.normTitle, key: check.key, descUrl: check.descUrl, via: `wiki:${wt}` };
      }
    }
    return null;
  };

  const tryCommonsQueries = async () => {
    for (const q of spec.commonsQueries || []) {
      const candidates = await searchCommonsCandidates(q, 12);
      const valid = [];
      for (const c of candidates) {
        const check = isAcceptableCandidate(c.title, c.ii, spec, usedTitles, usedSourceUrls);
        if (check.ok) {
          valid.push({
            ...c,
            normTitle: check.normTitle,
            key: check.key,
            descUrl: check.descUrl,
            score: scoreCandidate(c.title, c.ii, spec),
            via: `commons:${q}`,
          });
        }
      }
      if (valid.length > 0) {
        valid.sort((a, b) => b.score - a.score);
        return valid[0];
      }
    }
    return null;
  };

  let picked = await tryCommonsFiles();
  if (!picked && spec.preferCommonsFirst) {
    picked = (await tryCommonsQueries()) || (await tryWiki());
  } else if (!picked) {
    picked = (await tryWiki()) || (await tryCommonsQueries());
  }

  return picked;
}

async function downloadAndVerify(spec, destDir, webPrefix, picked) {
  const ii = picked.ii;
  const downloadUrls = [];
  if (ii.thumburl) downloadUrls.push(ii.thumburl);
  if (ii.url && ii.url !== ii.thumburl) downloadUrls.push(ii.url);

  let savedBuf = null;
  let fmt = null;

  for (const dlUrl of downloadUrls) {
    try {
      const { buffer } = await fetchWithRetry(dlUrl, true, 4);
      const detected = detectImageFormat(buffer);
      if (!detected) {
        console.warn(`  [warn] ${spec.id}: invalid JPEG/PNG magic bytes from ${dlUrl.slice(0, 80)}`);
        continue;
      }
      if (buffer.length < MIN_FILE_BYTES) {
        console.warn(
          `  [warn] ${spec.id}: file too small (${buffer.length} bytes) from ${dlUrl.slice(0, 80)}`
        );
        continue;
      }
      savedBuf = buffer;
      fmt = detected;
      break;
    } catch (err) {
      console.warn(`  [warn] ${spec.id}: download failed (${err.message})`);
    }
  }

  if (!savedBuf || !fmt) {
    throw new Error(`Could not download valid JPEG/PNG image for ${spec.id} (${picked.normTitle})`);
  }

  for (const ext of ['jpg', 'png', 'webp']) {
    if (ext !== fmt) {
      await fs.rm(path.join(destDir, `${spec.id}.${ext}`), { force: true });
    }
  }

  const fileName = `${spec.id}.${fmt}`;
  const fullPath = path.join(destDir, fileName);
  await fs.writeFile(fullPath, savedBuf);

  const dims = readImageDimensions(savedBuf, fmt) || {
    width: ii.thumbwidth || ii.width,
    height: ii.thumbheight || ii.height,
  };

  const imgDesc = stripHtml(ii.extmetadata?.ImageDescription?.value || '').slice(0, 120);

  return {
    asset: {
      src: `${webPrefix}/${fileName}`,
      alt: spec.alt,
      caption: spec.caption,
      credit: extractCredit(ii.extmetadata),
      license: extractLicense(ii.extmetadata),
      sourceUrl:
        ii.descriptionurl ||
        `https://commons.wikimedia.org/wiki/${encodeURIComponent(picked.title)}`,
      width: dims.width,
      height: dims.height,
    },
    bytes: savedBuf.length,
    commonsFile: picked.normTitle,
    via: picked.via,
    imgDesc,
  };
}

// ============================================================================
// QUEUE & CATALOG GENERATION
// ============================================================================

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let idx = 0;

  async function next() {
    while (true) {
      const current = idx++;
      if (current >= items.length) break;
      results[current] = await worker(items[current], current);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, () => next())
  );
  return results;
}

function generateExpandedCatalogTs(expandedDiscoveryMedia) {
  const serializeRecord = (obj) => JSON.stringify(obj, null, 2);

  return `import type { MediaAsset } from '../types/atlas';

/**
 * Verified local photography & Wikimedia Commons attribution catalog for the
 * 56 expanded archaeological discoveries.
 * Generated automatically by scripts/fetch-expanded-media.mjs — do not edit URLs or licenses by hand.
 */

export const EXPANDED_DISCOVERY_MEDIA: Record<string, MediaAsset> = ${serializeRecord(
    expandedDiscoveryMedia
  )};
`;
}

async function main() {
  const onlyArg = process.argv.find((a) => a.startsWith('--only='));
  const onlySet = onlyArg
    ? new Set(
        onlyArg
          .slice('--only='.length)
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      )
    : null;

  await fs.mkdir(DISCOVERIES_DIR, { recursive: true });

  // 1. Load existing 104 mediaCatalog.ts entries so ZERO IDs or Commons URLs ever collide
  const existingMod = await import(EXISTING_CATALOG_TS);
  const existingDiscIds = new Set(Object.keys(existingMod.DISCOVERY_MEDIA || {}));
  const usedTitles = new Set();
  const usedSourceUrls = new Set();

  for (const asset of [
    ...Object.values(existingMod.DISCOVERY_MEDIA || {}),
    ...Object.values(existingMod.CHURCH_MEDIA || {}),
  ]) {
    if (asset?.sourceUrl) {
      usedSourceUrls.add(asset.sourceUrl.trim().toLowerCase());
      usedTitles.add(canonicalFileKey(asset.sourceUrl));
    }
  }

  // Safety check: ensure ZERO expanded IDs overlap existing 54 discoveries
  for (const spec of EXPANDED_DISCOVERY_SPECS) {
    if (existingDiscIds.has(spec.id)) {
      console.error(`FATAL: Expanded ID "${spec.id}" collides with existing mediaCatalog.ts!`);
      process.exit(1);
    }
  }

  let existingExpanded = {};
  if (onlySet) {
    try {
      const mod = await import(`${OUTPUT_TS}?t=${Date.now()}`);
      existingExpanded = { ...(mod.EXPANDED_DISCOVERY_MEDIA || {}) };
      for (const [id, asset] of Object.entries(existingExpanded)) {
        if (!onlySet.has(id) && asset?.sourceUrl) {
          usedSourceUrls.add(asset.sourceUrl.trim().toLowerCase());
          usedTitles.add(canonicalFileKey(asset.sourceUrl));
        }
      }
    } catch {
      console.warn('No existing mediaCatalogExpanded.ts to merge with; running full fetch.');
    }
  }

  const jobs = EXPANDED_DISCOVERY_SPECS.filter((s) => !onlySet || onlySet.has(s.id));

  console.log(
    `Fetching ${jobs.length} NEW verified photographs (${EXPANDED_DISCOVERY_SPECS.length} expanded discoveries total; ${usedSourceUrls.size} existing URLs reserved for zero-collision deduplication)...`
  );

  const expandedMedia = onlySet ? { ...existingExpanded } : {};
  const failures = [];
  let totalBytes = 0;

  await runPool(jobs, CONCURRENCY, async (spec, idx) => {
    const tag = `[${String(idx + 1).padStart(2, ' ')}/${jobs.length}] ${spec.id}`;
    try {
      const picked = await resolveBestPhoto(spec, usedTitles, usedSourceUrls);
      if (!picked) {
        throw new Error('No acceptable unique JPEG/PNG photographic candidate found');
      }
      // Reserve immediately to avoid concurrent collisions
      usedTitles.add(picked.key);
      if (picked.descUrl) usedSourceUrls.add(picked.descUrl);

      const saved = await downloadAndVerify(spec, DISCOVERIES_DIR, '/media/discoveries', picked);
      expandedMedia[spec.id] = saved.asset;

      totalBytes += saved.bytes;
      const kb = (saved.bytes / 1024).toFixed(1);
      console.log(
        `  OK ${tag} -> ${saved.asset.src} (${saved.asset.width}x${saved.asset.height}, ${kb} KB) | ${saved.commonsFile} [${saved.asset.license}] (${saved.via})`
      );
      if (saved.imgDesc) {
        console.log(`       desc: ${saved.imgDesc}`);
      }
    } catch (err) {
      console.error(`  FAIL ${tag}: ${err.message}`);
      failures.push({ id: spec.id, error: err.message });
    }
  });

  // Preserve exact canonical order of the 56 specs
  const orderedExpanded = {};
  for (const spec of EXPANDED_DISCOVERY_SPECS) {
    if (expandedMedia[spec.id]) orderedExpanded[spec.id] = expandedMedia[spec.id];
  }

  await fs.writeFile(OUTPUT_TS, generateExpandedCatalogTs(orderedExpanded), 'utf8');

  const count = Object.keys(orderedExpanded).length;
  console.log('\n================ EXPANDED MEDIA PIPELINE SUMMARY ================');
  console.log(`Expanded discoveries covered : ${count}/${EXPANDED_DISCOVERY_SPECS.length}`);
  console.log(`Downloaded in run            : ${(totalBytes / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`Failures                     : ${failures.length}`);
  if (failures.length) {
    for (const f of failures) {
      console.log(`  - ${f.id} -> ${f.error}`);
    }
  }
  console.log(`Catalog written to           : ${OUTPUT_TS}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
