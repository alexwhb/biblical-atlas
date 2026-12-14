#!/usr/bin/env bun
/**
 * Ecclesia Atlas — Verified Local Photography & Attribution Pipeline
 *
 * Resolves real, verified, freely-licensed photographs from Wikipedia & Wikimedia Commons
 * for all 54 archaeological discoveries and all 50 Biblical churches, downloads them locally
 * into public/media/{discoveries,churches}/, verifies file integrity (size + magic bytes),
 * extracts clean Wikimedia Commons attribution/license metadata, and generates
 * src/data/mediaCatalog.ts.
 *
 * Usage:
 *   bun scripts/fetch-media.mjs                  # Fetch all 104 entries
 *   bun scripts/fetch-media.mjs --only=id1,id2   # Refresh only specified IDs (preserving others)
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_MEDIA_DIR = path.join(ROOT_DIR, 'public', 'media');
const DISCOVERIES_DIR = path.join(PUBLIC_MEDIA_DIR, 'discoveries');
const CHURCHES_DIR = path.join(PUBLIC_MEDIA_DIR, 'churches');
const OUTPUT_TS = path.join(ROOT_DIR, 'src', 'data', 'mediaCatalog.ts');

const USER_AGENT =
  'EcclesiaAtlas/1.0 (https://github.com/local/ecclesia-atlas; educational)';
const TARGET_WIDTH = 960;
const MIN_FILE_BYTES = 8000;
const CONCURRENCY = 3;
const REQUEST_GAP_MS = 220;

const BAD_TITLE_RE =
  /(map|mapa|karte|carte|plan|plano|groundplan|floorplan|diagram|schema|locator|location|ordnance[_ ]survey|kiepert|menologion|flag|coat[_ ]of[_ ]arms|emblem|seal|logo|icon|symbol|banner|collage|montage|blank|stub|stamp|postage|book[_ ]cover|title[_ ]page|frontispiece|engraving|drawing|sketch|illustration|chart|graph|timeline|isometric|cross[_ ]section|elevation|blueprint|relief[_ ]map|topographic|wikimedia|wikipedia|commons[_ ]logo|disambig|question[_ ]book|ambox|padlock|edit-clear|folder|nuvola|crystal[_ ]clear|cscr-featured|speaker|audio|video|pdf)|\.(svg|tif|tiff|pdf|djvu|gif|ogv|webm|ogg|mp3|wav)$/i;

const GOOD_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);

/**
 * Curated specification for all 54 archaeological discoveries.
 * Each entry targets a specific, real photograph distinct from sibling church entries.
 */
