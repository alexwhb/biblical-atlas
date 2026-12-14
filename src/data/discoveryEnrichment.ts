import type { EntityEnrichment } from '../types/atlas';
import { EXPANDED_OT_ENRICHMENT } from './archaeologyExpandedOT';
import { EXPANDED_NT_ENRICHMENT } from './archaeologyExpandedNT';

/**
 * Curated museum-placard key facts and verified authoritative external citations
 * for all 110 archaeological discoveries in ARCHAEOLOGICAL_DISCOVERIES.
 */
export const DISCOVERY_ENRICHMENT: Record<string, EntityEnrichment> = {
  // =========================================================================
  // EARLY CHURCH & APOSTOLIC ERA (1–30)
  // =========================================================================
  'dura-europos-house-church': {
    keyFacts: [
      {
        label: 'Plan & Size',
        value: 'Mudbrick courtyard house (~17.5 × 19 m); 65-seat assembly hall',
      },
      {
        label: 'Baptistery',
        value: 'Vaulted masonry font framed by earliest Gospel wall frescoes',
      },
      {
        label: 'Script & Text',
        value: 'Koine Greek wall graffiti; nearby Diatessaron fragment (0212)',
      },
      {
        label: 'Preservation',
        value: 'Buried in Roman siege embankment c. 256 AD; dug 1931–1932',
      },
      {
        label: 'Collection',
        value: 'Yale University Art Gallery, New Haven (reconstructed frescoes)',
      },
    ],
    externalSources: [
      {
        title: 'Christian Building — Dura-Europos: Excavating Antiquity',
        publisher: 'Yale University Art Gallery',
        url: 'https://duraeuropos.artgallery.yale.edu/christian-building',
        type: 'museum',
        note: 'Official digital exhibition of the reconstructed baptistery frescoes and excavation archives.',
      },
      {
        title: 'Dura-Europos Church',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Dura-Europos_church',
        type: 'encyclopedia',
        note: 'Scholarly overview of architecture, fresco iconography, and 1930s Yale–French Academy excavation.',
      },
      {
        title: 'Is the World’s Oldest House Church in Dura-Europos?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-rome/dura-europos-house-church/',
        type: 'excavation-report',
        note: 'Field summary of the domus ecclesia remodeling and baptistery program.',
      },
      {
        title: 'Christian House Church at Dura-Europos (Place 888638007)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/888638007',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for the Dura-Europos Christian Building.',
      },
    ],
  },

  'megiddo-christian-prayer-hall': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Polychrome stone tesserae mosaic, 54 sq. m (5 × 10 m hall)',
      },
      {
        label: 'Script & Language',
        value: 'Koine Greek with nomina sacra contractions (ΙΥ ΧΥ)',
      },
      {
        label: 'Key Inscription',
        value: '“Akeptous has offered the table to God Jesus Christ”',
      },
      {
        label: 'Excavation',
        value: 'Roman VI Ferrata legion village; dated c. 230 AD (IAA, 2005)',
      },
      {
        label: 'Curator',
        value: 'Israel Antiquities Authority (excavated by Yotam Tepper)',
      },
    ],
    externalSources: [
      {
        title: 'Megiddo Church (Israel)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Megiddo_church_(Israel)',
        type: 'encyclopedia',
        note: 'Overview of the Kefar ’Othnay prayer hall stratigraphy, Greek inscriptions, and fish medallion.',
      },
      {
        title: 'The Megiddo Mosaic',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/exhibits-events/the-megiddo-mosaic/',
        type: 'excavation-report',
        note: 'Curatorial briefing on the third-century inscription to “God Jesus Christ” and Roman centurion Gaianus.',
      },
      {
        title: 'Archaeology of the Land of Israel Wing',
        publisher: 'The Israel Museum, Jerusalem',
        url: 'https://www.imj.org.il/en/wings/archaeology/archaeology-land-israel',
        type: 'museum',
        note: 'National archaeological collection contextualizing Roman- and Byzantine-era Galilee and Jezreel finds.',
      },
    ],
  },

  'capernaum-st-peters-house': {
    keyFacts: [
      {
        label: 'Material & Plan',
        value: '1st-c. basalt home (5.8 × 6.5 m hall) beneath 5th-c. octagon',
      },
      {
        label: 'Graffiti Scripts',
        value: '130+ pilgrim scratchings in Greek, Syriac, Aramaic & Latin',
      },
      {
        label: 'Key Inscriptions',
        value: 'Invocations to “Lord Jesus Christ” & fragmentary “Peter”',
      },
      {
        label: 'Stratigraphy',
        value: 'Repeated lime-plastered floors mark late 1st-c. sacred reuse',
      },
      {
        label: 'Preservation',
        value: 'In situ, Franciscan Archaeological Site (dug 1968–1986)',
      },
    ],
    externalSources: [
      {
        title: 'Capernaum',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Capernaum',
        type: 'encyclopedia',
        note: 'Overview of Insula I excavations, Byzantine octagonal church, and nearby white limestone synagogue.',
      },
      {
        title: 'The House of Peter: The Home of Jesus in Capernaum?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/biblical-archaeology-sites/the-house-of-peter-the-home-of-jesus-in-capernaum/',
        type: 'excavation-report',
        note: 'Analysis of Virgilio Corbo and Stanislao Loffreda’s stratigraphic evidence and pilgrim graffiti.',
      },
      {
        title: 'Capernaum — Ancient Village, Israel',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/place/Capernaum',
        type: 'encyclopedia',
        note: 'Historical and archaeological overview of the Sea of Galilee settlement.',
      },
      {
        title: 'Kefar Nahum / Kapharnaoum (Place 678231)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/678231',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Capernaum.',
      },
    ],
  },

  'corinth-erastus-inscription': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Reused limestone paving slab (224 × 74 cm) with dowel holes',
      },
      {
        label: 'Script & Language',
        value: 'Monumental Roman Latin capitals originally inlaid in bronze',
      },
      {
        label: 'Key Inscription',
        value: '“ERASTVS PRO AEDILITATE S[VA] P[ECVNIA] STRAVIT”',
      },
      {
        label: 'Excavation',
        value: 'Unearthed 1929 beside Corinth’s Theatre Plaza (T. L. Shear)',
      },
      {
        label: 'Location',
        value: 'In situ, Theatre Plaza, Ancient Corinth (ASCSA Excavations)',
      },
    ],
    externalSources: [
      {
        title: 'Ancient Corinth Excavations',
        publisher: 'American School of Classical Studies at Athens (ASCSA)',
        url: 'https://www.ascsa.edu.gr/excavations/ancient-corinth',
        type: 'excavation-report',
        note: 'Official expedition portal documenting Corinth’s Roman Theatre plaza and epigraphic finds.',
      },
      {
        title: 'Erastus of Corinth',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Erastus_of_Corinth',
        type: 'encyclopedia',
        note: 'Detailed overview of the Latin aedile pavement inscription and scholarly debate with Romans 16:23.',
      },
      {
        title: '30 People in the New Testament Confirmed Archaeologically',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/people-cultures-in-the-bible/people-in-the-bible/new-testament-political-figures-the-evidence/',
        type: 'reference',
        note: 'Epigraphic synthesis comparing Erastus, Gallio, Pilate, and Roman civic titles.',
      },
      {
        title: 'Corinthus / Korinthos (Place 570182)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/570182',
        type: 'reference',
        note: 'Ancient gazetteer record for Roman Colonia Laus Iulia Corinthiensis.',
      },
    ],
  },

  'delphi-gallio-inscription': {
    keyFacts: [
      {
        label: 'Material & Form',
        value: '9 rejoined limestone fragments from Temple of Apollo wall',
      },
      {
        label: 'Script & Language',
        value: 'Koine Greek imperial rescript of Emperor Claudius',
      },
      {
        label: 'Key Inscription',
        value: '“My friend and proconsul [anthypatos] Lucius Junius Gallio”',
      },
      {
        label: 'Chronology',
        value: 'Claudius’s 26th acclamation anchors date to Jan–Aug 52 AD',
      },
      {
        label: 'Museum & Corpus',
        value: 'Delphi Museum; SIG³ 801D / FD III 4:286; UNESCO #393',
      },
    ],
    externalSources: [
      {
        title: 'Delphi Inscription (Gallio Inscription)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Delphi_Inscription',
        type: 'encyclopedia',
        note: 'Text, reconstruction, and Pauline chronological analysis of Claudius’s 52 AD letter.',
      },
      {
        title: 'FD III 4:286 — Imperial Letter of Claudius Naming Gallio',
        publisher: 'Searchable Greek Inscriptions (Packard Humanities Institute)',
        url: 'https://epigraphy.packhum.org/text/240470',
        type: 'primary-source',
        note: 'Standard scholarly Greek epigraphic edition of the nine Delphic fragments.',
      },
      {
        title: 'Archaeological Site of Delphi',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/393/',
        type: 'unesco',
        note: 'World Heritage documentation for the Sanctuary of Apollo where the rescript stood.',
      },
      {
        title: 'Delphi (Place 540726)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/540726',
        type: 'reference',
        note: 'Georeferenced classical gazetteer entry for Delphi.',
      },
    ],
  },

  'corinth-bema-judgment-seat': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: 'Marble-revetted podium 15.6 m wide, rising 2.3 m above Forum',
      },
      {
        label: 'Material & Model',
        value: 'Blue-and-white marble veneers modeled on Rome’s Forum Rostra',
      },
      {
        label: 'Key Inscription',
        value: 'Nearby Latin dedication directly identifies the “ROSTRA”',
      },
      {
        label: 'Reuse History',
        value: 'Built c. 44–50 AD; crowned by 3-aisled Byzantine church',
      },
      {
        label: 'Excavation',
        value: 'Excavated 1935–1937 (Broneer & Scranton, ASCSA); in situ',
      },
    ],
    externalSources: [
      {
        title: 'Ancient Corinth Excavations',
        publisher: 'American School of Classical Studies at Athens (ASCSA)',
        url: 'https://www.ascsa.edu.gr/excavations/ancient-corinth',
        type: 'excavation-report',
        note: 'Official expedition overview of the Roman Forum and central Bema platform.',
      },
      {
        title: 'Ancient Corinth',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Ancient_Corinth',
        type: 'encyclopedia',
        note: 'Architectural survey of Corinth’s Roman Forum, Bema tribunal, and civic sanctuaries.',
      },
      {
        title: 'Bema',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Bema',
        type: 'encyclopedia',
        note: 'Overview of classical Greco-Roman judicial platforms and New Testament usage.',
      },
      {
        title: 'Corinthus / Korinthos (Place 570182)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/570182',
        type: 'reference',
        note: 'Ancient gazetteer record linking Corinth’s archaeological topography and inscriptions.',
      },
    ],
  },

  'corinth-synagogue-of-the-hebrews': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Reused white marble doorway lintel block (~47 × 37 × 28 cm)',
      },
      {
        label: 'Script & Language',
        value: 'Roughly incised Greek majuscules (c. 3rd–4th c. AD)',
      },
      {
        label: 'Key Inscription',
        value: '“[ΣΥΝ]ΑΓΩΓΗ ΕΒΡ[ΑΙΩΝ]” — “Synagogue of the Hebrews”',
      },
      {
        label: 'Excavation',
        value: 'Found 1898 near Propylaea along Lechaion Road (ASCSA)',
      },
      {
        label: 'Museum',
        value: 'Archaeological Museum of Ancient Corinth, Greece',
      },
    ],
    externalSources: [
      {
        title: 'Ancient Corinth Excavations',
        publisher: 'American School of Classical Studies at Athens (ASCSA)',
        url: 'https://www.ascsa.edu.gr/excavations/ancient-corinth',
        type: 'excavation-report',
        note: 'Expedition archive covering the Lechaion Road excavations and museum collections.',
      },
      {
        title: 'Ancient Corinth',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Ancient_Corinth',
        type: 'encyclopedia',
        note: 'Context for Roman Corinth’s Lechaion Road commercial quarter and Jewish diaspora presence.',
      },
      {
        title: 'History of the Jews in Greece',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/History_of_the_Jews_in_Greece',
        type: 'encyclopedia',
        note: 'Historical survey of Romaniote and Roman-era diaspora synagogues including Corinth.',
      },
      {
        title: 'Corinthus / Korinthos (Place 570182)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/570182',
        type: 'reference',
        note: 'Georeferenced ancient-world reference entry for Corinth.',
      },
    ],
  },

  'ephesus-great-theatre-artemis': {
    keyFacts: [
      {
        label: 'Monument Scale',
        value: 'Theatre: 145 m wide, ~24,000 seats; Artemision: 115 × 55 m',
      },
      {
        label: 'Architecture',
        value: '127 marble Ionic columns; theatre expanded under Claudius–Nero',
      },
      {
        label: 'Key Epigraphy',
        value: 'Greek decrees confirm neōkoros (“temple warden”) & town clerk',
      },
      {
        label: 'Excavation',
        value: 'Artemision found 1869 (Wood); ÖAI digging Ephesus since 1895',
      },
      {
        label: 'UNESCO & Museum',
        value: 'UNESCO World Heritage #1018; Artemision reliefs in British Museum',
      },
    ],
    externalSources: [
      {
        title: 'Ephesus',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1018/',
        type: 'unesco',
        note: 'Official World Heritage dossier covering the Hellenistic–Roman city and Temple of Artemis.',
      },
      {
        title: 'Ephesus',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Ephesus',
        type: 'encyclopedia',
        note: 'Comprehensive overview of the Great Theatre, Arcadiane Harbor Street, and civic epigraphy.',
      },
      {
        title: 'Temple of Artemis',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Temple_of_Artemis',
        type: 'encyclopedia',
        note: 'Architectural reconstruction and excavation history of the Wonder of the Ancient World.',
      },
      {
        title: 'Ephesus / Arsinoe(ia) (Place 599612)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/599612',
        type: 'reference',
        note: 'Georeferenced gazetteer entry linking ancient Ephesus and its sanctuaries.',
      },
    ],
  },

  'ephesus-basilica-st-john': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: '130 × 65 m cruciform brick-and-marble Justinianic basilica',
      },
      {
        label: 'Architecture',
        value: '6 domes, vaulted central tomb crypt & octagonal baptistery',
      },
      {
        label: 'Key Inscription',
        value: 'Carved marble column capitals bear Justinian & Theodora monograms',
      },
      {
        label: 'Stratigraphy',
        value: '4th-c. martyrium over vaulted tomb; rebuilt 548–565 AD',
      },
      {
        label: 'UNESCO Status',
        value: 'Component of UNESCO World Heritage Site #1018 (Ayasuluk)',
      },
    ],
    externalSources: [
      {
        title: 'Basilica of Saint John the Theologian',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Basilica_of_Saint_John_the_Theologian',
        type: 'encyclopedia',
        note: 'Architectural history of the fourth-century martyrium and Justinian’s sixth-century basilica.',
      },
      {
        title: 'Ephesus (Including Ayasuluk Hill & Basilica of St. John)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1018/',
        type: 'unesco',
        note: 'Official World Heritage documentation for the Ayasuluk pilgrimage component.',
      },
      {
        title: 'Basilica of St. John (Place 153236391)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/153236391',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for the Ayasuluk Hill basilica.',
      },
      {
        title: 'Ephesus — Ancient City, Turkey',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/place/Ephesus',
        type: 'encyclopedia',
        note: 'Historical synthesis of late antique and early Christian Ephesus.',
      },
    ],
  },

  'thessalonica-politarch-inscription': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'White marble arch block (130 × 45 × 20 cm), 6 Greek lines',
      },
      {
        label: 'Script & Language',
        value: 'Koine Greek civic dedication (Antonine era, c. 143 AD)',
      },
      {
        label: 'Key Inscription',
        value: '“ΠΟΛΕΙΤΑΡΧΟΥΝΤΩΝ” — “In the time of the politarchs”',
      },
      {
        label: 'Regional Corpus',
        value: '35+ Macedonian inscriptions vindicate Luke’s title (Acts 17:6)',
      },
      {
        label: 'Museum Inventory',
        value: 'British Museum, London (Reg. 1877,0511.1; CIG 1967)',
      },
    ],
    externalSources: [
      {
        title: 'Vardar Gate Politarch Inscription (Reg. 1877,0511.1)',
        publisher: 'The British Museum',
        url: 'https://www.britishmuseum.org/collection/object/G_1877-0511-1',
        type: 'museum',
        note: 'Official British Museum catalog entry for the salvaged Thessalonica gateway marble block.',
      },
      {
        title: 'Politarch',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Politarch',
        type: 'encyclopedia',
        note: 'Overview of the Macedonian civic office and epigraphic parallels to Acts 17:6–8.',
      },
      {
        title: 'Thessalonica (Place 491741)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/491741',
        type: 'reference',
        note: 'Ancient gazetteer record for Roman Thessalonica along the Via Egnatia.',
      },
      {
        title: 'Thessaloniki — History & Antiquity',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/place/Thessaloniki',
        type: 'encyclopedia',
        note: 'Historical overview of Macedonia’s Roman provincial capital.',
      },
    ],
  },

  'philippi-octagonal-church-forum': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: 'Roman Forum 100 × 50 m; 5th-c. Octagonal Church spans 27.5 m',
      },
      {
        label: 'Script & Language',
        value: 'Latin colonial decrees & Greek mosaic pavement dedications',
      },
      {
        label: 'Key Inscription',
        value: '“Bishop Porphyrios made the mosaic of the Basilica of Paul”',
      },
      {
        label: 'Urban Layout',
        value: 'Straddles marble Via Egnatia; Gangites stream flows west',
      },
      {
        label: 'UNESCO Status',
        value: 'UNESCO World Heritage Site #1517 (inscribed 2016)',
      },
    ],
    externalSources: [
      {
        title: 'Archaeological Site of Philippi',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1517/',
        type: 'unesco',
        note: 'World Heritage dossier detailing the Roman Forum, Via Egnatia, and Octagonal Church complex.',
      },
      {
        title: 'Philippi',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Philippi',
        type: 'encyclopedia',
        note: 'Survey of Roman colonial epigraphy, Bishop Porphyrios’s c. 343 AD mosaic, and basilicas.',
      },
      {
        title: 'Philippi — Ancient City, Greece',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/place/Philippi-Greece',
        type: 'encyclopedia',
        note: 'Historical overview from Philip II and Roman colonial foundation to early Christianity.',
      },
      {
        title: 'Krenides / Philippi / Col. Augusta Iulia Philippensis (Place 501482)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/501482',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for Roman colonial Philippi.',
      },
    ],
  },

  'athens-areopagus-mars-hill': {
    keyFacts: [
      {
        label: 'Topography',
        value: '115 m limestone hill northwest of Acropolis above Agora',
      },
      {
        label: 'Key Structures',
        value: 'Rock-cut council steps, Royal Stoa & Stoa Poikile below',
      },
      {
        label: 'Epigraphic Tie',
        value: 'Bronze plaque bears Acts 17:22–31; Pergamum altar parallels',
      },
      {
        label: 'Excavation',
        value: 'Athenian Agora excavated continuously by ASCSA since 1931',
      },
      {
        label: 'Heritage Status',
        value: 'Adjacent to UNESCO Acropolis #404; ruins open in situ',
      },
    ],
    externalSources: [
      {
        title: 'Athenian Agora Excavations',
        publisher: 'American School of Classical Studies at Athens (ASCSA)',
        url: 'https://www.ascsa.edu.gr/excavations/athenian-agora',
        type: 'excavation-report',
        note: 'Official expedition record of the Royal Stoa, Stoa Poikile, and Roman Agora excavations.',
      },
      {
        title: 'Areopagus',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Areopagus',
        type: 'encyclopedia',
        note: 'Overview of the limestone hill, Athens’s judicial council, and Paul’s speech in Acts 17.',
      },
      {
        title: 'Acropolis, Athens',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/404/',
        type: 'unesco',
        note: 'World Heritage documentation for the Classical Acropolis overlooking the Areopagus.',
      },
      {
        title: 'Areopagus (Place 969121823)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/969121823',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Mars Hill.',
      },
    ],
  },

  'laodicea-basilica-aqueducts': {
    keyFacts: [
      {
        label: 'Waterworks',
        value: 'Calcified travertine-choked stone & terracotta pipes (6–8 km)',
      },
      {
        label: 'Church Plan',
        value: 'c. 313–320 AD 10-bay basilica with mosaic nave & baptistery',
      },
      {
        label: 'Civic Scale',
        value: '285 m Vespasian stadium (79 AD), 2 theatres & Syria Street',
      },
      {
        label: 'Excavation',
        value: 'Pamukkale University (Celal Şimşek) ongoing digs since 2003',
      },
      {
        label: 'Heritage Status',
        value: 'UNESCO Tentative List #5823; Laodicea Archaeological Park',
      },
    ],
    externalSources: [
      {
        title: 'Laodikeia Excavation Project',
        publisher: 'Pamukkale University',
        url: 'https://laodikeia.pau.edu.tr/',
        type: 'excavation-report',
        note: 'Official Turkish archaeological mission website documenting the Church of Laodicea and water towers.',
      },
      {
        title: 'Laodicea on the Lycus',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Laodicea_on_the_Lycus',
        type: 'encyclopedia',
        note: 'Survey of Laodicea’s aqueduct system, banking wealth, and fourth-century basilica.',
      },
      {
        title: 'The Church of Laodicea in the Bible and Archaeology',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/biblical-archaeology-sites/church-of-laodicea-in-the-bible-and-archaeology/',
        type: 'excavation-report',
        note: 'Field report on the Constantinian-era church and Lycus Valley context of Revelation 3.',
      },
      {
        title: 'Laodicea ad Lycum (Place 638955)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/638955',
        type: 'reference',
        note: 'Georeferenced ancient gazetteer entry for Laodicea on the Lycus.',
      },
    ],
  },

  'colossae-unexcavated-tell': {
    keyFacts: [
      {
        label: 'Site Footprint',
        value: '30 m tall stratified acropolis tell spanning ~9 hectares',
      },
      {
        label: 'Surface Features',
        value: 'Hillside Roman theatre (~5,000 seats) & rock-cut necropolis',
      },
      {
        label: 'Hydrology',
        value: 'Fed by cold snowmelt springs of Mount Cadmus (Honaz)',
      },
      {
        label: 'Fieldwork',
        value: 'Identified 1835 (Hamilton); first Turkish digs began 2021',
      },
      {
        label: 'Preservation',
        value: 'Protected archaeological tell near Honaz, Denizli Province',
      },
    ],
    externalSources: [
      {
        title: 'Colossae',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Colossae',
        type: 'encyclopedia',
        note: 'Historical geography of the Phrygian tell, 60/61 AD earthquake, and modern research.',
      },
      {
        title: 'Where Is Biblical Colossae?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/biblical-archaeology-sites/where-is-biblical-colossae/',
        type: 'excavation-report',
        note: 'Survey overview of the unexcavated mound and recent fieldwork in the Lycus Valley.',
      },
      {
        title: 'Colossae: A Biblical City of the Classical World',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/archaeology-today/colossae-a-biblical-city-of-classical-world/',
        type: 'reference',
        note: 'Assessment of Colossae’s epigraphy, civic identity, and New Testament background.',
      },
      {
        title: 'Colossae (Place 638811)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/638811',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for ancient Colossae.',
      },
    ],
  },

  'hierapolis-philip-martyrium': {
    keyFacts: [
      {
        label: 'Architecture',
        value: '5th-c. octagonal martyrium (62 × 62 m) + 3-aisled Tomb Church',
      },
      {
        label: 'Key Structure',
        value: 'Intact 1st-c. Roman travertine tomb enclosed inside basilica',
      },
      {
        label: 'Key Artifact',
        value: 'Byzantine pilgrim bread stamps (eulogiai) depict the shrine',
      },
      {
        label: 'Excavation',
        value: 'Italian Mission (Verzone 1957; D’Andria tomb discovery 2011)',
      },
      {
        label: 'UNESCO Status',
        value: 'UNESCO World Heritage Site #485 (Hierapolis–Pamukkale)',
      },
    ],
    externalSources: [
      {
        title: 'Hierapolis–Pamukkale',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/485/',
        type: 'unesco',
        note: 'World Heritage documentation for Hierapolis’s thermal terraces and early Christian monuments.',
      },
      {
        title: 'Hierapolis',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Hierapolis',
        type: 'encyclopedia',
        note: 'Overview of the Octagonal Martyrium, Tomb of St. Philip, Plutonium, and necropolis.',
      },
      {
        title: 'Tomb of Apostle Philip Found',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/biblical-archaeology-sites/tomb-of-apostle-philip-found/',
        type: 'excavation-report',
        note: 'Report on Francesco D’Andria’s 2011 discovery of the first-century Roman tomb inside the basilica.',
      },
      {
        title: 'Hierapolis / Pamukkale (Place 638860)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/638860',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Hierapolis.',
      },
    ],
  },

  'sardis-synagogue-church-m': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: 'Synagogue hall ~85 × 20 m (largest excavated ancient synagogue)',
      },
      {
        label: 'Script & Epigraphy',
        value: '80+ Greek & Hebrew donor inscriptions naming city councilors',
      },
      {
        label: 'Key Features',
        value: 'Twin Torah shrines, marble eagle table & geometric mosaics',
      },
      {
        label: 'Church M',
        value: '4th-c. brick apsidal chapel beside giant Temple of Artemis',
      },
      {
        label: 'UNESCO & Mission',
        value: 'UNESCO Site #1731 (2025); Harvard–Cornell Sardis Expedition',
      },
    ],
    externalSources: [
      {
        title: 'The Synagogue of Sardis',
        publisher: 'Archaeological Exploration of Sardis (Harvard & Cornell)',
        url: 'https://sardisexpedition.org/en/essays/about-synagogue',
        type: 'excavation-report',
        note: 'Official expedition essay detailing the mosaic hall, donor inscriptions, and Bath-Gymnasium setting.',
      },
      {
        title: 'Sardis and the Lydian Tumuli of Bin Tepe',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1731/',
        type: 'unesco',
        note: 'World Heritage dossier for the Lydian–Roman capital and its monumental civic ruins.',
      },
      {
        title: 'Sardis Synagogue',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Sardis_Synagogue',
        type: 'encyclopedia',
        note: 'Overview of the monumental diaspora synagogue and Byzantine merchant shops.',
      },
      {
        title: 'Sardis (Place 550867)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/550867',
        type: 'reference',
        note: 'Georeferenced ancient gazetteer entry for Sardis.',
      },
    ],
  },

  'pergamum-altar-of-zeus': {
    keyFacts: [
      {
        label: 'Altar Dimensions',
        value: '35.6 × 33.4 m marble podium with 113 m Gigantomachy frieze',
      },
      {
        label: 'Acropolis Scale',
        value: '335 m hilltop, 10,000-seat steep theatre & Temple of Trajan',
      },
      {
        label: 'Imperial Cult',
        value: 'Asia’s first provincial temple to Augustus & Roma (29 BC)',
      },
      {
        label: 'Excavation',
        value: 'Altar dug 1878–1886 (Humann & Conze); Asklepion in valley',
      },
      {
        label: 'UNESCO & Museum',
        value: 'UNESCO Site #1457; Altar in Pergamon Museum, Berlin (Pe. 1)',
      },
    ],
    externalSources: [
      {
        title: 'Pergamon and its Multi-Layered Cultural Landscape',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1457/',
        type: 'unesco',
        note: 'Official World Heritage dossier for the Acropolis, Trajaneum, Red Basilica, and Asklepion.',
      },
      {
        title: 'Pergamon Altar',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Pergamon_Altar',
        type: 'encyclopedia',
        note: 'Architectural analysis of the Great Altar frieze, excavation history, and Revelation 2:13 debates.',
      },
      {
        title: 'Ancient Pergamon',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/biblical-archaeology-sites/ancient-pergamon-2/',
        type: 'excavation-report',
        note: 'Archaeological guide to Pergamon’s acropolis temples and imperial cult context.',
      },
      {
        title: 'The Great Altar at Pergamon (Place 2604669)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/2604669',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for the Great Altar terrace on Pergamon’s acropolis.',
      },
    ],
  },

  'smyrna-roman-agora': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: '120 × 80 m plaza flanked by 161 m vaulted civic basilica',
      },
      {
        label: 'Script & Media',
        value: 'Thousands of red/black ink Greek dipinti & incised graffiti',
      },
      {
        label: 'Key Feature',
        value: 'Largest ancient Greek wall-graffiti archive in the Roman East',
      },
      {
        label: 'Dating',
        value: 'Rebuilt c. 178 AD under Marcus Aurelius over 1st-c. plan',
      },
      {
        label: 'Site Status',
        value: 'Agora Open Air Museum, İzmir; UNESCO Tentative List #6471',
      },
    ],
    externalSources: [
      {
        title: 'Agora of Smyrna',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Agora_of_Smyrna',
        type: 'encyclopedia',
        note: 'Overview of the vaulted basilica cryptoporticus, Greek wall graffiti, and 178 AD rebuilding.',
      },
      {
        title: 'Smyrna',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Smyrna',
        type: 'encyclopedia',
        note: 'Historical background on imperial cult loyalty, Mount Pagos, and Polycarp’s Smyrna.',
      },
      {
        title: 'Smyrna (Place 550771)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/550771',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Smyrna.',
      },
      {
        title: 'The Historical Port City of Izmir (Tentative List #6471)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/tentativelists/6471/',
        type: 'unesco',
        note: 'UNESCO Tentative List dossier encompassing the Roman Agora of Smyrna.',
      },
    ],
  },

  'philadelphia-st-john-basilica': {
    keyFacts: [
      {
        label: 'Standing Remains',
        value: '3 monumental stone-and-brick piers rising over 11 m high',
      },
      {
        label: 'Architecture',
        value: '6th-c. domed Byzantine basilica with traces of brick frescoes',
      },
      {
        label: 'Key Epigraphy',
        value: 'Civic inscriptions record titles “Neocaesarea” & “Flavia”',
      },
      {
        label: 'Seismic History',
        value: 'Shattered in 17 AD quake; last Byzantine Anatolian city (1390)',
      },
      {
        label: 'Location',
        value: 'In situ amid modern Alaşehir, Manisa Province, Turkey',
      },
    ],
    externalSources: [
      {
        title: 'Alaşehir (Ancient Philadelphia in Lydia)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Ala%C5%9Fehir',
        type: 'encyclopedia',
        note: 'Historical and archaeological overview of ancient Philadelphia and the Basilica of St. John.',
      },
      {
        title: 'Alaşehir — History & Ancient Philadelphia',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/place/Alasehir',
        type: 'encyclopedia',
        note: 'Concise historical profile from Attalid foundation through Roman and Byzantine eras.',
      },
      {
        title: 'Seven Churches of Asia',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Seven_churches_of_Asia',
        type: 'reference',
        note: 'Comparative overview of Revelation’s seven Asian congregations and civic allusions.',
      },
    ],
  },

  'thyatira-guild-inscriptions': {
    keyFacts: [
      {
        label: 'Epigraphic Corpus',
        value: '12+ Roman trade guilds attested on Greek marble inscriptions',
      },
      {
        label: 'Key Inscriptions',
        value: 'Honors dyers (bapheis), wool-workers & bronze-smiths (chalkeis)',
      },
      {
        label: 'Architecture',
        value: 'Porticoed Roman street & apsidal basilica at Tepe Mezarlığı',
      },
      {
        label: 'Material Trade',
        value: 'Madder-root crimson-purple dye trade (Acts 16:14; Rev 2:18)',
      },
      {
        label: 'Collections',
        value: 'Akhisar & Manisa Archaeological Museums; colonnade in situ',
      },
    ],
    externalSources: [
      {
        title: 'Thyatira',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Thyatira',
        type: 'encyclopedia',
        note: 'Overview of Thyatira’s trade-guild epigraphy, Tepe Mezarlığı ruins, and Revelation 2.',
      },
      {
        title: 'Lydia of Thyatira',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Lydia_of_Thyatira',
        type: 'encyclopedia',
        note: 'Historical context of Thyatira’s purple-dye commerce and Acts 16:14–15.',
      },
      {
        title: 'Thyateira (Place 550924)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/550924',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Thyatira.',
      },
      {
        title: 'Seven Churches of Asia',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Seven_churches_of_Asia',
        type: 'reference',
        note: 'Regional context linking Thyatira with its neighboring Roman Asian churches.',
      },
    ],
  },

  'antioch-church-st-peter': {
    keyFacts: [
      {
        label: 'Cave Dimensions',
        value: 'Rock-hewn Mt. Starius grotto: 13 m deep, 9.5 m wide, 7 m high',
      },
      {
        label: 'Key Features',
        value: '4th–5th c. mosaic floor traces, seepage basin & rear tunnel',
      },
      {
        label: 'Antioch Mosaics',
        value: '300+ Roman villa pavements excavated at Antioch & Daphne',
      },
      {
        label: 'Excavation',
        value: 'Princeton–Louvre Expedition (1932–1939); Crusader facade',
      },
      {
        label: 'Collections',
        value: 'Cave Church, Antakya; Hatay Archaeology Museum & Princeton',
      },
    ],
    externalSources: [
      {
        title: 'Church of Saint Peter (Antioch)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Church_of_Saint_Peter',
        type: 'encyclopedia',
        note: 'Architectural profile of the Mount Starius grotto, mosaic traces, and Crusader facade.',
      },
      {
        title: 'Antioch Mosaics',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Antioch_mosaics',
        type: 'encyclopedia',
        note: 'Overview of the 1932–1939 Princeton–Louvre excavations at Antioch and Daphne.',
      },
      {
        title: 'Restoring the Ancient Cave Church of St. Peter',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/news/restoring-the-ancient-cave-church-of-st-peter/',
        type: 'excavation-report',
        note: 'Conservation report on the rock-cut sanctuary in Antakya.',
      },
      {
        title: 'Antiochia / Theoupolis (Place 658381)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/658381',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Antioch on the Orontes.',
      },
    ],
  },

  'pisidian-antioch-st-paul-basilica': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: 'c. 380 AD 3-aisled basilica (~70 × 27 m) atop 1st-c. hall',
      },
      {
        label: 'Script & Language',
        value: 'Latin senatorial dedications & Greek church floor mosaics',
      },
      {
        label: 'Key Inscriptions',
        value: 'Honors Sergii Paulli clan; Bishop Optimus quotes Psalm 42:4',
      },
      {
        label: 'Roman Context',
        value: 'Augustan colony preserving Latin Res Gestae fragments',
      },
      {
        label: 'Museum & Site',
        value: 'In situ archaeological park & Yalvaç Museum, Isparta, Turkey',
      },
    ],
    externalSources: [
      {
        title: 'Antioch of Pisidia',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Antioch_of_Pisidia',
        type: 'encyclopedia',
        note: 'Overview of the Basilica of St. Paul, Temple of Augustus, and Sergius Paulus inscriptions.',
      },
      {
        title: 'Why Did Paul Go to Pisidian Antioch?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-rome/why-did-paul-go-to-pisidian-antioch/',
        type: 'excavation-report',
        note: 'Epigraphic analysis linking Proconsul Sergius Paulus of Cyprus to his family estates in Pisidian Antioch.',
      },
      {
        title: 'Antioch — Ancient City, West-Central Turkey',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/place/Antioch-ancient-city-west-central-Turkey',
        type: 'encyclopedia',
        note: 'Historical overview of Roman Colonia Caesarea Antiochia.',
      },
      {
        title: 'Antiochia / Col. Caesarea (Place 609307)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/609307',
        type: 'reference',
        note: 'Georeferenced ancient gazetteer entry for Pisidian Antioch.',
      },
    ],
  },

  'derbe-kerti-hoyuk-inscription': {
    keyFacts: [
      {
        label: 'Material & Form',
        value: 'Limestone honorific statue base dedicated in 157 AD',
      },
      {
        label: 'Script & Language',
        value: 'Koine Greek civic decree; later epitaph of Bishop Michael',
      },
      {
        label: 'Key Inscription',
        value: '“Council and People of the Claudioderbetai” (Antoninus Pius)',
      },
      {
        label: 'Excavation',
        value: 'Localized 1956 (Michael Ballance); mound digs launched 2013',
      },
      {
        label: 'Museum & Site',
        value: 'Karaman Museum, Turkey; 20 m Kerti Höyük mound in situ',
      },
    ],
    externalSources: [
      {
        title: 'Derbe',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Derbe',
        type: 'encyclopedia',
        note: 'Summary of Michael Ballance’s 1956 epigraphic discovery locating ancient Claudioderbe.',
      },
      {
        title: 'Derbe Excavations Explore Pauline Site',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/news/derbe-excavations-explore-pauline-site/',
        type: 'excavation-report',
        note: 'Field update on Turkish excavations at Kerti Höyük near Karaman.',
      },
      {
        title: 'Derbe / Claudioderbe (Place 648620)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/648620',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for the Roman Galatian frontier town.',
      },
    ],
  },

  'lystra-zoldera-tell': {
    keyFacts: [
      {
        label: 'Material & Form',
        value: 'Inscribed limestone Augustan pedestal & regional votive altars',
      },
      {
        label: 'Script & Language',
        value: 'Imperial Latin colony dedication & Lycaonian Greek altars',
      },
      {
        label: 'Key Inscription',
        value: '“COL[ONIA] IVL[IA] FELIX GEMINA LVSTRA” (honoring Augustus)',
      },
      {
        label: 'Cult Parallel',
        value: 'Nearby Sedasa altar pairs Hermes statue & “Zeus the Greatest”',
      },
      {
        label: 'Museum & Site',
        value: 'Konya Archaeological Museum; Zoldera Tell at Hatunsaray',
      },
    ],
    externalSources: [
      {
        title: 'Lystra',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Lystra',
        type: 'encyclopedia',
        note: 'Overview of Sterrett’s 1885 Latin pedestal, Zeus–Hermes epigraphy, and Zoldera Tell.',
      },
      {
        title: 'Lystra / Col. Iulia Felix Gemina (Place 648699)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/648699',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Roman colonial Lystra.',
      },
      {
        title: 'Who Were the Galatians in the Bible?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-topics/new-testament/who-were-the-galatians-in-the-bible/',
        type: 'reference',
        note: 'Historical geography of Roman Galatia’s southern cities (Antioch, Iconium, Lystra, Derbe).',
      },
    ],
  },

  'cenchreae-harbor-basilica': {
    keyFacts: [
      {
        label: 'Harbor Scale',
        value: 'Curved stone moles enclosing ~30,000 sq. m Saronic Gulf basin',
      },
      {
        label: 'Architecture',
        value: '4th–6th c. Christian basilica built over Roman Isis sanctuary',
      },
      {
        label: 'Signature Find',
        value: '100+ crated glass opus sectile wall panels preserved submerged',
      },
      {
        label: 'Submersion',
        value: 'Southern pier subsided ~2 m during 365/375 AD earthquakes',
      },
      {
        label: 'Museum & Site',
        value: 'Submerged piers in situ; glass panels in Isthmia Museum, Greece',
      },
    ],
    externalSources: [
      {
        title: 'Kechries (Ancient Cenchreae / Kenchreai)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Kechries',
        type: 'encyclopedia',
        note: 'Overview of the Chicago–Indiana harbor excavations, Isis sanctuary, and Christian basilica.',
      },
      {
        title: 'Who Was Phoebe?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/who-was-phoebe/',
        type: 'reference',
        note: 'Historical context of Cenchreae’s maritime commerce and Phoebe the deacon (Rom 16:1–2).',
      },
      {
        title: 'Kenchreai (Place 570347)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/570347',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Corinth’s eastern port.',
      },
    ],
  },

  'paphos-sergius-paulus-villa': {
    keyFacts: [
      {
        label: 'Architecture',
        value: 'Roman Forum, Odeon, Governor’s Villa & 7-aisled basilica',
      },
      {
        label: 'Script & Language',
        value: 'Greek Soloi proconsul inscription & Latin Tiber boundary stone',
      },
      {
        label: 'Key Inscription',
        value: '“In the proconsulship of Paulus” (epi Paulou anthypatou)',
      },
      {
        label: 'Early Mosaic',
        value: '4th-c. Chrysopolitissa floor quotes “I am the True Vine”',
      },
      {
        label: 'UNESCO Status',
        value: 'UNESCO World Heritage Site #79 (Paphos); Cyprus Museum',
      },
    ],
    externalSources: [
      {
        title: 'Paphos',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/79/',
        type: 'unesco',
        note: 'World Heritage dossier for Kato Paphos’s Roman administrative quarter and mosaic villas.',
      },
      {
        title: 'Nea Paphos (Ancient City)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Nea_Paphos_(ancient_city)',
        type: 'encyclopedia',
        note: 'Archaeological overview of Cyprus’s Roman provincial capital and early Christian basilica.',
      },
      {
        title: 'Sergius Paulus',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Sergius_Paulus',
        type: 'encyclopedia',
        note: 'Summary of Cypriot, Roman, and Pisidian Antioch epigraphy attesting the Sergii Paulli.',
      },
      {
        title: '(Nea) Paphos (Place 707586)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/707586',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for Nea Paphos.',
      },
    ],
  },

  'rome-vatican-necropolis-catacombs': {
    keyFacts: [
      {
        label: 'Key Monument',
        value: 'c. 160–170 AD Red Wall Aedicula centered under St. Peter’s altar',
      },
      {
        label: 'Script & Graffiti',
        value: 'Wall G plaster invocations in Greek & Latin (3rd–4th c.)',
      },
      {
        label: 'Key Inscription',
        value: '“ΠΕΤΡ[ΟΣ] ΕΝΙ” — “Peter is within” (or “Peter in peace”)',
      },
      {
        label: 'Catacombs',
        value: '19 km of galleries in St. Callixtus with earliest Western art',
      },
      {
        label: 'UNESCO & Access',
        value: 'UNESCO Site #286 (Vatican City); Vatican Scavi Office',
      },
    ],
    externalSources: [
      {
        title: 'The Vatican Necropolis (Ufficio Scavi)',
        publisher: 'Fabbrica di San Pietro, Vatican City',
        url: 'https://www.scavi.va/content/scavi/en.html',
        type: 'excavation-report',
        note: 'Official Vatican Excavations Office documentation for the mausoleum street and Trophy of Gaius.',
      },
      {
        title: 'The Catacombs of Saint Callixtus',
        publisher: 'Pontifical Commission for Sacred Archaeology',
        url: 'https://www.catacombesancallisto.it/en/index.php',
        type: 'reference',
        note: 'Official historical guide to Rome’s premier second-to-fourth-century Christian catacomb.',
      },
      {
        title: 'Vatican Necropolis',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Vatican_Necropolis',
        type: 'encyclopedia',
        note: 'Overview of the 1939–1949 excavations, Red Wall Aedicula, and Wall G epigraphy.',
      },
      {
        title: 'Vatican City',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/286/',
        type: 'unesco',
        note: 'World Heritage dossier for Vatican City and St. Peter’s Basilica.',
      },
    ],
  },

  'rylands-papyrus-p52': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Inscribed papyrus codex leaf fragment, 8.9 × 6.0 cm',
      },
      {
        label: 'Script & Language',
        value: 'Early 2nd-c. Koine Greek biblical majuscule (recto & verso)',
      },
      {
        label: 'Text Preserved',
        value: 'John 18:31–33 & 18:37–38 — Jesus’s trial before Pilate',
      },
      {
        label: 'Codex Proof',
        value: 'Writing on both faces proves early Christian bound codex use',
      },
      {
        label: 'Catalog',
        value: 'John Rylands Library, Manchester (P.Ryl. Gr. 457 / GA P52)',
      },
    ],
    externalSources: [
      {
        title: 'Greek Papyrus 457 (St. John Fragment / P52) High-Res Viewer',
        publisher: 'University of Manchester Digital Collections',
        url: 'https://www.digitalcollections.manchester.ac.uk/view/MS-GREEK-P-00457/1',
        type: 'primary-source',
        note: 'Official high-resolution recto and verso digital facsimile from the holding library.',
      },
      {
        title: 'Manuscript GA P52 Digital Images',
        publisher: 'Center for the Study of New Testament Manuscripts (CSNTM)',
        url: 'https://manuscripts.csntm.org/manuscript/View/GA_P52',
        type: 'primary-source',
        note: 'Archival paleographic viewer and manuscript metadata for P52.',
      },
      {
        title: 'Rylands Library Papyrus P52',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Rylands_Library_Papyrus_P52',
        type: 'encyclopedia',
        note: 'Full Greek transcription, C. H. Roberts’s 1935 publication, and paleographic dating debates.',
      },
      {
        title: 'Why Did Early Christians Prefer the Codex to the Bookroll?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-artifacts/artifacts-and-the-bible/early-christian-manuscripts-codex-bookroll/',
        type: 'reference',
        note: 'Scholarly context on the early Christian codex revolution illustrated by P52.',
      },
    ],
  },

  'codex-sinaiticus-st-catherine': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: '~400 surviving vellum folios (38 × 34.5 cm; originally 730+)',
      },
      {
        label: 'Script & Layout',
        value: '4-column Greek uncial scriptio continua; 3–4 skilled scribes',
      },
      {
        label: 'Contents',
        value: 'Oldest complete 27-book NT + Barn., Hermas & half of LXX',
      },
      {
        label: '1975 New Finds',
        value: '12 folios & 40 fragments uncovered in walled Sinai chamber',
      },
      {
        label: 'Holdings & UNESCO',
        value: 'British Library (Add MS 43725) & 3 partners; UNESCO #954',
      },
    ],
    externalSources: [
      {
        title: 'Manuscript GA 01 (Codex Sinaiticus) Digital Viewer',
        publisher: 'Center for the Study of New Testament Manuscripts (CSNTM)',
        url: 'https://manuscripts.csntm.org/manuscript/View/GA_01',
        type: 'primary-source',
        note: 'High-resolution archival digital photographs of the fourth-century uncial codex.',
      },
      {
        title: 'Codex Sinaiticus',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Codex_Sinaiticus',
        type: 'encyclopedia',
        note: 'Comprehensive overview of text-critical readings, scribal hands, and the 1975 New Finds.',
      },
      {
        title: 'What’s Missing from Codex Sinaiticus, the Oldest New Testament?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-topics/bible-versions-and-translations/absent-from-codex-sinaiticus-oldest-new-testament/',
        type: 'reference',
        note: 'Analysis of key textual features including Mark 16:8 and John 7:53–8:11.',
      },
      {
        title: 'Saint Catherine Area',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/954/',
        type: 'unesco',
        note: 'World Heritage dossier for St. Catherine’s Monastery where the codex survived 1,500 years.',
      },
    ],
  },

  'chester-beatty-pauline-papyri-p46': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Single-quire papyrus codex: 86 of 104 leaves (~28 × 16 cm)',
      },
      {
        label: 'Script & Language',
        value: 'Skilled c. 200 AD Koine Greek bookhand with nomina sacra',
      },
      {
        label: 'Canonical Order',
        value: 'Places Hebrews directly after Romans; Rom 16:25 at ch. 15',
      },
      {
        label: 'Contents',
        value: 'Romans, Hebrews, 1–2 Cor, Eph, Gal, Phil, Col & 1 Thess',
      },
      {
        label: 'Collections',
        value: 'Chester Beatty, Dublin (56 leaves, BP II) & U. Michigan (30)',
      },
    ],
    externalSources: [
      {
        title: 'Manuscript GA P46 (Chester Beatty II) Digital Viewer',
        publisher: 'Center for the Study of New Testament Manuscripts (CSNTM)',
        url: 'https://manuscripts.csntm.org/manuscript/View/GA_P46',
        type: 'primary-source',
        note: 'High-resolution archival digital photographs of the c. 200 AD Pauline papyrus codex.',
      },
      {
        title: 'Western Collections (Biblical Papyri)',
        publisher: 'Chester Beatty, Dublin',
        url: 'https://chesterbeatty.ie/collections/western-collections/',
        type: 'museum',
        note: 'Official curatorial portal for Dublin’s Chester Beatty Biblical Papyri (P45, P46, P47).',
      },
      {
        title: 'Papyrology Collection (Including 30 Leaves of P46)',
        publisher: 'University of Michigan Library',
        url: 'https://www.lib.umich.edu/collections/collecting-areas/special-collections-and-archives/papyrology-collection',
        type: 'museum',
        note: 'Holding repository for the 30 Michigan leaves of P.Mich. Inv. 6238 (GA P46).',
      },
      {
        title: 'Papyrus 46',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Papyrus_46',
        type: 'encyclopedia',
        note: 'Detailed breakdown of codex quire structure, textual variants, and paleographic dating.',
      },
    ],
  },

  // =========================================================================
  // SECOND TEMPLE & GOSPELS (31–43)
  // =========================================================================
  'caesarea-pilate-stone': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Carved limestone block, 82 × 65 × 20 cm (4 lines surviving)',
      },
      {
        label: 'Script & Language',
        value: 'Roman imperial Latin capitals (dated 26–36 AD)',
      },
      {
        label: 'Key Inscription',
        value: '“[PO]NTIVS PILATVS / [PRAEF]ECTVS IVDA[EAE]” — Tiberieum',
      },
      {
        label: 'Excavation',
        value: 'Found 1961 reused face-down in 4th-c. theatre staircase (Frova)',
      },
      {
        label: 'Museum',
        value: 'Israel Museum, Jerusalem (replica in situ at Caesarea)',
      },
    ],
    externalSources: [
      {
        title: 'Pilate Stone',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Pilate_stone',
        type: 'encyclopedia',
        note: 'Full Latin text, epigraphic reconstruction, and analysis of Pilate’s Prefect rank.',
      },
      {
        title: 'Archaeology of the Land of Israel Wing',
        publisher: 'The Israel Museum, Jerusalem',
        url: 'https://www.imj.org.il/en/wings/archaeology/archaeology-land-israel',
        type: 'museum',
        note: 'Holding institution exhibiting the original Caesarea Pilate limestone block.',
      },
      {
        title: '30 People in the New Testament Confirmed Archaeologically',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/people-cultures-in-the-bible/people-in-the-bible/new-testament-political-figures-the-evidence/',
        type: 'reference',
        note: 'Overview of the Pilate Stone and Herodium Pilate ring in Roman Judean epigraphy.',
      },
      {
        title: 'Stratonos Pyrgos / Caesarea (Place 678401)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/678401',
        type: 'reference',
        note: 'Georeferenced ancient gazetteer record for Caesarea Maritima.',
      },
    ],
  },

  'jerusalem-caiaphas-ossuary': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Ornate soft-limestone bone box (~74 × 29 × 37 cm), vaulted lid',
      },
      {
        label: 'Script & Language',
        value: 'Cursive Jewish Aramaic scratched twice on end & back face',
      },
      {
        label: 'Key Inscription',
        value: '“Yehosef bar Qafa / Qayafa” — “Joseph, son of Caiaphas”',
      },
      {
        label: 'Excavation',
        value: '1990 Peace Forest sealed kokhim cave; 42/43 AD Agrippa I coin',
      },
      {
        label: 'Museum',
        value: 'Israel Museum, Jerusalem (excavated by Zvi Greenhut, IAA)',
      },
    ],
    externalSources: [
      {
        title: 'Caiaphas Ossuary',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Caiaphas_ossuary',
        type: 'encyclopedia',
        note: 'Overview of the 1990 Peace Forest tomb, Aramaic inscriptions, and Josephus parallels.',
      },
      {
        title: 'Archaeology of the Land of Israel Wing',
        publisher: 'The Israel Museum, Jerusalem',
        url: 'https://www.imj.org.il/en/wings/archaeology/archaeology-land-israel',
        type: 'museum',
        note: 'Museum wing housing the ornate Second Temple Caiaphas family ossuary.',
      },
      {
        title: '53 People in the Bible Confirmed Archaeologically',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/people-cultures-in-the-bible/people-in-the-bible/50-people-in-the-bible-confirmed-archaeologically/',
        type: 'reference',
        note: 'Scholarly review of epigraphic identifications including High Priest Joseph Caiaphas.',
      },
      {
        title: 'Ierusalem / Hierosolyma (Place 687928)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/687928',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Second Temple Jerusalem.',
      },
    ],
  },

  'jerusalem-pool-of-siloam': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: 'Trapezoidal stepped basin ~50–68 m wide (~5,000 sq. m est.)',
      },
      {
        label: 'Architecture',
        value: '3 tiers of 5 limestone steps & landings around ashlar rim',
      },
      {
        label: 'Water Source',
        value: 'Fed directly by Gihon Spring via 533 m Hezekiah’s Tunnel',
      },
      {
        label: 'Dating Evidence',
        value: 'Hasmonean & First Revolt coins (66–70 AD) sealed in strata',
      },
      {
        label: 'Site Status',
        value: 'In situ, City of David Archaeological Park (dug 2004, 2023+)',
      },
    ],
    externalSources: [
      {
        title: 'Pool of Siloam',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Pool_of_Siloam',
        type: 'encyclopedia',
        note: 'Archaeological overview of the 2004 Second Temple stepped pool and Pilgrimage Road.',
      },
      {
        title: 'The Siloam Pool: Where Jesus Healed the Blind Man',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/biblical-archaeology-sites/the-siloam-pool-where-jesus-healed-the-blind-man/',
        type: 'excavation-report',
        note: 'Report on Ronny Reich and Eli Shukron’s discovery and numismatic dating.',
      },
      {
        title: 'City of David Archaeological Park',
        publisher: 'City of David, Jerusalem',
        url: 'https://www.cityofdavid.org.il/en/',
        type: 'excavation-report',
        note: 'Official heritage portal covering the Pool of Siloam and Herodian Stepped Street.',
      },
      {
        title: 'Ierusalem / Hierosolyma (Place 687928)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/687928',
        type: 'reference',
        note: 'Ancient gazetteer entry for Jerusalem.',
      },
    ],
  },

  'jerusalem-pool-of-bethesda': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: 'Twin rock-cut basins totaling ~5,000 sq. m, up to 13 m deep',
      },
      {
        label: 'Architecture',
        value: '4 perimeter colonnades + 5th portico atop central dam wall',
      },
      {
        label: 'Scroll Parallel',
        value: 'Dead Sea Copper Scroll (3Q15) names it “Beit Eshdatayin”',
      },
      {
        label: 'Hydraulic Design',
        value: 'Dam sluice channeled upper rainwater into lower immersion pool',
      },
      {
        label: 'UNESCO Status',
        value: 'In situ at St. Anne’s Compound; UNESCO Old City #148',
      },
    ],
    externalSources: [
      {
        title: 'Pool of Bethesda',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Pool_of_Bethesda',
        type: 'encyclopedia',
        note: 'Overview of the dual-basin design solving John 5:2’s “five porticoes” puzzle.',
      },
      {
        title: 'The Bethesda Pool, Site of One of Jesus’ Miracles',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/jerusalem/the-bethesda-pool-site-of-one-of-jesus-miracles/',
        type: 'excavation-report',
        note: 'Archaeological analysis of the Bezetha pools, sluice gate, and Roman healing grottoes.',
      },
      {
        title: 'Old City of Jerusalem and its Walls',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/148/',
        type: 'unesco',
        note: 'World Heritage dossier covering the Old City’s ancient hydraulic and religious heritage.',
      },
      {
        title: 'Ierusalem / Hierosolyma (Place 687928)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/687928',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Jerusalem.',
      },
    ],
  },

  'jerusalem-temple-warning-inscription': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Carved limestone block, 60 × 90 × 39 cm; 7 lines once red',
      },
      {
        label: 'Script & Language',
        value: 'Monumental Herodian Koine Greek (c. 20 BC – 70 AD)',
      },
      {
        label: 'Key Inscription',
        value: '“No foreigner [allogenēs] is to enter within the balustrade...”',
      },
      {
        label: 'Two Survivors',
        value: 'Complete slab found 1871 (Clermont-Ganneau); fragment 1935',
      },
      {
        label: 'Museums',
        value: 'Istanbul Archaeological Museums & Israel Museum, Jerusalem',
      },
    ],
    externalSources: [
      {
        title: 'Temple Warning Inscription',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Temple_Warning_inscription',
        type: 'encyclopedia',
        note: 'Full Greek transcription, translation, and parallels in Josephus and Acts 21.',
      },
      {
        title: 'Istanbul Archaeological Museums',
        publisher: 'Republic of Türkiye Ministry of Culture and Tourism',
        url: 'https://muze.gov.tr/muze-detay?SectionId=IAR01&DistId=IAR',
        type: 'museum',
        note: 'Official portal of the museum housing the complete 1871 Temple balustrade slab.',
      },
      {
        title: 'Archaeology of the Land of Israel Wing',
        publisher: 'The Israel Museum, Jerusalem',
        url: 'https://www.imj.org.il/en/wings/archaeology/archaeology-land-israel',
        type: 'museum',
        note: 'Holding museum for the 1935 fragmentary Temple Warning slab retaining red paint traces.',
      },
      {
        title: 'Old City of Jerusalem and its Walls',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/148/',
        type: 'unesco',
        note: 'World Heritage dossier for the Temple Mount and historic Jerusalem.',
      },
    ],
  },

  'jerusalem-holy-sepulchre-quarry': {
    keyFacts: [
      {
        label: 'Quarry & Rock',
        value: 'Iron Age–1st c. Meleke limestone quarry; 4.5 m Golgotha spur',
      },
      {
        label: '1st-c. Tombs',
        value: 'Rock-cut Jewish kokhim niches carved in western quarry cliff',
      },
      {
        label: 'Scientific Dating',
        value: '2016 OSL mortar test on tomb shelf returned c. 345 AD',
      },
      {
        label: 'Urban Context',
        value: 'Outside Second Wall in 30/33 AD; Hadrianic temple fill 135 AD',
      },
      {
        label: 'UNESCO Status',
        value: 'Old City of Jerusalem World Heritage Site #148',
      },
    ],
    externalSources: [
      {
        title: 'Church of the Holy Sepulchre',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Church_of_the_Holy_Sepulchre',
        type: 'encyclopedia',
        note: 'Stratigraphic overview of the first-century quarry, kokhim tombs, and 2016 Edicule study.',
      },
      {
        title: 'Investigating the Church of the Holy Sepulchre',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/jerusalem/investigating-the-church-of-the-holy-sepulchre/',
        type: 'excavation-report',
        note: 'Archaeological assessment of Golgotha, the Second Wall line, and tomb typology.',
      },
      {
        title: 'Church of the Holy Sepulchre',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/place/Church-of-the-Holy-Sepulchre',
        type: 'encyclopedia',
        note: 'Architectural and historical synthesis from Constantine’s basilica to modern conservation.',
      },
      {
        title: 'Old City of Jerusalem and its Walls',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/148/',
        type: 'unesco',
        note: 'World Heritage documentation for Jerusalem’s Christian Quarter and historic monuments.',
      },
    ],
  },

  'magdala-first-century-synagogue': {
    keyFacts: [
      {
        label: 'Synagogue Size',
        value: '120 sq. m basalt hall with Pompeian-style frescoes & benches',
      },
      {
        label: 'Magdala Stone',
        value: 'Carved limestone block (~60 × 50 × 40 cm), pre-70 AD menorah',
      },
      {
        label: 'Iconography',
        value: '7-branched Temple menorah, colonnades & merkabah wheels',
      },
      {
        label: 'Excavation',
        value: '1st synagogue found 2009 (IAA); 2nd 1st-c. hall found 2021',
      },
      {
        label: 'Site & Curator',
        value: 'In situ, Magdala Archaeological Park; original Stone with IAA',
      },
    ],
    externalSources: [
      {
        title: 'Magdala Archaeological Park & First-Century Synagogue',
        publisher: 'Magdala Center',
        url: 'https://www.magdala.org/',
        type: 'excavation-report',
        note: 'Official site portal presenting the excavated synagogue, miqva’ot, and Magdala Stone replica.',
      },
      {
        title: 'Magdala Stone',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Magdala_stone',
        type: 'encyclopedia',
        note: 'Iconographic analysis of the earliest carved relief of the Jerusalem Temple menorah.',
      },
      {
        title: 'Synagogues Jesus and Mary Magdalene Knew',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/people-cultures-in-the-bible/jesus-historical-jesus/synagogues-jesus-and-mary-magdalene-knew/',
        type: 'excavation-report',
        note: 'Field summary of Magdala’s two pre-70 AD Galilean synagogues.',
      },
      {
        title: 'Magdala / Taricheai (Place 678272)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/678272',
        type: 'reference',
        note: 'Georeferenced ancient gazetteer record for Magdala on the Sea of Galilee.',
      },
    ],
  },

  'sea-of-galilee-ancient-boat': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: '8.27 m long × 2.3 m wide × 1.2 m deep; carries ~13–15',
      },
      {
        label: 'Timber & Joinery',
        value: '12 wood species (mostly cedar planks, oak frames), mortised',
      },
      {
        label: 'Dating',
        value: 'Radiocarbon 40 BC ± 80 yrs; 1st-c. cooking pot & lamp beside',
      },
      {
        label: 'Conservation',
        value: '11-day 1986 drought salvage; 9-year heated PEG wax bath',
      },
      {
        label: 'Museum',
        value: 'Yigal Allon Centre, Kibbutz Ginosar, Sea of Galilee',
      },
    ],
    externalSources: [
      {
        title: 'The Yigal Allon Centre (Ancient Galilee Boat Exhibition)',
        publisher: 'Yigal Allon Centre, Ginosar',
        url: 'https://www.yigal-allon-centre.org.il/en/',
        type: 'museum',
        note: 'Official museum displaying the conserved first-century Kinneret fishing hull.',
      },
      {
        title: 'Sea of Galilee Boat',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Sea_of_Galilee_Boat',
        type: 'encyclopedia',
        note: 'Detailed summary of Wachsmann’s excavation, timber analysis, and PEG conservation.',
      },
      {
        title: 'Sea of Galilee',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/place/Sea-of-Galilee',
        type: 'encyclopedia',
        note: 'Geographical and historical overview of the Kinneret basin and its ancient fishing towns.',
      },
      {
        title: 'Tiberiadis Mare / Gennesar Lacus (Place 678430)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/678430',
        type: 'reference',
        note: 'Ancient gazetteer entry for Lake Gennesaret / Sea of Galilee.',
      },
    ],
  },

  'qumran-dead-sea-scrolls': {
    keyFacts: [
      {
        label: 'Corpus Size',
        value: '~972 scrolls (~230 biblical) across 11 Judean Desert caves',
      },
      {
        label: 'Flagship Scroll',
        value: 'Great Isaiah Scroll (1QIsaᵃ): 7.34 m parchment, all 66 chs.',
      },
      {
        label: 'Scripts & Media',
        value: 'Square Hebrew, Paleo-Hebrew, Aramaic & Greek on skin/papyrus',
      },
      {
        label: 'Dating Range',
        value: 'c. 250 BC – 68 AD (~1,000 yrs older than Masoretic codices)',
      },
      {
        label: 'Collections',
        value: 'Shrine of the Book (Israel Museum) & IAA Digital Library',
      },
    ],
    externalSources: [
      {
        title: 'The Leon Levy Dead Sea Scrolls Digital Library',
        publisher: 'Israel Antiquities Authority',
        url: 'https://www.deadseascrolls.org.il/',
        type: 'primary-source',
        note: 'High-resolution multispectral imaging archive of thousands of Dead Sea Scroll fragments.',
      },
      {
        title: 'Dead Sea Scrolls',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Dead_Sea_Scrolls',
        type: 'encyclopedia',
        note: 'Comprehensive overview of cave inventories, biblical textual families, and Qumran scholarship.',
      },
      {
        title: 'Qumran National Park',
        publisher: 'Israel Nature and Parks Authority',
        url: 'https://www.parks.org.il/en/reserve-park/qumran-park/',
        type: 'reference',
        note: 'Official site guide to Khirbet Qumran’s scriptorium, miqva’ot, and adjacent scroll caves.',
      },
      {
        title: 'Qumran (Place 688011)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/688011',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Khirbet Qumran.',
      },
    ],
  },

  'nazareth-inscription-courtyard-house': {
    keyFacts: [
      {
        label: '1st-c. Dwelling',
        value: 'Rock-cut 2-room limestone courtyard home + cistern (IAA 2009)',
      },
      {
        label: 'Tablet Material',
        value: 'White Kos-island marble slab, 60 × 37.5 cm (22 Greek lines)',
      },
      {
        label: 'Key Inscription',
        value: '“Ordinance of Caesar” decreeing death for tomb violation',
      },
      {
        label: 'Isotope Study',
        value: '2020 marble isotope analysis traced stone to Kos (c. 20 BC)',
      },
      {
        label: 'Locations',
        value: 'Houses in situ in Nazareth; slab in BnF Cabinet des Médailles',
      },
    ],
    externalSources: [
      {
        title: 'Nazareth Inscription',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Nazareth_Inscription',
        type: 'encyclopedia',
        note: 'Full Greek text, translation, and summary of the 2020 marble stable-isotope study.',
      },
      {
        title: 'SEG 8:13 — Ordinance of Caesar (Nazareth Edict)',
        publisher: 'Searchable Greek Inscriptions (Packard Humanities Institute)',
        url: 'https://epigraphy.packhum.org/text/319257',
        type: 'primary-source',
        note: 'Standard scholarly Greek epigraphic text of the 22-line imperial rescript.',
      },
      {
        title: 'Exploring Jesus’s Hometown',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/exploring-jesuss-hometown/',
        type: 'excavation-report',
        note: 'Field summary of first-century Nazareth courtyard dwellings, stone vessels, and tombs.',
      },
      {
        title: 'Bibliothèque nationale de France (BnF)',
        publisher: 'Bibliothèque nationale de France, Paris',
        url: 'https://www.bnf.fr/en',
        type: 'museum',
        note: 'National institution housing the historic Fröhner collection in Paris.',
      },
    ],
  },

  'bethlehem-nativity-mosaics': {
    keyFacts: [
      {
        label: 'Mosaic Floors',
        value: 'c. 333 AD polychrome Constantinian tesserae 70 cm below nave',
      },
      {
        label: 'Key Inscription',
        value: 'Greek acrostic “ΙΧΘΥΣ” (“Fish”) framed in vine & knot panels',
      },
      {
        label: 'Architecture',
        value: 'Constantine’s octagonal shrine rebuilt by Justinian (6th c.)',
      },
      {
        label: 'Conservation',
        value: 'Mosaics exposed 1934 (Harvey); major restoration 2013–2020',
      },
      {
        label: 'UNESCO Status',
        value: 'UNESCO World Heritage Site #1433 (inscribed 2012)',
      },
    ],
    externalSources: [
      {
        title: 'Birthplace of Jesus: Church of the Nativity and the Pilgrimage Route, Bethlehem',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1433/',
        type: 'unesco',
        note: 'Official World Heritage dossier detailing the fourth-century mosaics and sixth-century basilica.',
      },
      {
        title: 'Church of the Nativity',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Church_of_the_Nativity',
        type: 'encyclopedia',
        note: 'Architectural history of the Constantinian octagon, Justinianic nave, and Grotto.',
      },
      {
        title: 'Church of the Nativity',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/place/Church-of-the-Nativity',
        type: 'encyclopedia',
        note: 'Historical overview from early patristic testimony to recent mosaic conservation.',
      },
      {
        title: 'Church of the Nativity (Place 211190325)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/211190325',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Bethlehem’s Nativity complex.',
      },
    ],
  },

  'sychar-jacobs-well-gerizim': {
    keyFacts: [
      {
        label: 'Well Dimensions',
        value: 'Hand-hewn limestone shaft ~35–41 m deep tapping live spring',
      },
      {
        label: 'Temple Precinct',
        value: '98 × 96 m fortified summit sanctuary (c. 450–110 BC)',
      },
      {
        label: 'Epigraphy',
        value: '~400 Hebrew, Aramaic & Greek votives naming “YHWH” & “El”',
      },
      {
        label: 'Destruction',
        value: 'Scorched ash strata confirm 112–110 BC razing by Hyrcanus',
      },
      {
        label: 'Site & Heritage',
        value: 'Mt. Gerizim Park; UNESCO Tentative List #5706',
      },
    ],
    externalSources: [
      {
        title: 'Mount Gerizim Archaeological Site',
        publisher: 'Israel Nature and Parks Authority',
        url: 'https://www.parks.org.il/en/reserve-park/mount-gerizim/',
        type: 'reference',
        note: 'Official site guide to the excavated Persian- and Hellenistic-era Samaritan temple precinct.',
      },
      {
        title: 'Mount Gerizim',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Mount_Gerizim',
        type: 'encyclopedia',
        note: 'Overview of Yitzhak Magen’s excavations, votive inscriptions, and Samaritan heritage.',
      },
      {
        title: 'Jacob’s Well',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Jacob%27s_Well',
        type: 'encyclopedia',
        note: 'Physical dimensions, hydrology, and continuous pilgrim testimony since 333 AD.',
      },
      {
        title: 'The Samaritan Schism',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/daily-life-and-practice/the-samaritan-schism/',
        type: 'excavation-report',
        note: 'Archaeological background on Mount Gerizim’s sanctuary and the Jewish–Samaritan rift of John 4.',
      },
    ],
  },

  'caesarea-herodian-harbor-theatre': {
    keyFacts: [
      {
        label: 'Harbor Scale',
        value: '20-hectare deep basin built with sunken pozzolana caissons',
      },
      {
        label: 'Civic Complex',
        value: 'Promontory Palace (“Praetorium”), 250 m circus & 4,000-seat theatre',
      },
      {
        label: 'Engineering',
        value: 'Hydraulic volcanic concrete imported from Puteoli, Italy',
      },
      {
        label: 'Excavation',
        value: 'Land digs 1959–1964; underwater CAHEP excavations since 1978',
      },
      {
        label: 'Site & Heritage',
        value: 'Caesarea National Park; UNESCO Tentative List #1480',
      },
    ],
    externalSources: [
      {
        title: 'Caesarea National Park',
        publisher: 'Israel Nature and Parks Authority',
        url: 'https://www.parks.org.il/en/reserve-park/caesarea-national-park/',
        type: 'reference',
        note: 'Official heritage portal for Herod’s Promontory Palace, theatre, hippodrome, and harbor.',
      },
      {
        title: 'Caesarea Maritima',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Caesarea_Maritima',
        type: 'encyclopedia',
        note: 'Comprehensive summary of Sebastos Harbor engineering, Praetorium, and Acts 10–26.',
      },
      {
        title: 'Caesarea — Ancient City, Israel',
        publisher: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/place/Caesarea',
        type: 'encyclopedia',
        note: 'Historical overview from Herod the Great’s foundation through Eusebius’s library.',
      },
      {
        title: 'Stratonos Pyrgos / Caesarea (Place 678401)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/678401',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Caesarea Maritima.',
      },
    ],
  },

  // =========================================================================
  // OLD TESTAMENT FOUNDATIONAL ARCHAEOLOGY (44–54)
  // =========================================================================
  'tel-dan-house-of-david-stele': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: '3 black basalt fragments (main piece 32 × 22 cm, 13 lines)',
      },
      {
        label: 'Script & Language',
        value: '9th-c. BC Old Aramaic alphabet with word-divider dots',
      },
      {
        label: 'Key Inscription',
        value: '“bytdwd” (“House of David”) & “mlk yśr’l” (“King of Israel”)',
      },
      {
        label: 'Excavation',
        value: 'Found 1993–1994 reused in outer gate wall (Biran & Cook)',
      },
      {
        label: 'Museum & Site',
        value: 'Israel Museum, Jerusalem; Tel Dan Nature Reserve in situ',
      },
    ],
    externalSources: [
      {
        title: 'Tel Dan Stele',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Tel_Dan_stele',
        type: 'encyclopedia',
        note: 'Full Aramaic transcription, translation, and historical attribution to King Hazael.',
      },
      {
        title: 'The Tel Dan Inscription: The First Historical Evidence of King David',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-artifacts/inscriptions/the-tel-dan-inscription-the-first-historical-evidence-of-the-king-david-bible-story/',
        type: 'excavation-report',
        note: 'Discovery account and epigraphic breakdown of Fragments A, B1, and B2.',
      },
      {
        title: 'Tel Dan Nature Reserve',
        publisher: 'Israel Nature and Parks Authority',
        url: 'https://www.parks.org.il/en/reserve-park/tel-dan-nature-reserve/',
        type: 'reference',
        note: 'Official site guide to the outer gate complex, Israelite bamah, and Canaanite arch.',
      },
      {
        title: 'Dan (Place 678109)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/678109',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Tel Dan (ancient Laish).',
      },
    ],
  },

  'hezekiahs-tunnel-siloam-inscription': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: '533 m S-shaped bedrock tunnel (0.06% slope); slab 66 × 38 cm',
      },
      {
        label: 'Script & Language',
        value: 'Classical 8th-c. BC Paleo-Hebrew (6 incised lines; KAI 189)',
      },
      {
        label: 'Key Inscription',
        value: '“Pickaxe against pickaxe, and the waters flowed 1,200 cubits”',
      },
      {
        label: 'Scientific Dating',
        value: '2003 radiocarbon & U-Th stalactite tests confirm c. 700 BC',
      },
      {
        label: 'Locations',
        value: 'Tunnel in situ (City of David); tablet in Istanbul Museums',
      },
    ],
    externalSources: [
      {
        title: 'Siloam Inscription (KAI 189)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Siloam_inscription',
        type: 'encyclopedia',
        note: 'Full Paleo-Hebrew text, translation, and 1880 discovery history.',
      },
      {
        title: 'Siloam Tunnel (Hezekiah’s Tunnel)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Siloam_tunnel',
        type: 'encyclopedia',
        note: 'Engineering survey, opposing pickaxe junction, and 2003 radiometric dating.',
      },
      {
        title: 'Istanbul Archaeological Museums',
        publisher: 'Republic of Türkiye Ministry of Culture and Tourism',
        url: 'https://muze.gov.tr/muze-detay?SectionId=IAR01&DistId=IAR',
        type: 'museum',
        note: 'Holding museum of the original chiselled Siloam limestone tablet.',
      },
      {
        title: 'City of David Archaeological Park',
        publisher: 'City of David, Jerusalem',
        url: 'https://www.cityofdavid.org.il/en/',
        type: 'excavation-report',
        note: 'Official visitor and archaeological portal for the Gihon Spring and Hezekiah’s Tunnel.',
      },
    ],
  },

  'ketef-hinnom-silver-scrolls': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: '99% pure rolled silver plaques: 97 × 27 mm & 39 × 11 mm',
      },
      {
        label: 'Script & Language',
        value: 'Micro-incised late First Temple Paleo-Hebrew (c. 600 BC)',
      },
      {
        label: 'Key Inscription',
        value: '“May YHWH bless you and keep you...” (Num 6:24–26)',
      },
      {
        label: 'Excavation',
        value: 'Found 1979 in Cave 24 Repository 25; micro-imaged 2004',
      },
      {
        label: 'Museum Inventory',
        value: 'Israel Museum, Jerusalem (IMJ 198069-0)',
      },
    ],
    externalSources: [
      {
        title: 'Ketef Hinnom Silver Amulet Collection Record (IMJ 198069-0)',
        publisher: 'The Israel Museum, Jerusalem',
        url: 'https://www.imj.org.il/en/collections/198069-0',
        type: 'museum',
        note: 'Official Israel Museum collection record for the pre-exilic Priestly Blessing silver scroll.',
      },
      {
        title: 'Ketef Hinnom Scrolls',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Ketef_Hinnom_scrolls',
        type: 'encyclopedia',
        note: 'Full paleographic transcription, Numbers 6:24–26 comparison, and 2004 imaging results.',
      },
      {
        title: 'Miniature Writing on Ancient Amulets (Ketef Hinnom)',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-artifacts/inscriptions/miniature-writing-ancient-amulets-ketef-hinnom/',
        type: 'excavation-report',
        note: 'Overview of Gabriel Barkay’s discovery and West Semitic Research high-res imaging.',
      },
      {
        title: 'Ierusalem / Hierosolyma (Place 687928)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/687928',
        type: 'reference',
        note: 'Ancient gazetteer record for Jerusalem and its First Temple burial slopes.',
      },
    ],
  },

  'mesha-stele-moabite-stone': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Black basalt victory stele, 124 × 71 × 45 cm (34 lines)',
      },
      {
        label: 'Script & Language',
        value: '9th-c. BC Moabite in Canaanite Paleo-Hebrew script (c. 840 BC)',
      },
      {
        label: 'Key Inscription',
        value: 'Names “Omri, king of Israel,” “Gad” & “vessels of YHWH”',
      },
      {
        label: 'Restoration',
        value: 'Shattered 1869; 2/3 rejoined via Clermont-Ganneau squeeze',
      },
      {
        label: 'Museum Inventory',
        value: 'Musée du Louvre, Paris (AO 5066, Near Eastern Antiquities)',
      },
    ],
    externalSources: [
      {
        title: 'Stèle de Mesha (AO 5066)',
        publisher: 'Musée du Louvre Collections',
        url: 'https://collections.louvre.fr/en/ark:/53355/cl010120339',
        type: 'museum',
        note: 'Official Louvre curatorial catalog entry with provenance, dimensions, and high-res photography.',
      },
      {
        title: 'Mesha Stele',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Mesha_Stele',
        type: 'encyclopedia',
        note: 'Complete 34-line translation, historical commentary on 2 Kings 3, and 2019 Line 31 imaging.',
      },
      {
        title: 'What Does the Mesha Stele Say?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-artifacts/inscriptions/what-does-the-mesha-stele-say/',
        type: 'excavation-report',
        note: 'Epigraphic guide to the Moabite royal monument and its biblical parallels.',
      },
      {
        title: 'The Stela of Mesha (ANET 320 Translation)',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/sources/content/anet/320-the-stela-of-mesha/',
        type: 'primary-source',
        note: 'Annotated English translation of King Mesha’s complete Moabite inscription.',
      },
    ],
  },

  'cyrus-cylinder-babylon': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Baked clay barrel cylinder, 22.5 × 10 cm (45 cuneiform lines)',
      },
      {
        label: 'Script & Language',
        value: 'Neo-Babylonian Akkadian cuneiform (dated 539–538 BC)',
      },
      {
        label: 'Key Inscription',
        value: '“I returned the images of the gods... & their inhabitants”',
      },
      {
        label: 'Excavation',
        value: 'Unearthed 1879 in Esagila (Marduk Temple) by Hormuzd Rassam',
      },
      {
        label: 'Museum Inventory',
        value: 'British Museum, London (BM 90920 / Reg. 1880,0617.1941)',
      },
    ],
    externalSources: [
      {
        title: 'The Cyrus Cylinder (BM 90920 / Reg. 1880,0617.1941)',
        publisher: 'The British Museum',
        url: 'https://www.britishmuseum.org/collection/object/W_1880-0617-1941',
        type: 'museum',
        note: 'Official British Museum object record with full curatorial commentary and translation.',
      },
      {
        title: 'Cyrus Cylinder',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Cyrus_Cylinder',
        type: 'encyclopedia',
        note: 'Overview of the Akkadian text, Esagila context, and relationship to Ezra 1 and 6.',
      },
      {
        title: 'The Cyrus Cylinder',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-near-eastern-world/the-cyrus-cylinder/',
        type: 'reference',
        note: 'Historical assessment of Persian repatriation policy and the return from Babylonian exile.',
      },
      {
        title: 'Babylon',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/278/',
        type: 'unesco',
        note: 'World Heritage dossier for ancient Babylon including the Esagila sanctuary precinct.',
      },
    ],
  },

  'lachish-reliefs-and-letters': {
    keyFacts: [
      {
        label: 'Reliefs & Ramp',
        value: '12 Nineveh gypsum panels; 19,000-ton Assyrian siege ramp',
      },
      {
        label: 'Ostraca & Script',
        value: '21 Paleo-Hebrew carbon-ink pottery letters (588–586 BC)',
      },
      {
        label: 'Key Inscription',
        value: 'Letter IV: “Watching for Lachish signals... cannot see Azekah”',
      },
      {
        label: 'Excavation',
        value: 'Layard (1849), Starkey (1935–1938), Ussishkin (1973–1994)',
      },
      {
        label: 'Museums & Park',
        value: 'British Museum Room 10b (1856,0909.14) & Tel Lachish Park',
      },
    ],
    externalSources: [
      {
        title: 'Lachish Siege Wall Relief Panel (Reg. 1856,0909.14)',
        publisher: 'The British Museum',
        url: 'https://www.britishmuseum.org/collection/object/W_1856-0909-14',
        type: 'museum',
        note: 'Official British Museum record from Sennacherib’s Room XXXVI Lachish siege panorama.',
      },
      {
        title: 'Lachish Reliefs',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Lachish_reliefs',
        type: 'encyclopedia',
        note: 'Detailed analysis of the twelve limestone palace panels from Nineveh.',
      },
      {
        title: 'Sennacherib’s Siege of Lachish',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/biblical-archaeology-places/sennacheribs-siege-of-lachish/',
        type: 'excavation-report',
        note: 'Field synthesis of the siege ramp, Judean counter-ramp, and Level III destruction.',
      },
      {
        title: 'Tel Lachish National Park',
        publisher: 'Israel Nature and Parks Authority',
        url: 'https://www.parks.org.il/en/reserve-park/tel-lachish-national-park/',
        type: 'reference',
        note: 'Official park guide to the intact Assyrian siege ramp and double city gatehouse.',
      },
    ],
  },

  'jericho-tell-es-sultan': {
    keyFacts: [
      {
        label: 'Fortifications',
        value: '4–5 m stone cyclopean revetment supporting mudbrick rampart',
      },
      {
        label: 'Destruction Layer',
        value: '1 m ash stratum, tumbled red bricks & charred grain jars',
      },
      {
        label: 'Neolithic Tower',
        value: '8.5 m Pre-Pottery Neolithic stone watchtower (c. 8000 BC)',
      },
      {
        label: 'Chronology Debate',
        value: 'Kenyon & 1995 C-14 date City IV burn c. 1550 BC (vs. 1400 BC)',
      },
      {
        label: 'UNESCO Status',
        value: 'UNESCO World Heritage Site #1687 (inscribed 2023)',
      },
    ],
    externalSources: [
      {
        title: 'Ancient Jericho / Tell es-Sultan',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1687/',
        type: 'unesco',
        note: 'World Heritage dossier for the Neolithic and Bronze Age tell in the Jordan Valley.',
      },
      {
        title: 'Tell es-Sultan',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Tell_es-Sultan',
        type: 'encyclopedia',
        note: 'Stratigraphic history from Garstang and Kenyon through modern Italian–Palestinian digs.',
      },
      {
        title: 'Jericho Named UNESCO World Heritage Site',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/archaeology-today/jericho-named-unesco-world-heritage-site/',
        type: 'excavation-report',
        note: 'Overview of the Bronze Age fortifications, radiocarbon evidence, and heritage inscription.',
      },
      {
        title: 'Jericho (Place 687917)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/687917',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Tell es-Sultan.',
      },
    ],
  },

  'megiddo-hazor-solomonic-gates': {
    keyFacts: [
      {
        label: 'Gate Blueprint',
        value: 'Matching 6-chambered ashlar gates (~20 × 17 m) at all 3 tels',
      },
      {
        label: 'Water Engineering',
        value: 'Megiddo 35 m rock shaft + 70 m tunnel; Hazor 45 m water pit',
      },
      {
        label: 'Stratigraphy',
        value: '26 occupation layers at Megiddo; Shoshenq I stele (c. 925 BC)',
      },
      {
        label: 'Dating Debate',
        value: '10th-c. BC Solomonic (1 Kgs 9:15) vs. 9th-c. Omride chronology',
      },
      {
        label: 'UNESCO Status',
        value: 'UNESCO World Heritage Site #1108 (Biblical Tels)',
      },
    ],
    externalSources: [
      {
        title: 'Biblical Tels — Megiddo, Hazor, Beer Sheba',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1108/',
        type: 'unesco',
        note: 'Official World Heritage dossier for Israel’s Iron Age royal fortresses and water tunnels.',
      },
      {
        title: 'Tel Megiddo',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Tel_Megiddo',
        type: 'encyclopedia',
        note: 'Survey of Megiddo’s 26 strata, six-chambered gate, pillared buildings, and chronology debate.',
      },
      {
        title: 'Tel Hazor National Park',
        publisher: 'Israel Nature and Parks Authority',
        url: 'https://www.parks.org.il/en/reserve-park/tel-hazor-national-park/',
        type: 'reference',
        note: 'Official site guide to Canaanite and Israelite Hazor’s gate complex and water system.',
      },
      {
        title: 'Searching for Solomon',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-israel/searching-for-solomon/',
        type: 'excavation-report',
        note: 'Balanced review of the High vs. Low Chronology debate at Megiddo, Hazor, and Gezer.',
      },
    ],
  },

  'ur-great-ziggurat': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: '64 × 45 m stepped base rising originally ~21–30 m (3 tiers)',
      },
      {
        label: 'Construction',
        value: 'Mudbrick core in bitumen-bound baked brick (Ur-Nammu, c. 2100 BC)',
      },
      {
        label: 'Key Epigraphy',
        value: 'Nabonidus foundation cylinders explicitly name Belshazzar',
      },
      {
        label: 'Excavation',
        value: 'Leonard Woolley (1922–1934): courtyard houses & Royal Tombs',
      },
      {
        label: 'UNESCO & Museums',
        value: 'UNESCO Site #1481; finds in Iraq, British & Penn Museums',
      },
    ],
    externalSources: [
      {
        title: 'The Ahwar of Southern Iraq (Including Archaeological City of Ur)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1481/',
        type: 'unesco',
        note: 'World Heritage dossier encompassing ancient Ur and southern Mesopotamian cities.',
      },
      {
        title: 'City of the Moon — Excavations at Ur',
        publisher: 'Penn Museum (Expedition Magazine)',
        url: 'https://www.penn.museum/sites/expedition/city-of-the-moon/',
        type: 'museum',
        note: 'Curatorial feature from the co-excavating institution on Woolley’s Ur campaigns.',
      },
      {
        title: 'Ziggurat of Ur',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Ziggurat_of_Ur',
        type: 'encyclopedia',
        note: 'Architectural measurements, Ur-Nammu construction, and Nabonidus restoration history.',
      },
      {
        title: 'Ur(i) (Place 912985)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/912985',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Tell el-Muqayyar (Ur).',
      },
    ],
  },

  'nineveh-sennacherib-palace': {
    keyFacts: [
      {
        label: 'City & Palace',
        value: '750-hectare capital (12 km wall); 70+ sculpted palace rooms',
      },
      {
        label: 'Royal Library',
        value: '~30,000 Akkadian cuneiform tablets incl. Gilgamesh Tablet XI',
      },
      {
        label: 'Key Inscription',
        value: 'Taylor Prism: “Shut up Hezekiah... like a caged bird”',
      },
      {
        label: 'Destruction Layer',
        value: 'Halzi Gate battle debris documents Nineveh’s 612 BC fall',
      },
      {
        label: 'Museum Inventory',
        value: 'British Museum (Taylor Prism BM 91032 / Reg. 1855,1003.1)',
      },
    ],
    externalSources: [
      {
        title: 'The Taylor Prism of Sennacherib (BM 91032 / Reg. 1855,1003.1)',
        publisher: 'The British Museum',
        url: 'https://www.britishmuseum.org/collection/object/W_1855-1003-1',
        type: 'museum',
        note: 'Official British Museum catalog record for Sennacherib’s 691 BC hexagonal clay annals.',
      },
      {
        title: 'Nineveh',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Nineveh',
        type: 'encyclopedia',
        note: 'Overview of Kuyunjik, Sennacherib’s Southwest Palace, Ashurbanipal’s Library, and 612 BC siege.',
      },
      {
        title: 'Sennacherib’s Annals',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Sennacherib%27s_Annals',
        type: 'encyclopedia',
        note: 'Comparative text of the Taylor, Jerusalem, and Oriental Institute Prisms on 701 BC Judah.',
      },
      {
        title: 'Nineveh / Ninos (Place 874621)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/874621',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Nineveh.',
      },
    ],
  },

  'babylon-ishtar-gate': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: '14 m cobalt glazed-brick gate; 91 × 91 m Etemenanki base',
      },
      {
        label: 'Iconography',
        value: 'Molded mushhushshu dragons, wild bulls & 120 striding lions',
      },
      {
        label: 'Key Inscriptions',
        value: 'Stamped Nebuchadnezzar bricks & Jehoiachin Ration Tablets',
      },
      {
        label: 'Excavation',
        value: 'Robert Koldewey (1899–1917, Deutsche Orient-Gesellschaft)',
      },
      {
        label: 'UNESCO & Museum',
        value: 'UNESCO World Heritage Site #278; reconstructed in Berlin',
      },
    ],
    externalSources: [
      {
        title: 'Babylon',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/278/',
        type: 'unesco',
        note: 'World Heritage dossier covering the Ishtar Gate foundations, Southern Palace, and Etemenanki.',
      },
      {
        title: 'Ishtar Gate',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Ishtar_Gate',
        type: 'encyclopedia',
        note: 'Architectural reconstruction of Nebuchadnezzar II’s glazed-brick gate and Processional Way.',
      },
      {
        title: 'Jehoiachin’s Rations Tablets',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Jehoiachin%27s_Rations_Tablets',
        type: 'encyclopedia',
        note: 'Overview of the c. 592 BC cuneiform tablets from Babylon naming exiled King Jehoiachin.',
      },
      {
        title: 'Ištar Gate (Place 653377582)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/653377582',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Babylon’s Ishtar Gate.',
      },
    ],
  },
  ...EXPANDED_OT_ENRICHMENT,
  ...EXPANDED_NT_ENRICHMENT,
};

export function getDiscoveryEnrichment(id: string): EntityEnrichment | undefined {
  return DISCOVERY_ENRICHMENT[id];
}