const DISCOVERY_SPECS = [
  {
    id: 'dura-europos-house-church',
    preferCommonsFirst: true,
    commonsQueries: [
      '"Dura-Europos" baptistery fresco',
      '"Dura Europos" "Good Shepherd" fresco',
      '"Dura-Europos" "Healing of the paralytic"',
      '"Dura-Europos" house church',
    ],
    wikiTitles: ['Dura-Europos church'],
    rejectTitleRegex: /synagogue|mithraeum|isometric|plan|map|reconstruction/i,
    alt: 'Third-century baptistery wall frescoes from the Dura-Europos house church',
    caption:
      'Preserved mid-3rd-century wall frescoes from the baptistery of the Dura-Europos house church (domus ecclesia), now reconstructed at the Yale University Art Gallery.',
  },
  {
    id: 'megiddo-christian-prayer-hall',
    commonsFiles: ['File:Akeptous Inscription 2.jpg'],
    wikiTitles: ['Megiddo church'],
    commonsQueries: [
      'Akeptous Inscription Megiddo',
      'Megiddo church mosaic',
    ],
    alt: 'Third-century Christian mosaic floor from the Megiddo prayer hall bearing the Akeptous dedication',
    caption:
      'Third-century Greek mosaic inscription from the Christian prayer hall at Kefar ’Othnay (Legio/Megiddo), recording Akeptous’s offering of the table "to God Jesus Christ."',
  },
  {
    id: 'capernaum-st-peters-house',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Holy Land 2016 P0456 Capernaum ruins of Saint Peters House under Saint Peter Church.jpg',
    ],
    commonsQueries: [
      'Capernaum ruins of Saint Peters House',
      'Capernaum octagonal church ruins',
    ],
    wikiTitles: ['Capernaum'],
    rejectTitleRegex: /synagogue/i,
    alt: 'Excavated basalt ruins of the House of St. Peter and fifth-century octagonal church at Capernaum',
    caption:
      'Stratigraphic basalt ruins of the venerated first-century courtyard house and fifth-century Byzantine octagonal church beneath the modern memorial at Capernaum.',
  },
  {
    id: 'corinth-erastus-inscription',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Erastus stone at Theater of Corinth (cropped).jpg',
      'File:Erastus stone at Theater of Corinth.jpg',
    ],
    commonsQueries: [
      'Erastus stone at Theater of Corinth',
      'Erastus Inschrift Corinth',
    ],
    alt: 'Latin pavement inscription of Erastus the aedile in Ancient Corinth',
    caption:
      'First-century limestone paving block in Ancient Corinth inscribed ERASTVS PRO AEDILITATE S P STRAVIT, commemorating Erastus who paved the theatre plaza at his own expense.',
  },
  {
    id: 'delphi-gallio-inscription',
    wikiTitles: ['Gallio inscription', 'Lucius Junius Gallio Annaeanus'],
    commonsQueries: [
      'Gallio inscription Delphi',
      'Delphi Claudius Gallio inscription',
      'Inscripción de Galión',
    ],
    alt: 'Fragments of Emperor Claudius’s Gallio inscription in the Delphi Archaeological Museum',
    caption:
      'Fragmentary Greek letter of Emperor Claudius (AD 52) at Delphi naming Proconsul Lucius Junius Gallio, anchoring the chronology of Paul’s stay in Corinth.',
  },
  {
    id: 'corinth-bema-judgment-seat',
    preferCommonsFirst: true,
    commonsQueries: [
      'Bema Ancient Corinth',
      'Corinth bema forum',
      'Rostra Bema Corinth',
    ],
    wikiTitles: ['Ancient Corinth'],
    rejectTitleRegex: /temple[_ ]of[_ ]apollo|erastus|synagogue|acrocorinth/i,
    alt: 'The marble-revetted Bema (judgment seat) in the Roman Forum of Ancient Corinth',
    caption:
      'Monumental elevated Bema (rostra) at the heart of the Roman Forum in Corinth, the civic tribunal associated with Paul’s hearing before Gallio (Acts 18:12).',
  },
  {
    id: 'corinth-synagogue-of-the-hebrews',
    preferCommonsFirst: true,
    commonsQueries: [
      '"Synagogue of the Hebrews" Corinth',
      'Synagogue inscription Corinth museum',
      'Corinth synagogue lintel',
      'Corinth Jewish menorah capital',
    ],
    wikiTitles: ['Ancient Corinth'],
    rejectTitleRegex: /temple[_ ]of[_ ]apollo|erastus|bema/i,
    alt: 'Inscribed marble lintel reading “Synagogue of the Hebrews” from Ancient Corinth',
    caption:
      'Carved Greek marble door lintel ("[Syn]agogue of the Hebr[ews]") excavated near the Lechaion Road and displayed in the Archaeological Museum of Ancient Corinth.',
  },
  {
    id: 'ephesus-great-theatre-artemis',
    preferCommonsFirst: true,
    commonsQueries: [
      'Great Theatre of Ephesus',
      'Ephesus theatre amphitheater',
      'Theater Ephesus Turkey',
    ],
    wikiTitles: ['Theatre of Ephesus', 'Temple of Artemis'],
    rejectTitleRegex: /celsus|library|john|basilica|terrace/i,
    alt: 'The 24,000-seat Great Theatre of Ancient Ephesus',
    caption:
      'The Great Theatre of Ephesus overlooking the Harbor Street (Arcadiane), scene of the silversmiths’ uproar in defense of Artemis (Acts 19:23–41).',
  },
  {
    id: 'ephesus-basilica-st-john',
    wikiTitles: ['Basilica of St. John, Ephesus'],
    commonsQueries: [
      'Basilica of St. John Ephesus',
      'Basilica of Saint John Selcuk',
      'Ayasuluk Basilica St John',
    ],
    alt: 'Ruins of the Justinianic Basilica of St. John on Ayasuluk Hill in Selçuk',
    caption:
      'Columnar nave and tomb sanctuary of the sixth-century Basilica of St. John on Ayasuluk Hill, overlooking Ancient Ephesus and the Temple of Artemis.',
  },
  {
    id: 'thessalonica-politarch-inscription',
    wikiTitles: ['Politarch'],
    commonsQueries: [
      'Politarch inscription Thessaloniki British Museum',
      'Vardar Gate inscription Thessaloniki',
      'Thessaloniki politarch inscription',
    ],
    alt: 'Greek marble inscription naming the politarchs of Thessalonica from the Vardar Gate',
    caption:
      'Monumental Greek inscription salvaged from Thessalonica’s Vardar Gate (British Museum), attesting the exact civic office of "politarchs" recorded in Acts 17:6.',
  },
  {
    id: 'philippi-octagonal-church-forum',
    preferCommonsFirst: true,
    commonsQueries: [
      'Philippi Octagon church',
      'Philippi Roman Forum ruins',
      'Octagonal church Philippi Greece',
    ],
    wikiTitles: ['Philippi'],
    rejectTitleRegex: /theatre|theater|basilica[_ ]b/i,
    alt: 'Excavated Roman Forum and Octagonal Church precinct of Ancient Philippi',
    caption:
      'Ruins of the Roman colonial Forum and early Christian Octagonal Church complex bordering the Via Egnatia at Ancient Philippi.',
  },
  {
    id: 'athens-areopagus-mars-hill',
    wikiTitles: ['Areopagus'],
    commonsQueries: [
      'Areopagus Athens',
      'Areopagus hill Athens',
      'Mars Hill Athens',
    ],
    alt: 'The limestone rock outcrop of the Areopagus (Mars Hill) in Athens',
    caption:
      'The rocky summit of the Areopagus (Mars Hill) rising directly above the Ancient Agora of Athens, where Paul addressed Greek philosophers (Acts 17:22).',
  },
  {
    id: 'laodicea-basilica-aqueducts',
    preferCommonsFirst: true,
    commonsQueries: [
      'Laodicea church Turkey',
      'Laodicea water pipes',
      'Laodikeia church Denizli',
      'Laodicea aqueduct water tower',
    ],
    wikiTitles: ['Laodicea on the Lycus'],
    rejectTitleRegex: /temple[_ ]a|stadium/i,
    alt: 'Early Christian basilica and mineral-encrusted water system at Ancient Laodicea',
    caption:
      'Excavated fourth-century Church of Laodicea and archaeological remains of the Lycus Valley city noted for its calcified water pipelines (Rev 3:14–22).',
  },
  {
    id: 'colossae-unexcavated-tell',
    wikiTitles: ['Colossae'],
    commonsQueries: [
      'Colossae tell mound',
      'Colossae archaeological site',
      'Colossae Turkey ruins',
    ],
    alt: 'The unexcavated archaeological mound (tell) of Ancient Colossae in the Lycus Valley',
    caption:
      'Grass-covered acropolis tell of Ancient Colossae near Honaz in southwestern Turkey, largely unexcavated beneath the slopes of Mount Cadmus.',
  },
  {
    id: 'hierapolis-philip-martyrium',
    wikiTitles: ['Martyrium of Saint Philip'],
    commonsQueries: [
      'Martyrium of St Philip Hierapolis',
      'Martyrion of Saint Philip Hierapolis',
      'Hierapolis Philip martyrium',
    ],
    alt: 'Octagonal ruins of the Martyrium of Saint Philip overlooking Hierapolis',
    caption:
      'Fifth-century octagonal Martyrium of St. Philip crowning the hillside northeast of Hierapolis (Pamukkale), near the recently identified tomb shrine.',
  },
  {
    id: 'sardis-synagogue-church-m',
    wikiTitles: ['Sardis Synagogue'],
    commonsQueries: [
      'Sardis Synagogue Turkey',
      'Sardis synagogue mosaic',
      'Sardis synagogue marble',
    ],
    rejectTitleRegex: /artemis/i,
    alt: 'Monumental marble courtyard and mosaic floor of the Ancient Synagogue of Sardis',
    caption:
      'The grand Roman-era Synagogue integrated into the Bath-Gymnasium complex at Sardis, illustrating the civic prominence of Lydian Judaism and early church life.',
  },
  {
    id: 'pergamum-altar-of-zeus',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Berlin - Pergamonmuseum - Altar 02.jpg',
      'File:Pergamon altar left side, right viewpoint.jpg',
    ],
    wikiTitles: ['Pergamon Altar'],
    commonsQueries: [
      'Berlin Pergamonmuseum Altar',
      'Pergamon Altar Berlin',
    ],
    alt: 'Reconstructed west façade of the Great Altar of Zeus from Pergamum in the Pergamon Museum',
    caption:
      'Monumental reconstructed marble façade of the Hellenistic Great Altar of Zeus from Pergamum’s acropolis (Pergamon Museum, Berlin), backdrop to "Satan’s throne" (Rev 2:13).',
  },
  {
    id: 'smyrna-roman-agora',
    wikiTitles: ['Agora of Smyrna'],
    commonsQueries: [
      'Agora of Smyrna Izmir',
      'Smyrna Agora arches',
      'Izmir Agora colonnade',
    ],
    alt: 'Vaulted basilica arches and colonnade of the Roman Agora of Smyrna in İzmir',
    caption:
      'Restored colonnade and vaulted basement basilica of the Roman Agora of Smyrna, where extensive ancient Greek wall graffiti survive.',
  },
  {
    id: 'philadelphia-st-john-basilica',
    preferCommonsFirst: true,
    commonsQueries: [
      'Church of St. John Alasehir',
      'Basilica of St John Philadelphia Alasehir',
      'St John Church Alasehir',
      'Philadelphia Alasehir basilica pillars',
    ],
    wikiTitles: ['Alaşehir', 'Philadelphia (Asia Minor)'],
    alt: 'Massive masonry piers of the Byzantine Basilica of St. John in Alaşehir (Ancient Philadelphia)',
    caption:
      'Towering stone-and-brick piers of the sixth-century Basilica of St. John in Alaşehir, standing monument to the faithful church of Philadelphia (Rev 3:7–13).',
  },
  {
    id: 'thyatira-guild-inscriptions',
    preferCommonsFirst: true,
    commonsQueries: [
      'Thyatira Akhisar Tepe Mezarligi',
      'Thyatira inscription',
      'Thyatira ruins Akhisar',
      'Thyatira basilica Akhisar',
    ],
    wikiTitles: ['Thyatira'],
    alt: 'Excavated Roman colonnade and inscribed architectural blocks of Ancient Thyatira',
    caption:
      'Excavated Roman street colonnade, basilica ruins, and architectural spolia at Tepe Mezarlığı in Akhisar, site of Ancient Thyatira’s renowned trade guilds.',
  },
  {
    id: 'antioch-church-st-peter',
    wikiTitles: ['Church of Saint Peter'],
    commonsQueries: [
      'Church of Saint Peter Antakya',
      'St Peter Church Antioch',
      'Saint Pierre Kilisesi Antakya',
    ],
    alt: 'Stone façade of the rock-cut Cave Church of St. Peter on Mount Starius near Antakya',
    caption:
      'Crusader-era stone façade fronting the ancient rock-cut Cave Church of St. Peter outside Antakya (Antioch on the Orontes), venerated as an early Christian gathering place.',
  },
  {
    id: 'pisidian-antioch-st-paul-basilica',
    preferCommonsFirst: true,
    commonsQueries: [
      'St Paul Church Pisidian Antioch',
      'Basilica of St Paul Yalvac',
      'Pisidian Antioch church basilica',
      'Antioch in Pisidia church',
    ],
    wikiTitles: ['Antioch of Pisidia'],
    rejectTitleRegex: /aqueduct/i,
    alt: 'Excavated apse and nave foundations of the Basilica of St. Paul at Pisidian Antioch',
    caption:
      'Excavated remains of the fourth-century Basilica of St. Paul at Pisidian Antioch (Yalvaç), built over an earlier sanctuary honoring Paul’s synagogue sermon (Acts 13).',
  },
  {
    id: 'derbe-kerti-hoyuk-inscription',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Monnaie - Bronze, Derbe, Lycaonie, Lucius Vérus - btv1b8516565h (2 of 2).jpg',
      'File:Monnaie - Bronze, Derbe, Lycaonie, Lucilla - btv1b8516566x (2 of 2).jpg',
    ],
    commonsQueries: [
      'Monnaie Bronze Derbe Lycaonie',
      'Binbirkilise Madenşehir Karaman',
    ],
    allowPortrait: true,
    alt: 'Second-century Roman imperial bronze civic coinage inscribed for Claudioderbe (Derbe) in Lycaonia',
    caption:
      'Second-century AD bronze civic coin of Claudioderbe in Lycaonia (Bibliothèque nationale de France), carrying the Greek city title attested alongside the Antonine dedicatory inscription discovered at Kerti Höyük.',
  },
  {
    id: 'lystra-zoldera-tell',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Monnaie - Bronze, Lystra, Lycaonie, Auguste - btv1b8516625b (2 of 2).jpg',
      'File:Monnaie - Bronze, Lystra, Lycaonie, Titus - btv1b85166275 (2 of 2).jpg',
    ],
    commonsQueries: [
      'Monnaie Bronze Lystra Lycaonie',
    ],
    allowPortrait: true,
    alt: 'Augustan Roman colonial bronze coinage of Colonia Julia Felix Gemina Lustra (Ancient Lystra)',
    caption:
      'Augustan Roman colonial bronze issue of Lystra (Bibliothèque nationale de France) bearing the Latin title COL IVL FE GEM LVSTRA, matching the colonial altar inscription that identified Zoldera Tell.',
  },
  {
    id: 'cenchreae-harbor-basilica',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Remains of an early Christian Basilica at the ancient harbour at Kenchreai with a well-preserved paved central aisle, one of the two ports of the inland city-state of Corinth, Greece (14082182785).jpg',
      'File:Remains of an early Christian Basilica and Temple of Isis at the ancient harbour at Kenchreai, one of the two ports of the inland city-state of Corinth, Greece (14079053672).jpg',
    ],
    commonsQueries: [
      'early Christian Basilica Kenchreai',
      'Kenchreai submerged ruins',
    ],
    wikiTitles: ['Kenchreai'],
    alt: 'Excavated early Christian basilica nave and submerged Roman harbor mole at Cenchreae',
    caption:
      'Paved nave and coastal masonry of the early Christian basilica overlooking the submerged Roman harbor of Cenchreae (Kenchreai), home church of Phoebe (Rom 16:1).',
  },
  {
    id: 'paphos-sergius-paulus-villa',
    preferCommonsFirst: true,
    commonsQueries: [
      'St Paul Pillar Paphos',
      'Panagia Chrysopolitissa Paphos',
      'Chrysopolitissa basilica Paphos',
      'Paphos Sergius Paulus',
    ],
    wikiTitles: ['Agia Kyriaki Chrysopolitissa'],
    alt: 'Ruins of the Chrysopolitissa Basilica and St. Paul’s Pillar in Kato Paphos',
    caption:
      'Fourth-century Chrysopolitissa Basilica complex and traditional "Pillar of St. Paul" in Kato Paphos, administrative seat of Proconsul Sergius Paulus (Acts 13:7).',
  },
  {
    id: 'rome-vatican-necropolis-catacombs',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Rome - Catacombs of Domitilla - Interior (5183332068).jpg',
      'File:Rome - Catacombs of Domitilla - Interior (5182740545).jpg',
    ],
    commonsQueries: [
      'Rome Catacombs of Domitilla Interior',
      'Catacombs of Domitilla Rome',
    ],
    wikiTitles: ['Catacombs of Rome', 'Vatican Necropolis'],
    alt: 'Subterranean early Christian burial gallery inside the Catacombs of Domitilla in Rome',
    caption:
      'Underground burial gallery and loculi niches inside the Catacombs of Domitilla in Rome, illustrating early Christian funerary art and devotion in the imperial capital.',
  },
  {
    id: 'rylands-papyrus-p52',
    wikiTitles: ['Rylands Library Papyrus P52'],
    commonsQueries: [
      'P52 recto',
      'Rylands Library Papyrus P52',
      'Papyrus 52 John',
    ],
    allowPortrait: true,
    alt: 'Rylands Library Papyrus P52 preserving verses from John 18',
    caption:
      'Rylands Library Papyrus P52 (c. AD 125–150, Manchester), widely recognized as the earliest surviving New Testament manuscript fragment, containing John 18:31–33, 37–38.',
  },
  {
    id: 'codex-sinaiticus-st-catherine',
    preferCommonsFirst: true,
    commonsFiles: ['File:Codex Sinaiticus.jpg'],
    wikiTitles: ['Codex Sinaiticus'],
    commonsQueries: [
      'Codex Sinaiticus',
      'Codex Sinaiticus British Library',
    ],
    allowPortrait: true,
    alt: 'Fourth-century Greek parchment columns of Codex Sinaiticus',
    caption:
      'Fourth-century Greek uncial parchment folios of Codex Sinaiticus (preserved at St. Catherine’s Monastery, Sinai), the oldest complete manuscript of the New Testament.',
  },
  {
    id: 'chester-beatty-pauline-papyri-p46',
    wikiTitles: ['Papyrus 46'],
    commonsQueries: [
      'Papyrus 46',
      'P46 Chester Beatty',
      'Chester Beatty II Pauline',
    ],
    allowPortrait: true,
    alt: 'Early third-century Greek papyrus leaf from Chester Beatty Papyrus P46',
    caption:
      'Leaf of Chester Beatty Papyrus II (P46, c. AD 200), the earliest substantial codex collecting the Pauline Epistles and Hebrews.',
  },
  {
    id: 'caesarea-pilate-stone',
    wikiTitles: ['Pilate stone'],
    commonsQueries: [
      'Pontius Pilate Inscription',
      'Pilate Stone Caesarea',
    ],
    alt: 'Limestone block inscribed with the name and title of Pontius Pilate from Caesarea Maritima',
    caption:
      'First-century Latin dedicatory limestone block unearthed in the Roman theatre at Caesarea Maritima, bearing the name of Pontius Pilate, Prefect of Judea.',
  },
  {
    id: 'jerusalem-caiaphas-ossuary',
    wikiTitles: ['Caiaphas ossuary'],
    commonsQueries: [
      'Caiaphas ossuary Israel Museum',
      'Ossuary of Caiaphas',
    ],
    alt: 'Ornate limestone ossuary inscribed “Joseph, son of Caiaphas” in the Israel Museum',
    caption:
      'Elaborately carved first-century Jerusalem limestone ossuary inscribed in Aramaic "Yehosef bar Qafa," linked to the High Priest Caiaphas of the Gospels.',
  },
  {
    id: 'jerusalem-pool-of-siloam',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Pool of Siloam (3734427511).jpg',
      'File:PikiWiki Israel 71717 the siloam pool.jpg',
    ],
    commonsQueries: [
      'Pool of Siloam Jerusalem steps',
      'PikiWiki Israel siloam pool',
    ],
    alt: 'Excavated stone steps of the Second Temple Pool of Siloam in Jerusalem',
    caption:
      'Broad stepped stone basin of the Second Temple Pool of Siloam excavated in 2004 at the southern tip of the City of David, setting of the healing of the man born blind (John 9).',
  },
  {
    id: 'jerusalem-pool-of-bethesda',
    preferCommonsFirst: true,
    commonsFiles: ['File:Bethesda Pool ruins 2265 (516907989).jpg'],
    wikiTitles: ['Pool of Bethesda'],
    commonsQueries: [
      'Bethesda Pool ruins Jerusalem',
      'Pool of Bethesda Jerusalem',
    ],
    alt: 'Excavated twin reservoirs of the Pool of Bethesda beside St. Anne’s Church in Jerusalem',
    caption:
      'Deep rock-cut basins and vaulted arches of the Twin Pools of Bethesda north of the Temple Mount, matching John 5:2’s description of five porticoes.',
  },
  {
    id: 'jerusalem-temple-warning-inscription',
    wikiTitles: ['Temple Warning inscription'],
    commonsQueries: [
      'Temple Warning inscription Istanbul',
      'Jerusalem Temple warning inscription Greek',
      'Soreg inscription Temple Mount',
    ],
    alt: 'Greek limestone warning balustrade inscription from Herod’s Temple in Jerusalem',
    caption:
      'Herodian Temple Soreg balustrade inscription (Istanbul Archaeology Museums) warning Gentiles in Greek not to enter the inner sanctuary under penalty of death (cf. Acts 21:28; Eph 2:14).',
  },
  {
    id: 'jerusalem-holy-sepulchre-quarry',
    wikiTitles: ['Church of the Holy Sepulchre'],
    commonsQueries: [
      'Church of the Holy Sepulchre Jerusalem',
      'Holy Sepulchre Aedicule Jerusalem',
    ],
    alt: 'Church of the Holy Sepulchre enclosing the first-century quarry and rock-cut tombs in Jerusalem',
    caption:
      'The Church of the Holy Sepulchre in Jerusalem’s Christian Quarter, built over a first-century limestone quarry and rock-cut burial complex outside the Herodian city wall.',
  },
  {
    id: 'magdala-first-century-synagogue',
    wikiTitles: ['Magdala stone', 'Magdala'],
    commonsQueries: [
      'Magdala Stone',
      'Magdala synagogue Israel',
      'Ancient synagogue Magdala',
    ],
    alt: 'Carved limestone Magdala Stone with seven-branched menorah from the first-century synagogue',
    caption:
      'The carved limestone Magdala Stone discovered inside a first-century Galilean synagogue at Magdala, depicting the earliest known stone menorah relief.',
  },
  {
    id: 'sea-of-galilee-ancient-boat',
    wikiTitles: ['Sea of Galilee Boat'],
    commonsQueries: [
      'Sea of Galilee Boat',
      'Ancient Galilee Boat Ginosar',
      'Jesus Boat Ginosar',
    ],
    alt: 'Preserved hull of the first-century Sea of Galilee fishing boat at Ginosar',
    caption:
      'First-century cedar-and-oak fishing hull excavated from the mud of the Sea of Galilee in 1986, now conserved at the Yigal Allon Centre in Kibbutz Ginosar.',
  },
  {
    id: 'qumran-dead-sea-scrolls',
    preferCommonsFirst: true,
    commonsQueries: [
      'Qumran Cave 4',
      'Great Isaiah Scroll',
      'Dead Sea Scrolls Qumran caves',
    ],
    wikiTitles: ['Dead Sea Scrolls', 'Qumran Caves'],
    alt: 'Qumran marl cliffs and Cave 4 where Dead Sea Scrolls manuscripts were discovered',
    caption:
      'Limestone and marl cliffs of Qumran Cave 4 overlooking the Dead Sea, source of thousands of Second Temple biblical and sectarian manuscript fragments.',
  },
  {
    id: 'nazareth-inscription-courtyard-house',
    wikiTitles: ['Nazareth Inscription'],
    commonsQueries: [
      'Nazareth Inscription marble',
      'Nazareth Inscription Greek',
      'Nazareth Village archaeological',
    ],
    allowPortrait: true,
    alt: 'Greek imperial decree against tomb violation known as the Nazareth Inscription',
    caption:
      'First-century Greek marble edict ("Ordinance of Caesar") imposing capital punishment for disturbing sealed graves, housed in the Bibliothèque nationale de France.',
  },
  {
    id: 'bethlehem-nativity-mosaics',
    wikiTitles: ['Church of the Nativity'],
    commonsQueries: [
      'Church of the Nativity floor mosaic',
      'Church of the Nativity Bethlehem interior',
      'Grotto of the Nativity Bethlehem',
    ],
    alt: 'Interior and Constantinian basilica mosaics of the Church of the Nativity in Bethlehem',
    caption:
      'Fourth-century Constantinian basilica interior and preserved geometric mosaic floors of the Church of the Nativity in Bethlehem, UNESCO World Heritage Site.',
  },
  {
    id: 'sychar-jacobs-well-gerizim',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Archaeological site Mount Gerizim IMG 2225.JPG',
      'File:Archaeological site Mount Gerizim IMG 2160.JPG',
    ],
    wikiTitles: ['Mount Gerizim', "Jacob's Well"],
    commonsQueries: [
      'Archaeological site Mount Gerizim',
      "Jacob's Well Nablus",
    ],
    alt: 'Archaeological ruins of the Samaritan temple precinct atop Mount Gerizim above Sychar',
    caption:
      'Excavated Hellenistic-era Samaritan sanctuary and Byzantine octagonal church atop Mount Gerizim overlooking Jacob’s Well and ancient Shechem (John 4:20).',
  },
  {
    id: 'caesarea-herodian-harbor-theatre',
    preferCommonsFirst: true,
    commonsQueries: [
      'Caesarea Maritima Roman theatre',
      'Caesarea Maritima aerial harbor',
      'Caesarea Maritima promontory palace',
    ],
    wikiTitles: ['Caesarea Maritima'],
    rejectTitleRegex: /aqueduct|pilate/i,
    alt: 'Herodian coastal Roman theatre and Mediterranean shoreline at Caesarea Maritima',
    caption:
      'Restored Herodian Roman theatre and coastal ruins of Herod’s Sebastos harbor and promontory palace at Caesarea Maritima, seat of Roman governance in Judea.',
  },
  {
    id: 'tel-dan-house-of-david-stele',
    wikiTitles: ['Tel Dan stele'],
    commonsQueries: [
      'Tel Dan Stele Israel Museum',
      'Tel Dan inscription House of David',
    ],
    allowPortrait: true,
    alt: 'Ninth-century BC Aramaic basalt fragments of the Tel Dan Stele',
    caption:
      'Ninth-century BC Aramaic basalt victory stele from Tel Dan (Israel Museum), preserving the earliest extra-biblical reference to the "House of David" (bytdwd).',
  },
  {
    id: 'hezekiahs-tunnel-siloam-inscription',
    wikiTitles: ['Siloam inscription', 'Siloam tunnel'],
    commonsQueries: [
      'Siloam inscription Istanbul',
      'Hezekiah tunnel Jerusalem',
    ],
    alt: 'Paleo-Hebrew Siloam Tunnel Inscription recording the meeting of Hezekiah’s tunnelers',
    caption:
      'Late eighth-century BC Paleo-Hebrew inscription carved inside Hezekiah’s rock-cut water tunnel in Jerusalem (Istanbul Archaeology Museums; cf. 2 Kgs 20:20).',
  },
  {
    id: 'ketef-hinnom-silver-scrolls',
    wikiTitles: ['Ketef Hinnom scrolls'],
    commonsQueries: [
      'Ketef Hinnom silver scroll',
      'Ketef Hinnom amulet Israel Museum',
    ],
    allowPortrait: true,
    alt: 'Unrolled seventh-century BC silver amulet scroll from Ketef Hinnom in the Israel Museum',
    caption:
      'Unrolled miniature silver amulet plaque from Ketef Hinnom (c. 600 BC, Israel Museum), preserving the earliest known text of the Aaronic Priestly Blessing (Num 6:24–26).',
  },
  {
    id: 'mesha-stele-moabite-stone',
    wikiTitles: ['Mesha Stele'],
    commonsQueries: [
      'Mesha Stele Louvre',
      'Moabite Stone Louvre',
    ],
    allowPortrait: true,
    alt: 'Black basalt Mesha Stele (Moabite Stone) displayed in the Louvre Museum',
    caption:
      'Ninth-century BC black basalt victory stele of King Mesha of Moab (Louvre), referencing King Omri of Israel and the divine name YHWH (cf. 2 Kgs 3).',
  },
  {
    id: 'cyrus-cylinder-babylon',
    wikiTitles: ['Cyrus Cylinder'],
    commonsQueries: [
      'Cyrus Cylinder British Museum',
    ],
    alt: 'Baked-clay Akkadian cuneiform Cyrus Cylinder in the British Museum',
    caption:
      'Sixth-century BC cuneiform clay foundation cylinder of Cyrus the Great from Babylon (British Museum), illuminating Persian temple-restoration policy (Ezra 1:1–4).',
  },
  {
    id: 'lachish-reliefs-and-letters',
    wikiTitles: ['Lachish reliefs', 'Lachish letters'],
    commonsQueries: [
      'Lachish reliefs British Museum',
      'Siege of Lachish relief British Museum',
    ],
    alt: 'Assyrian gypsum wall relief depicting Sennacherib’s 701 BC siege of Lachish',
    caption:
      'Assyrian carved stone relief from Sennacherib’s palace at Nineveh (British Museum) vividly depicting the 701 BC siege and surrender of Judean Lachish (2 Kgs 18–19).',
  },
  {
    id: 'jericho-tell-es-sultan',
    wikiTitles: ['Tell es-Sultan', 'Tower of Jericho'],
    commonsQueries: [
      'Tell es-Sultan Jericho',
      'Tower of Jericho Tell es-Sultan',
      'Ancient Jericho excavation ruins',
    ],
    alt: 'Excavated archaeological trenches and ancient stone tower of Tell es-Sultan (Jericho)',
    caption:
      'Stratigraphic excavations and ancient defensive stonework at Tell es-Sultan (Ancient Jericho), UNESCO World Heritage Site in the Jordan Valley.',
  },
  {
    id: 'megiddo-hazor-solomonic-gates',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Chambered Gate of Megiddo (20726303061).jpg',
      'File:Ancient Megiddo gate 0662 (520285184).jpg',
    ],
    wikiTitles: ['Tel Megiddo', 'Tel Hazor'],
    commonsQueries: [
      'Chambered Gate of Megiddo',
      'Tel Megiddo gate',
    ],
    rejectTitleRegex: /mosaic|church|prison/i,
    alt: 'Excavated Iron Age six-chambered city gate complex at Tel Megiddo',
    caption:
      'Monumental Iron Age six-chambered stone gateway excavated at Tel Megiddo overlooking the Jezreel Valley (cf. 1 Kgs 9:15).',
  },
  {
    id: 'ur-great-ziggurat',
    wikiTitles: ['Ziggurat of Ur'],
    commonsQueries: [
      'Great Ziggurat of Ur Iraq',
      'Ziggurat of Ur Nasiriyah',
    ],
    alt: 'Restored mudbrick terraces and grand staircases of the Great Ziggurat of Ur',
    caption:
      'Monumental Neo-Sumerian stepped Ziggurat of Ur (Tell el-Muqayyar, southern Iraq), towering over the ancient Mesopotamian city associated with Abraham’s origins (Gen 11:31).',
  },
  {
    id: 'nineveh-sennacherib-palace',
    preferCommonsFirst: true,
    commonsQueries: [
      'Sennacherib palace relief Nineveh British Museum',
      'Ashurbanipal palace relief Nineveh',
      'Nineveh walls gate Mosul',
      'Lamassu Nineveh British Museum',
    ],
    wikiTitles: ['Nineveh', 'Library of Ashurbanipal'],
    rejectTitleRegex: /lachish/i,
    alt: 'Assyrian palace wall reliefs and monumental architecture from Ancient Nineveh',
    caption:
      'Carved alabaster palace sculpture from Ancient Nineveh (Kuyunjik, Iraq), imperial Assyrian capital addressed by the prophets Jonah and Nahum.',
  },
  {
    id: 'babylon-ishtar-gate',
    wikiTitles: ['Ishtar Gate'],
    commonsQueries: [
      'Ishtar Gate Pergamon Museum',
      'Ishtar Gate Babylon Berlin',
    ],
    alt: 'Glazed blue-brick reconstruction of Babylon’s Ishtar Gate in the Pergamon Museum',
    caption:
      'Monumental cobalt-glazed brick reconstruction of Nebuchadnezzar II’s Ishtar Gate from Babylon (Pergamon Museum, Berlin), built during the era of the Judean exile.',
  },
];

/**
 * Curated specification for all 50 Biblical churches.
 * Carefully differentiated from archaeological discovery images at shared cities.
 */
const CHURCH_SPECS = [
  {
    id: 'ephesus',
    preferCommonsFirst: true,
    commonsQueries: [
      'Library of Celsus Ephesus',
      'Ephesus Curetes Street Celsus',
    ],
    wikiTitles: ['Library of Celsus', 'Ephesus'],
    rejectTitleRegex: /theatre|theater|john|basilica/i,
    alt: 'The marble façade of the Library of Celsus along Curetes Street in Ancient Ephesus',
    caption:
      'Restored marble façade of the Library of Celsus at Ancient Ephesus, premier metropolis of Roman Asia and first of the Seven Churches of Revelation.',
  },
  {
    id: 'smyrna',
    preferCommonsFirst: true,
    commonsQueries: [
      'Kadifekale Izmir Smyrna',
      'Old Smyrna Bayrakli ruins',
      'Izmir Konak skyline bay',
    ],
    wikiTitles: ['Kadifekale', 'Smyrna'],
    rejectTitleRegex: /agora/i,
    alt: 'Historic acropolis of Mount Pagos (Kadifekale) overlooking Smyrna and the Gulf of İzmir',
    caption:
      'Fortified hilltop acropolis of Mount Pagos (Kadifekale) crowning ancient Smyrna (modern İzmir), whose skyline was famed in antiquity as the "Crown of Smyrna."',
  },
  {
    id: 'pergamum',
    preferCommonsFirst: true,
    commonsQueries: [
      'Pergamon acropolis theatre Bergama',
      'Pergamon Trajaneum columns',
      'Red Basilica Pergamon Bergama',
    ],
    wikiTitles: ['Pergamon', 'Red Basilica'],
    rejectTitleRegex: /altar|berlin|pergamonmuseum/i,
    alt: 'Steep hilltop theatre and Trajaneum ruins crowning the Acropolis of Pergamum',
    caption:
      'Towering 1,000-foot acropolis and steep Hellenistic theatre of Ancient Pergamum (Bergama), provincial capital of Roman Asia addressed in Revelation 2:12–17.',
  },
  {
    id: 'thyatira',
    preferCommonsFirst: true,
    commonsQueries: [
      'Thyatira Akhisar columns',
      'Thyatira basilica arch Akhisar',
      'Thyatira ancient city Akhisar',
      'Akhisar Thyatira ruins',
    ],
    wikiTitles: ['Thyatira'],
    alt: 'Ruins of the ancient basilica and colonnaded sanctuary at Thyatira in Akhisar',
    caption:
      'Standing masonry arch and marble remains of Ancient Thyatira in modern Akhisar, hometown of Lydia the purple-dye merchant and fourth church of Revelation.',
  },
  {
    id: 'sardis',
    preferCommonsFirst: true,
    commonsQueries: [
      'Temple of Artemis Sardis',
      'Sardis Temple of Artemis columns',
    ],
    wikiTitles: ['Temple of Artemis, Sardis', 'Sardis'],
    rejectTitleRegex: /synagogue|gymnasium/i,
    alt: 'Monumental Ionic marble columns of the Temple of Artemis at Ancient Sardis',
    caption:
      'Soaring Ionic columns of the Temple of Artemis beneath the steep acropolis of Sardis (Sart), former Lydian capital addressed in Revelation 3:1–6.',
  },
  {
    id: 'philadelphia',
    preferCommonsFirst: true,
    commonsQueries: [
      'Philadelphia Alasehir ruins',
      'Alasehir ancient walls',
      'Alasehir Manisa Turkey',
      'Philadelphia Asia Minor',
    ],
    wikiTitles: ['Alaşehir'],
    alt: 'Ancient stone remains and historic valley setting of Philadelphia (Alaşehir)',
    caption:
      'Historic archaeological site of Ancient Philadelphia in modern Alaşehir, situated along the Imperial Post Road entering Phrygia (Rev 3:7–13).',
  },
  {
    id: 'laodicea',
    preferCommonsFirst: true,
    commonsQueries: [
      'Laodicea Syria Street columns',
      'Laodicea Temple A Denizli',
      'Laodicea on the Lycus ruins',
    ],
    wikiTitles: ['Laodicea on the Lycus'],
    rejectTitleRegex: /church|basilica|pipe|aqueduct/i,
    alt: 'Colonnaded Syria Street and marble ruins of Ancient Laodicea on the Lycus',
    caption:
      'Restored marble colonnade along Syria Street at Ancient Laodicea on the Lycus, affluent banking and textile center addressed in Colossians 4 and Revelation 3.',
  },
  {
    id: 'jerusalem',
    preferCommonsFirst: true,
    commonsQueries: [
      'Jerusalem Old City panorama Mount of Olives',
      'Jerusalem Temple Mount Western Wall',
      'Old City of Jerusalem view',
    ],
    wikiTitles: ['Old City of Jerusalem', 'Jerusalem'],
    rejectTitleRegex: /sepulchre|siloam|bethesda|caiaphas|warning/i,
    alt: 'Panoramic view of the Old City of Jerusalem from the Mount of Olives',
    caption:
      'Historic walled Old City of Jerusalem viewed across the Kidron Valley, birthplace of the apostolic mother church at Pentecost (Acts 2).',
  },
  {
    id: 'caesarea-maritima',
    preferCommonsFirst: true,
    commonsQueries: [
      'Caesarea Maritima Roman aqueduct',
      'Caesarea aqueduct beach Israel',
    ],
    wikiTitles: ['Caesarea Maritima'],
    rejectTitleRegex: /theatre|theater|pilate/i,
    alt: 'Arches of the Roman coastal aqueduct along the Mediterranean shore at Caesarea Maritima',
    caption:
      'Herodian and Roman arched aqueduct along the Mediterranean coast of Caesarea Maritima, where Peter preached to Cornelius’s household (Acts 10).',
  },
  {
    id: 'samaria-sebaste',
    wikiTitles: ['Sebastia, Nablus', 'Samaria (ancient city)'],
    commonsQueries: [
      'Sebastia Roman columns',
      'Samaria Sebaste ruins',
      'Sebaste basilica columns',
    ],
    rejectTitleRegex: /gerizim|jacob/i,
    alt: 'Roman colonnaded street and forum basilica ruins of Ancient Samaria (Sebaste)',
    caption:
      'Standing Roman columns of Herod’s rebuilt city of Sebaste (ancient Samaria), where Philip the Evangelist first proclaimed Christ beyond Judea (Acts 8).',
  },
  {
    id: 'lydda',
    wikiTitles: ['Church of Saint George, Lod', 'Lod Mosaic Archaeological Center'],
    commonsQueries: [
      'Church of Saint George Lod',
      'Lod Mosaic Israel',
      'St George Church Lydda Lod',
    ],
    alt: 'Historic Church of Saint George in Lod (Ancient Lydda)',
    caption:
      'Historic Church of Saint George in modern Lod (biblical Lydda), crossroads Judean town where Peter healed Aeneas and strengthened the local saints (Acts 9:32–35).',
  },
  {
    id: 'joppa',
    wikiTitles: ['Jaffa'],
    commonsQueries: [
      'Old Jaffa harbor Tel Aviv',
      'Jaffa port historic Israel',
    ],
    alt: 'Historic Mediterranean port and stone hillside of Old Jaffa (Biblical Joppa)',
    caption:
      'Ancient Mediterranean harbor and stone promontory of Jaffa (biblical Joppa), where Peter raised Dorcas and received his rooftop vision at Simon the tanner’s house (Acts 9–10).',
  },
  {
    id: 'capernaum',
    preferCommonsFirst: true,
    commonsQueries: [
      'Capernaum white synagogue',
      'Capernaum synagogue ruins Galilee',
      'Synagogue of Capernaum',
    ],
    wikiTitles: ['Capernaum'],
    rejectTitleRegex: /peter|octagonal|boat/i,
    alt: 'White limestone synagogue ruins of Ancient Capernaum beside the Sea of Galilee',
    caption:
      'Monumental limestone synagogue erected over first-century basalt foundations at Capernaum, headquarters of Jesus’s Galilean ministry.',
  },
  {
    id: 'azotus',
    wikiTitles: ['Ashdod-Yam', 'Tel Ashdod'],
    commonsQueries: [
      'Ashdod-Yam fortress',
      'Tel Ashdod archaeological',
      'Ashdod-Yam ruins Israel',
    ],
    alt: 'Coastal ruins of Ashdod-Yam near biblical Azotus on the Mediterranean shore',
    caption:
      'Historic Mediterranean coastal fortifications of Ashdod-Yam near ancient Azotus, where Philip appeared after baptizing the Ethiopian official (Acts 8:40).',
  },
  {
    id: 'antioch-syria',
    preferCommonsFirst: true,
    commonsQueries: [
      'Hatay Archaeology Museum Antioch mosaic',
      'Titus Tunnel Seleucia Pieria',
      'Antakya Orontes river city',
      'Antioch ancient mosaic',
    ],
    wikiTitles: ['Antioch', 'Antakya'],
    rejectTitleRegex: /peter|pierre|cave/i,
    alt: 'Roman-era mosaic artistry and ancient heritage of Antioch on the Orontes',
    caption:
      'Exquisite Roman mosaic heritage of ancient Antioch on the Orontes (Hatay/Antakya), launching point of Paul’s missionary journeys where disciples were first called Christians (Acts 11:26).',
  },
  {
    id: 'damascus',
    preferCommonsFirst: true,
    commonsQueries: [
      'Chapel of Saint Ananias Damascus',
      'Damascus Straight Street Bab Sharqi',
      'Bab Sharqi Damascus',
      'Old City of Damascus street',
    ],
    wikiTitles: ['Damascus Straight Street', 'Chapel of Saint Ananias', 'Damascus'],
    alt: 'Historic Street Called Straight and ancient quarter of Old Damascus',
    caption:
      'Historic eastern thoroughfare and ancient Christian quarter along the Street Called Straight in Damascus, where Ananias baptized Saul of Tarsus (Acts 9).',
  },
  {
    id: 'tyre',
    preferCommonsFirst: true,
    commonsQueries: [
      'Tyre Roman arch Al-Bass Lebanon',
      'Tyre archaeological site colonnade Lebanon',
      'Al-Bass Tyre ruins',
    ],
    wikiTitles: ['Tyre, Lebanon'],
    alt: 'Monumental Roman triumphal arch and colonnaded road at Al-Bass in Ancient Tyre',
    caption:
      'Roman triumphal arch and necropolis avenue at Al-Bass in Tyre (Lebanon), UNESCO site where Paul prayed on the beach with local disciples (Acts 21:3–6).',
  },
  {
    id: 'sidon',
    wikiTitles: ['Sidon Sea Castle', 'Sidon'],
    commonsQueries: [
      'Sidon Sea Castle Lebanon',
      'Sidon harbor ancient Lebanon',
    ],
    alt: 'Historic Sea Castle guarding the ancient Phoenician harbor of Sidon',
    caption:
      'Ancient maritime harbor and Sea Castle of Sidon (Saida, Lebanon), where Centurion Julius permitted Paul to go ashore to be cared for by local believers (Acts 27:3).',
  },
  {
    id: 'ptolemais',
    wikiTitles: ['Acre, Israel'],
    commonsQueries: [
      'Old City of Acre harbor Israel',
      'Akko sea walls Mediterranean',
    ],
    alt: 'Historic walled peninsula and Mediterranean harbor of Acre (Ancient Ptolemais)',
    caption:
      'Fortified Mediterranean harbor of Acre (biblical Ptolemais), where Paul disembarked for a day to greet the resident Christian community on his journey to Jerusalem (Acts 21:7).',
  },
  {
    id: 'salamis',
    wikiTitles: ['Salamis, Cyprus'],
    commonsQueries: [
      'Salamis Cyprus gymnasium columns',
      'Salamis ruins Cyprus',
    ],
    alt: 'Marble colonnade of the Roman Gymnasium at Ancient Salamis in Cyprus',
    caption:
      'Restored marble columns of the Roman Gymnasium at Ancient Salamis on Cyprus’s east coast, where Barnabas and Paul proclaimed the word in the Jewish synagogues (Acts 13:5).',
  },
  {
    id: 'paphos',
    preferCommonsFirst: true,
    commonsQueries: [
      'Paphos Archaeological Park Odeon',
      'Paphos Archaeological Park columns',
      'House of Dionysus Paphos mosaic',
      'Nea Paphos ruins Cyprus',
    ],
    wikiTitles: ['Paphos Archaeological Park', 'Paphos'],
    rejectTitleRegex: /chrysopolitissa|paul|pillar|kyriaki/i,
    alt: 'Roman Odeon and archaeological ruins of Nea Paphos in western Cyprus',
    caption:
      'Excavated Roman Odeon and civic ruins of Nea Paphos, Roman provincial capital of Cyprus visited by Barnabas and Paul on the first missionary journey (Acts 13:6–12).',
  },
  {
    id: 'tarsus',
    preferCommonsFirst: true,
    commonsQueries: [
      'Cleopatra Gate Tarsus',
      'Roman Road Tarsus Turkey',
      'St Paul Well Tarsus',
    ],
    wikiTitles: ["Cleopatra's Gate (Tarsus)", 'Tarsus, Mersin'],
    alt: 'Ancient stone archway of Cleopatra’s Gate in Tarsus, Cilicia',
    caption:
      'Historic stone gateway in Tarsus of Cilicia—described by Paul as "no obscure city" (Acts 21:39)—his birthplace and base of early ministry across Syria and Cilicia.',
  },
  {
    id: 'pisidian-antioch',
    preferCommonsFirst: true,
    commonsQueries: [
      'Antioch of Pisidia aqueduct Yalvac',
      'Pisidian Antioch ruins temple Yalvac',
      'Antioch in Pisidia ruins',
    ],
    wikiTitles: ['Antioch of Pisidia'],
    rejectTitleRegex: /paul|basilica|church/i,
    alt: 'Monumental Roman ruins and aqueduct of Pisidian Antioch near Yalvaç',
    caption:
      'Roman imperial ruins and aqueduct of Pisidian Antioch in highland Anatolia, where Paul delivered his programmatic synagogue address in Acts 13:16–41.',
  },
  {
    id: 'iconium',
    preferCommonsFirst: true,
    commonsQueries: [
      'Konya Alaeddin Hill historic',
      'Konya Ince Minareli',
      'Konya city view Turkey',
    ],
    wikiTitles: ['Konya'],
    alt: 'Historic skyline and ancient mound of Alaeddin Hill in Konya (Ancient Iconium)',
    caption:
      'Historic center of Konya (ancient Iconium) built around the ancient settlement mound of Alaeddin Hill, where Paul and Barnabas spoke boldly despite opposition (Acts 14:1–6).',
  },
  {
    id: 'lystra',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Kilistra Antik Kenti.jpg',
      'File:Kilistra lystra24.JPG',
    ],
    commonsQueries: [
      'Kilistra Antik Kenti',
      'Kilistra lystra',
    ],
    alt: 'Ancient rock-cut settlement and highland Lycaonian landscape of Kilistra near Lystra',
    caption:
      'Ancient Lycaonian settlement of Kilistra directly adjoining Roman colonial Lystra near Konya, hometown of Timothy and scene of Paul’s ministry and stoning (Acts 14:8–20).',
  },
  {
    id: 'derbe',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Madenşehir 09 1991 Basilika 7B mit Göztepe.jpg',
      'File:Değle 08 1999 Kirchenruine 31A.jpg',
    ],
    commonsQueries: [
      'Madenşehir Basilika Binbirkilise',
      'Binbirkilise Karaman',
    ],
    alt: 'Early Christian basilica ruins of Binbirkilise in the Karaman plain near Ancient Derbe',
    caption:
      'Early Christian stone basilica ruins of Binbirkilise on Karadağ overlooking the Karaman plain near Ancient Derbe, easternmost church planted on Paul’s first journey (Acts 14:20).',
  },
  {
    id: 'perga',
    wikiTitles: ['Perga'],
    commonsQueries: [
      'Perge Hellenistic Gate Antalya',
      'Perge colonnaded street ruins',
    ],
    alt: 'Twin Hellenistic gate towers and colonnaded avenue of Ancient Perga in Pamphylia',
    caption:
      'Monumental Hellenistic gate towers and marble avenue of Ancient Perga (Perge) in Pamphylia, where Paul and Barnabas arrived from Cyprus (Acts 13:13; 14:25).',
  },
  {
    id: 'attalia',
    preferCommonsFirst: true,
    commonsQueries: [
      'Hadrian Gate Antalya',
      'Antalya Kaleici old harbor',
    ],
    wikiTitles: ["Hadrian's Gate", 'Antalya'],
    alt: 'Marble Roman triple arch of Hadrian’s Gate and historic harbor of Antalya (Ancient Attalia)',
    caption:
      'Roman marble triple-arch gateway in Antalya (ancient Attalia), Pamphylian seaport from which Paul and Barnabas sailed back to Syrian Antioch (Acts 14:25–26).',
  },
  {
    id: 'colossae',
    preferCommonsFirst: true,
    commonsQueries: [
      'Mount Honaz Denizli',
      'Honaz Colossae valley Turkey',
      'Denizli Lycus valley',
    ],
    wikiTitles: ['Mount Honaz', 'Honaz'],
    rejectTitleRegex: /tell|mound/i,
    alt: 'Mount Cadmus (Honaz Dağı) towering above the Lycus Valley of Ancient Colossae',
    caption:
      'Snow-dusted slopes of Mount Cadmus (Honaz Dağı) feeding the cold mountain streams of the Lycus Valley around Ancient Colossae, addressed in Colossians and Philemon.',
  },
  {
    id: 'hierapolis',
    preferCommonsFirst: true,
    commonsQueries: [
      'Hierapolis Roman theatre Pamukkale',
      'Hierapolis Pamukkale travertine ruins',
      'Hierapolis Frontinus Street',
    ],
    wikiTitles: ['Hierapolis'],
    rejectTitleRegex: /martyrium|martyrion|philip/i,
    alt: 'Monumental Roman Theatre and ancient ruins of Hierapolis above Pamukkale’s white travertines',
    caption:
      'Grand Roman Theatre of Hierapolis perched above Pamukkale’s thermal springs, part of the tri-city Lycus Valley Christian network nurtured by Epaphras (Col 4:13).',
  },
  {
    id: 'troas',
    wikiTitles: ['Alexandria Troas'],
    commonsQueries: [
      'Alexandria Troas ruins Turkey',
      'Alexandria Troas Herodes Atticus baths',
    ],
    alt: 'Vaulted Roman masonry ruins of Ancient Alexandria Troas in northwestern Anatolia',
    caption:
      'Ruins of the Roman Baths of Herodes Atticus at Alexandria Troas, Aegean harbor where Paul received the Macedonian vision (Acts 16:8–10) and later revived Eutychus (Acts 20:7–12).',
  },
  {
    id: 'miletus',
    wikiTitles: ['Miletus'],
    commonsQueries: [
      'Miletus Great Theatre Turkey',
      'Miletus theatre ruins',
    ],
    alt: 'The monumental Greco-Roman Theatre of Ancient Miletus in Ionia',
    caption:
      'The 15,000-seat Greco-Roman Theatre of Miletus overlooking the ancient Maeander estuary, port where Paul delivered his tearful farewell to the Ephesian elders (Acts 20:17–38).',
  },
  {
    id: 'assos',
    wikiTitles: ['Assos'],
    commonsQueries: [
      'Assos Temple of Athena Turkey',
      'Assos Behramkale ruins Aegean',
    ],
    alt: 'Doric columns of the Temple of Athena on the acropolis of Assos overlooking the Aegean Sea',
    caption:
      'Hilltop Temple of Athena at Assos (Behramkale) overlooking the Gulf of Edremit and Lesbos, where Paul walked overland from Troas to rejoin Luke’s ship (Acts 20:13–14).',
  },
  {
    id: 'patmos',
    wikiTitles: ['Patmos', 'Monastery of Saint John the Theologian'],
    commonsQueries: [
      'Patmos Monastery of Saint John Chora',
      'Patmos island Greece Chora',
    ],
    alt: 'Whitewashed Chora and fortified Monastery of St. John crowning the Aegean island of Patmos',
    caption:
      'Aegean island of Patmos crowned by the fortified Monastery of St. John above the Cave of the Apocalypse, where John received the visions of Revelation (Rev 1:9).',
  },
  {
    id: 'galatia-ancyra',
    wikiTitles: ['Monumentum Ancyranum', 'Temple of Augustus and Rome, Ankara'],
    commonsQueries: [
      'Temple of Augustus and Rome Ankara',
      'Monumentum Ancyranum Ankara',
    ],
    alt: 'Walls of the Roman Temple of Augustus and Rome (Monumentum Ancyranum) in Ankara',
    caption:
      'Standing marble walls of the Temple of Augustus and Rome in Ankara (ancient Ancyra), provincial capital of Roman Galatia bearing the bilingual Res Gestae of Augustus.',
  },
  {
    id: 'pontus-sinope',
    wikiTitles: ['Sinop, Turkey', 'Sinop Fortress'],
    commonsQueries: [
      'Sinop Fortress Turkey Black Sea',
      'Sinop peninsula harbor Turkey',
    ],
    alt: 'Historic coastal fortress and Black Sea harbor peninsula of Sinop (Ancient Sinope)',
    caption:
      'Ancient stone walls and Black Sea harbor peninsula of Sinop (ancient Sinope), premier port of Pontus—homeland of Aquila (Acts 18:2) and addressed in 1 Peter 1:1.',
  },
  {
    id: 'cappadocia-caesarea',
    preferCommonsFirst: true,
    commonsQueries: [
      'Kayseri Castle Mount Erciyes',
      'Kayseri Citadel Turkey',
      'Cappadocia Göreme rock churches',
    ],
    wikiTitles: ['Kayseri Castle', 'Kayseri'],
    alt: 'Basalt citadel of Kayseri beneath volcanic Mount Erciyes in Ancient Cappadocia',
    caption:
      'Historic stone citadel of Kayseri (ancient Caesarea Mazaca) beneath snow-capped Mount Erciyes, capital of Cappadocia represented at Pentecost (Acts 2:9) and addressed in 1 Peter 1:1.',
  },
  {
    id: 'bithynia-nicomedia',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Nicomedia Aqueduct, Izmit, Turkey (39171950052).jpg',
      'File:Nicomedia, Bythinia, Izmit, Turkey (38445883114).jpg',
    ],
    commonsQueries: [
      'Nicomedia Aqueduct Izmit',
      'Nicomedia Bythinia Izmit',
    ],
    wikiTitles: ['Nicomedia'],
    alt: 'Roman stone aqueduct arches of Ancient Nicomedia in modern İzmit, Bithynia',
    caption:
      'Standing Roman aqueduct masonry of Ancient Nicomedia (modern İzmit), capital of Bithynia addressed in 1 Peter 1:1 and later governed by Pliny the Younger.',
  },
  {
    id: 'philippi',
    preferCommonsFirst: true,
    commonsQueries: [
      'Philippi Basilica B Greece',
      'Philippi ancient theatre Greece',
    ],
    wikiTitles: ['Philippi'],
    rejectTitleRegex: /octagon|forum/i,
    alt: 'Towering masonry arches of Basilica B and ancient ruins at Philippi in Macedonia',
    caption:
      'Monumental sixth-century ruins of Basilica B rising over Ancient Philippi, Roman colony where Paul planted Europe’s first Christian congregation (Acts 16:12–40).',
  },
  {
    id: 'thessalonica',
    preferCommonsFirst: true,
    commonsQueries: [
      'Arch of Galerius Thessaloniki',
      'Rotunda of Galerius Thessaloniki',
      'Roman Forum Thessaloniki',
    ],
    wikiTitles: ['Arch of Galerius and Rotunda', 'Roman Forum of Thessaloniki'],
    rejectTitleRegex: /politarch|vardar/i,
    alt: 'Roman imperial Arch of Galerius and Rotunda in historic Thessaloniki',
    caption:
      'Monumental Roman Rotunda and Arch of Galerius along the Via Egnatia in Thessaloniki, Macedonian metropolis addressed in Paul’s earliest surviving letters (1–2 Thessalonians).',
  },
  {
    id: 'berea',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Altar de Saint Paul.jpg',
      "File:Beroia St Paul's Altar.jpg",
    ],
    commonsQueries: [
      'Altar de Saint Paul Veria',
      "Beroia St Paul's Altar",
    ],
    alt: 'Marble monument of the Bema (Altar) of the Apostle Paul in Veria (Ancient Berea)',
    caption:
      'Marble mosaic monument of the Bema of St. Paul in Veria (ancient Berea), honoring the noble-minded believers who examined the Scriptures daily (Acts 17:10–12).',
  },
  {
    id: 'athens',
    preferCommonsFirst: true,
    commonsQueries: [
      'Ancient Agora of Athens Temple of Hephaestus',
      'Acropolis of Athens Parthenon Agora',
      'Stoa of Attalos Ancient Agora Athens',
    ],
    wikiTitles: ['Ancient Agora of Athens', 'Acropolis of Athens'],
    rejectTitleRegex: /areopagus/i,
    alt: 'The Ancient Agora and Temple of Hephaestus beneath the Acropolis of Athens',
    caption:
      'Excavated Ancient Agora of Athens beneath the Acropolis, where Paul reasoned daily with citizens and Stoic and Epicurean philosophers (Acts 17:17–18).',
  },
  {
    id: 'corinth',
    preferCommonsFirst: true,
    commonsQueries: [
      'Temple of Apollo Ancient Corinth Acrocorinth',
      'Temple of Apollo Corinth Greece',
    ],
    wikiTitles: ['Temple of Apollo (Corinth)', 'Ancient Corinth'],
    rejectTitleRegex: /bema|erastus|synagogue/i,
    alt: 'Archaic Doric columns of the Temple of Apollo at Ancient Corinth below Acrocorinth',
    caption:
      'Monolithic Doric columns of the Temple of Apollo standing before Acrocorinth in Ancient Corinth, strategic cosmopolitan church where Paul labored eighteen months (Acts 18).',
  },
  {
    id: 'cenchreae',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Ancient Kechries on January 10, 2020.jpg',
      'File:The tower at the entrance to the port of Ancient Kechries on January 10, 2020.jpg',
    ],
    commonsQueries: [
      'Ancient Kechries',
      'Kenchreai harbour Greece',
    ],
    wikiTitles: ['Kenchreai'],
    alt: 'Saronic Gulf shoreline and ancient eastern harbor mole of Cenchreae (Kenchreai)',
    caption:
      'Eastern Saronic Gulf harbor of Corinth at Cenchreae (Kechries), from which Paul sailed for Syria (Acts 18:18) and where Phoebe served as deacon (Rom 16:1–2).',
  },
  {
    id: 'nicopolis',
    wikiTitles: ['Nicopolis'],
    commonsQueries: [
      'Nicopolis Roman Odeon Greece',
      'Nicopolis archaeological site Preveza',
      'Nicopolis walls Greece',
    ],
    alt: 'Restored Roman Odeon and ancient ruins of Actia Nicopolis in Epirus',
    caption:
      'Roman Odeon and expansive archaeological ruins of Actia Nicopolis in western Greece, founded by Augustus and selected by Paul for his winter base (Titus 3:12).',
  },
  {
    id: 'rome',
    preferCommonsFirst: true,
    commonsQueries: [
      'Roman Forum panorama Rome',
      'Via Appia Antica Rome',
    ],
    wikiTitles: ['Roman Forum', 'Appian Way'],
    rejectTitleRegex: /catacomb|necropolis/i,
    alt: 'Ruins of the Roman Forum at the civic heart of Imperial Rome',
    caption:
      'Monumental temples and civic basilicas of the Roman Forum, center of the imperial capital addressed in Paul’s Epistle to the Romans and site of his house arrest (Acts 28).',
  },
  {
    id: 'puteoli',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Ancient Roman market place and Serapis temple - Pozzuoli - Campania - Italy - July 11th 2013 - 02.jpg',
      'File:Macellum Pozzuoli 06.JPG',
    ],
    wikiTitles: ['Macellum of Pozzuoli'],
    commonsQueries: [
      'Ancient Roman market place Serapis temple Pozzuoli',
      'Macellum Pozzuoli',
    ],
    alt: 'Marble columns of the Roman Macellum (Temple of Serapis) near the ancient harbor of Pozzuoli (Puteoli)',
    caption:
      'Monumental marble colonnade of the Roman Macellum in Pozzuoli (biblical Puteoli), chief grain port of Italy where Paul landed and stayed seven days with local believers (Acts 28:13–14).',
  },
  {
    id: 'crete-gortyn',
    wikiTitles: ['Gortyn'],
    commonsQueries: [
      'Basilica of Saint Titus Gortyn Crete',
      'Gortyn Crete ruins',
      'Gortyna Odeon Crete',
    ],
    alt: 'Ruins of the Basilica of Saint Titus at Ancient Gortyn in southern Crete',
    caption:
      'Standing stone apse of the Basilica of Saint Titus at Gortyn, Roman provincial capital of Crete where Paul left Titus to appoint elders in every town (Titus 1:5).',
  },
  {
    id: 'alexandria',
    preferCommonsFirst: true,
    commonsQueries: [
      'Pompey Pillar Alexandria Egypt',
      'Roman Amphitheatre Kom El-Deka Alexandria',
    ],
    wikiTitles: ["Pompey's Pillar (column)", 'Alexandria'],
    alt: 'Monolithic red-granite Pompey’s Pillar in Ancient Alexandria, Egypt',
    caption:
      'Roman-era red granite column ("Pompey’s Pillar") on the Serapeum hill of Alexandria, intellectual crossroads of Mediterranean Judaism and home of Apollos (Acts 18:24).',
  },
  {
    id: 'babylon-diaspora',
    preferCommonsFirst: true,
    commonsFiles: [
      'File:Ruins of the ancient city of Babylon, Iraq, 6th century BC.jpg',
      'File:Ruins of Babylon, Mesopotamia, Iraq.jpg',
    ],
    commonsQueries: [
      'Ruins of the ancient city of Babylon Iraq',
      'Babylon ruins Iraq walls',
    ],
    wikiTitles: ['Babylon'],
    rejectTitleRegex: /ishtar|pergamon|berlin|cyrus/i,
    alt: 'Ancient mudbrick walls and excavated palace ruins of Babylon in Mesopotamia',
    caption:
      'Excavated mudbrick walls and palace ruins of Ancient Babylon along the Euphrates in Iraq, heart of the Mesopotamian Jewish diaspora echoed in 1 Peter 5:13.',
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
            : 1200 * attempt * attempt;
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
        await new Promise((r) => setTimeout(r, 900 * attempt));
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

  // Deduplicate doubled Commons template text like "Unknown author Unknown author"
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

  // Strip raw URLs and overly verbose trailing license boilerplate
  chosen = chosen
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\s*\|\s*/g, ' / ')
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
// IMAGE INTEGRITY & DIMENSION INSPECTION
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
  // WebP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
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
        // SOF0..SOF3, SOF5..SOF7, SOF9..SOF11, SOF13..SOF15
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

function isAcceptableCandidate(title, ii, spec, usedTitles, allowDuplicate = false) {
  if (!title || !ii) return { ok: false, reason: 'missing info' };
  const normTitle = title.replace(/^File:/i, '').replace(/_/g, ' ').trim();
  const key = normTitle.toLowerCase();

  if (!allowDuplicate && usedTitles.has(key)) {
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
  if (ii.width < 500 || ii.height < 280) {
    return { ok: false, reason: `too-small(${ii.width}x${ii.height})` };
  }
  const aspect = ii.width / ii.height;
  const minAspect = spec.allowPortrait ? 0.5 : 0.65;
  const maxAspect = 2.75;
  if (aspect < minAspect || aspect > maxAspect) {
    return { ok: false, reason: `aspect=${aspect.toFixed(2)}` };
  }

  // Reject non-free / copyrighted Wikimedia files
  const nonFree = ii.extmetadata?.NonFree?.value;
  if (nonFree === 'true') {
    return { ok: false, reason: 'non-free' };
  }

  return { ok: true, normTitle, key };
}

function scoreCandidate(title, ii, spec) {
  let score = 0;
  // Strongly prefer JPEG photographs over PNGs
  if (ii.mime === 'image/jpeg') score += 30;
  else if (ii.mime === 'image/webp') score += 15;
  else if (ii.mime === 'image/png') score += 5;

  const aspect = ii.width / ii.height;
  if (spec.allowPortrait) {
    if (aspect >= 0.65 && aspect <= 1.75) score += 20;
  } else {
    // Editorial landscape sweet spot (4:3 to 16:9)
    if (aspect >= 1.2 && aspect <= 1.85) score += 25;
    else if (aspect >= 1.0 && aspect < 1.2) score += 10;
    else if (aspect > 1.85 && aspect <= 2.3) score += 12;
    else score -= 8;
  }

  // Prefer higher-resolution originals
  if (ii.width >= 1600) score += 15;
  else if (ii.width >= 960) score += 10;
  else if (ii.width >= 640) score += 4;

  // Mild penalty for black-and-white historical scans if modern color photos exist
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
    // Fetch full Commons imageinfo + extmetadata for this pageimage
    const info = await fetchCommonsFileInfo(page.pageimage);
    if (info) return info;
  }
  return null;
}

async function searchCommonsCandidates(query, limit = 10) {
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

async function resolveBestPhoto(spec, usedTitles) {
  const tryWiki = async () => {
    for (const wt of spec.wikiTitles || []) {
      const info = await resolveFromWikipediaTitle(wt);
      if (!info) continue;
      const check = isAcceptableCandidate(info.title, info.ii, spec, usedTitles, false);
      if (check.ok) {
        return { ...info, normTitle: check.normTitle, key: check.key, via: `wiki:${wt}` };
      }
    }
    return null;
  };

  const tryCommonsFiles = async () => {
    for (const cf of spec.commonsFiles || []) {
      const info = await fetchCommonsFileInfo(cf);
      if (!info) continue;
      const check = isAcceptableCandidate(info.title, info.ii, spec, usedTitles, false);
      if (check.ok) {
        return { ...info, normTitle: check.normTitle, key: check.key, via: `file:${cf}` };
      }
    }
    return null;
  };

  const tryCommonsQueries = async (allowDup = false) => {
    for (const q of spec.commonsQueries || []) {
      const candidates = await searchCommonsCandidates(q, 10);
      const valid = [];
      for (const c of candidates) {
        const check = isAcceptableCandidate(c.title, c.ii, spec, usedTitles, allowDup);
        if (check.ok) {
          valid.push({
            ...c,
            normTitle: check.normTitle,
            key: check.key,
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
    picked = (await tryCommonsQueries(false)) || (await tryWiki());
  } else if (!picked) {
    picked = (await tryWiki()) || (await tryCommonsQueries(false));
  }

  // Final fallback: allow duplicate only if absolutely no unique image was found
  if (!picked) {
    picked = await tryCommonsQueries(true);
    if (picked) picked.duplicateFallback = true;
  }

  return picked;
}

async function downloadAndVerify(spec, destDir, webPrefix, picked) {
  const ii = picked.ii;
  // Prefer thumburl (960px scaled); fallback to original url if smaller than 960px or thumburl absent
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
        console.warn(`  [warn] ${spec.id}: invalid magic bytes from ${dlUrl.slice(0, 80)}`);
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
    throw new Error(`Could not download valid image for ${spec.id} (${picked.normTitle})`);
  }

  // Remove any old file with a different extension for this id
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
    duplicateFallback: Boolean(picked.duplicateFallback),
  };
}

// ============================================================================
// PARALLEL QUEUE & CATALOG GENERATION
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

function generateCatalogTs(discoveryMedia, churchMedia) {
  const serializeRecord = (obj) => JSON.stringify(obj, null, 2);

  return `import type { MediaAsset } from '../types/atlas';

/**
 * Verified local photography & Wikimedia Commons attribution catalog.
 * Generated automatically by scripts/fetch-media.mjs — do not edit URLs or licenses by hand.
 */

export const DISCOVERY_MEDIA: Record<string, MediaAsset> = ${serializeRecord(discoveryMedia)};

export const CHURCH_MEDIA: Record<string, MediaAsset> = ${serializeRecord(churchMedia)};

export function getDiscoveryMedia(id: string): MediaAsset | undefined {
  return DISCOVERY_MEDIA[id];
}

export function getChurchMedia(id: string): MediaAsset | undefined {
  return CHURCH_MEDIA[id];
}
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
  await fs.mkdir(CHURCHES_DIR, { recursive: true });

  // Verify every ID from archaeology.ts and churches.ts is covered
  const { ARCHAEOLOGICAL_DISCOVERIES } = await import(
    path.join(ROOT_DIR, 'src', 'data', 'archaeology.ts')
  );
  const { CHURCHES } = await import(path.join(ROOT_DIR, 'src', 'data', 'churches.ts'));

  const discIds = new Set(ARCHAEOLOGICAL_DISCOVERIES.map((d) => d.id));
  const churchIds = new Set(CHURCHES.map((c) => c.id));
  const missingDiscSpecs = [...discIds].filter(
    (id) => !DISCOVERY_SPECS.some((s) => s.id === id)
  );
  const missingChurchSpecs = [...churchIds].filter(
    (id) => !CHURCH_SPECS.some((s) => s.id === id)
  );

  if (missingDiscSpecs.length || missingChurchSpecs.length) {
    console.error('Spec coverage mismatch!', { missingDiscSpecs, missingChurchSpecs });
    process.exit(1);
  }

  let existingDiscoveries = {};
  let existingChurches = {};
  const usedTitles = new Set();

  if (onlySet) {
    try {
      const mod = await import(`${OUTPUT_TS}?t=${Date.now()}`);
      existingDiscoveries = { ...(mod.DISCOVERY_MEDIA || {}) };
      existingChurches = { ...(mod.CHURCH_MEDIA || {}) };
      for (const [id, asset] of [
        ...Object.entries(existingDiscoveries),
        ...Object.entries(existingChurches),
      ]) {
        if (!onlySet.has(id) && asset?.sourceUrl) {
          const m = asset.sourceUrl.match(/\/File:(.+)$/i);
          if (m) {
            usedTitles.add(decodeURIComponent(m[1]).replace(/_/g, ' ').toLowerCase());
          }
        }
      }
    } catch {
      console.warn('No existing mediaCatalog.ts to merge with; running full fetch.');
    }
  }

  const jobs = [
    ...DISCOVERY_SPECS.map((spec) => ({
      kind: 'discovery',
      spec,
      destDir: DISCOVERIES_DIR,
      webPrefix: '/media/discoveries',
    })),
    ...CHURCH_SPECS.map((spec) => ({
      kind: 'church',
      spec,
      destDir: CHURCHES_DIR,
      webPrefix: '/media/churches',
    })),
  ].filter((j) => !onlySet || onlySet.has(j.spec.id));

  console.log(
    `Fetching ${jobs.length} verified photographs (${DISCOVERY_SPECS.length} discoveries, ${CHURCH_SPECS.length} churches total)...`
  );

  // Reserve filenames sequentially during resolution to guarantee uniqueness,
  // while parallelizing network fetches with polite concurrency.
  const discoveryMedia = onlySet ? { ...existingDiscoveries } : {};
  const churchMedia = onlySet ? { ...existingChurches } : {};
  const failures = [];
  const reportRows = [];
  let totalBytes = 0;

  await runPool(jobs, CONCURRENCY, async (job, idx) => {
    const tag = `[${String(idx + 1).padStart(3, ' ')}/${jobs.length}] ${job.kind}:${job.spec.id}`;
    try {
      const picked = await resolveBestPhoto(job.spec, usedTitles);
      if (!picked) {
        throw new Error('No acceptable photographic candidate found');
      }
      usedTitles.add(picked.key);

      const saved = await downloadAndVerify(
        job.spec,
        job.destDir,
        job.webPrefix,
        picked
      );

      if (job.kind === 'discovery') {
        discoveryMedia[job.spec.id] = saved.asset;
      } else {
        churchMedia[job.spec.id] = saved.asset;
      }

      totalBytes += saved.bytes;
      const kb = (saved.bytes / 1024).toFixed(1);
      const dupFlag = saved.duplicateFallback ? ' [DUP-FALLBACK]' : '';
      console.log(
        `  OK ${tag} -> ${saved.asset.src} (${saved.asset.width}x${saved.asset.height}, ${kb} KB) | ${saved.commonsFile} [${saved.asset.license}]${dupFlag}`
      );
      reportRows.push({
        kind: job.kind,
        id: job.spec.id,
        src: saved.asset.src,
        dims: `${saved.asset.width}x${saved.asset.height}`,
        bytes: saved.bytes,
        commonsFile: saved.commonsFile,
        license: saved.asset.license,
        credit: saved.asset.credit,
        via: saved.via,
        duplicateFallback: saved.duplicateFallback,
      });
    } catch (err) {
      console.error(`  FAIL ${tag}: ${err.message}`);
      failures.push({ kind: job.kind, id: job.spec.id, error: err.message });
    }
  });

  // Preserve canonical ordering matching archaeology.ts and churches.ts
  const orderedDiscoveries = {};
  for (const d of ARCHAEOLOGICAL_DISCOVERIES) {
    if (discoveryMedia[d.id]) orderedDiscoveries[d.id] = discoveryMedia[d.id];
  }
  const orderedChurches = {};
  for (const c of CHURCHES) {
    if (churchMedia[c.id]) orderedChurches[c.id] = churchMedia[c.id];
  }

  await fs.writeFile(
    OUTPUT_TS,
    generateCatalogTs(orderedDiscoveries, orderedChurches),
    'utf8'
  );

  const discCount = Object.keys(orderedDiscoveries).length;
  const churchCount = Object.keys(orderedChurches).length;

  console.log('\n================ MEDIA PIPELINE SUMMARY ================');
  console.log(`Discoveries covered : ${discCount}/${ARCHAEOLOGICAL_DISCOVERIES.length}`);
  console.log(`Churches covered    : ${churchCount}/${CHURCHES.length}`);
  console.log(`Downloaded in run   : ${(totalBytes / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`Failures            : ${failures.length}`);
  if (failures.length) {
    for (const f of failures) {
      console.log(`  - ${f.kind}:${f.id} -> ${f.error}`);
    }
  }
  const dups = reportRows.filter((r) => r.duplicateFallback);
  if (dups.length) {
    console.log(`Duplicate fallbacks : ${dups.length}`);
    for (const d of dups) {
      console.log(`  - ${d.kind}:${d.id} -> ${d.commonsFile}`);
    }
  }
  console.log(`Catalog written to  : ${OUTPUT_TS}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
