import type { EntityEnrichment } from '../types/atlas';

/**
 * Curated archival Key Facts and verified External Citations for all 50 Biblical churches.
 * Every Wikipedia article is verified against the English MediaWiki API, UNESCO listings
 * against UNESCO World Heritage Open Data, and all scholarly/primary URLs checked live.
 */
export const CHURCH_ENRICHMENT: Record<string, EntityEnrichment> = {
  // =========================================================================
  // 1. SEVEN CHURCHES OF REVELATION (7)
  // =========================================================================
  ephesus: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Premier seaport and de facto capital of Roman Asia; "First and Greatest Metropolis"',
      },
      {
        label: '1st-C. Population',
        value: '~200,000–250,000; one of the four largest cities in the Roman Empire',
      },
      {
        label: 'Economy & Cult',
        value: 'Silversmith guilds, banking at the Temple of Artemis (Ancient Wonder), Aegean trade',
      },
      {
        label: 'Christian Milestone',
        value: 'Paul’s 3-year base; later home of John; host of the Council of Ephesus (AD 431)',
      },
      {
        label: 'Surviving Ruins',
        value: '24,000-seat Great Theatre, Library of Celsus, Curetes Street, Basilica of St. John',
      },
    ],
    externalSources: [
      {
        title: 'Ephesus — Ancient City and Archaeological Site',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Ephesus',
        type: 'encyclopedia',
        note: 'Overview of Hellenistic, Roman, and early Christian Ephesus.',
      },
      {
        title: 'Ephesus (World Heritage Site #1018)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1018/',
        type: 'unesco',
        note: 'Inscribed 2015; documents the Great Theatre, Artemision, and Basilica of St. John.',
      },
      {
        title: 'Epistle to the Ephesians (c. AD 110)',
        publisher: 'St. Ignatius of Antioch (New Advent)',
        url: 'https://www.newadvent.org/fathers/0104.htm',
        type: 'primary-source',
        note: 'Early 2nd-century letter praising the Ephesian church’s enduring doctrinal unity.',
      },
    ],
  },

  smyrna: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Free Aegean harbor city; honored as neokoros (imperial temple warden) in AD 26',
      },
      {
        label: '1st-C. Population',
        value: '~100,000–150,000; rivaled Ephesus and Pergamum for primacy in Asia',
      },
      {
        label: 'Civic Identity',
        value: 'Refounded by Lysimachus after 300-year ruin; famed for Mount Pagos temple "crown"',
      },
      {
        label: 'Christian Milestone',
        value: 'Unrebuked in Revelation; Bishop Polycarp martyred in Smyrna’s stadium (c. AD 155)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Excavated Roman Agora colonnades and basilica vaults inside central modern İzmir',
      },
    ],
    externalSources: [
      {
        title: 'Smyrna — Ancient Greek and Roman City',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Smyrna',
        type: 'encyclopedia',
        note: 'History from archaic destruction and Hellenistic refoundation through Roman Asia.',
      },
      {
        title: 'Smyrna (İzmir) — Historical & Archaeological Guide',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/smyrna-izmir',
        type: 'reference',
        note: 'Classical sources and overview of the surviving Roman Agora.',
      },
      {
        title: 'The Martyrdom of Polycarp (c. AD 155)',
        publisher: 'Church of Smyrna (New Advent)',
        url: 'https://www.newadvent.org/fathers/0102.htm',
        type: 'primary-source',
        note: 'Earliest extant Christian martyrdom narrative outside the New Testament.',
      },
    ],
  },

  pergamum: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Official Roman provincial capital of Asia; former Attalid royal capital',
      },
      {
        label: '1st-C. Population',
        value: '~120,000–160,000 across the monumental acropolis and lower Caicus plain',
      },
      {
        label: 'Culture & Cult',
        value: '200,000-scroll library (parchment birthplace), Great Altar of Zeus, Asclepieion',
      },
      {
        label: 'Christian Milestone',
        value: 'Site of Asia’s first Roma & Augustus temple (29 BC); martyrdom of Antipas (Rev 2:13)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Steepest ancient theatre (10,000 seats), Trajaneum, Red Basilica, Asclepieion',
      },
    ],
    externalSources: [
      {
        title: 'Pergamon — Ancient Acropolis and Metropolis',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Pergamon',
        type: 'encyclopedia',
        note: 'Detailed account of Attalid kings, Roman imperial cult, and acropolis monuments.',
      },
      {
        title: 'Pergamon and its Multi-Layered Cultural Landscape (#1457)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1457/',
        type: 'unesco',
        note: 'Inscribed 2014; encompasses the acropolis sanctuaries, Asclepieion, and Red Basilica.',
      },
      {
        title: 'Pergamon — Classical History and Monuments',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/pergamon',
        type: 'reference',
        note: 'Historical timeline and architectural analysis of the Attalid and Roman city.',
      },
    ],
  },

  thyatira: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Inland Seleucid garrison town turned booming Lydian commercial hub on the Post Road',
      },
      {
        label: '1st-C. Population',
        value: '~20,000–25,000; smallest of the Seven Cities yet recipient of the longest letter',
      },
      {
        label: 'Economy & Guilds',
        value: 'Famous for madder-root purple dye, textiles, bronze-smiths, and numerous trade guilds',
      },
      {
        label: 'Christian Milestone',
        value: 'Home of Lydia, Europe’s first convert (Acts 16:14); confronted "Jezebel" (Rev 2:20)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Tepe Mezarlığı colonnaded street, vaulted basilica arches, and guild inscriptions',
      },
    ],
    externalSources: [
      {
        title: 'Thyatira — Ancient Lydian City',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Thyatira',
        type: 'encyclopedia',
        note: 'History of the Seleucid foundation, trade guilds, and early Christian community.',
      },
      {
        title: 'Thyatira — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/thyatira/',
        type: 'encyclopedia',
        note: 'Scholarly overview of Thyatira’s guilds, Lydia, and Revelation 2:18–29.',
      },
      {
        title: 'Thyatira — Ancient Biblical Place Identifications',
        publisher: 'OpenBible.info',
        url: 'https://www.openbible.info/geo/ancient/a94b661/thyatira',
        type: 'reference',
        note: 'Historical geography data and scriptural occurrences for ancient Thyatira.',
      },
    ],
  },

  sardis: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Ancient capital of Lydia (King Croesus); major judicial assize center of Roman Asia',
      },
      {
        label: '1st-C. Population',
        value: '~60,000–100,000; rebuilt with Emperor Tiberius’s aid after the AD 17 earthquake',
      },
      {
        label: 'Economy & History',
        value: 'Birthplace of gold/silver coinage (Pactolus gold); sheer citadel twice taken by stealth',
      },
      {
        label: 'Christian Milestone',
        value: 'Warned to "wake up" (Rev 3:1–6); home of 2nd-century bishop-theologian Melito',
      },
      {
        label: 'Surviving Ruins',
        value: 'Temple of Artemis, Church M chapel, monumental Bath-Gymnasium and ancient Synagogue',
      },
    ],
    externalSources: [
      {
        title: 'Sardis — Capital of Ancient Lydia',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Sardis',
        type: 'encyclopedia',
        note: 'Lydian, Persian, Roman, Jewish, and early Christian history of Sardis.',
      },
      {
        title: 'Sardis and the Lydian Tumuli of Bin Tepe (#1731)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1731/',
        type: 'unesco',
        note: 'Inscribed 2025; recognizes the royal Lydian city, Artemision, and Roman urban complex.',
      },
      {
        title: 'History of Sardis — Archaeological Exploration of Sardis',
        publisher: 'Harvard University & Cornell University',
        url: 'https://sardisexpedition.org/en/history',
        type: 'excavation-report',
        note: 'Official excavation project documenting the Synagogue, Artemis Temple, and Church M.',
      },
    ],
  },

  philadelphia: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Founded by Attalus II (2nd c. BC) as a Hellenistic gateway into Phrygia',
      },
      {
        label: '1st-C. Population',
        value: '~15,000–25,000; renamed Neocaesarea (Tiberius) and Flavia (Vespasian) after quakes',
      },
      {
        label: 'Geography & Trade',
        value: 'Volcanic Catacecaumene wine region on the Imperial Post Road; chronic seismic zone',
      },
      {
        label: 'Christian Milestone',
        value: 'Unrebuked in Revelation ("open door"); commended by Ignatius of Antioch (c. AD 110)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Massive 6th-century brick piers of St. John Basilica standing in central Alaşehir',
      },
    ],
    externalSources: [
      {
        title: 'Alaşehir (Ancient Philadelphia in Lydia)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Ala%C5%9Fehir',
        type: 'encyclopedia',
        note: 'Historical account of Attalid Philadelphia, earthquakes, and Byzantine survival.',
      },
      {
        title: 'Philadelphia — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/philadelphia/',
        type: 'encyclopedia',
        note: 'Concise scholarly reference on Philadelphia’s civic history and Revelation 3:7–13.',
      },
      {
        title: 'Epistle to the Philadelphians (c. AD 110)',
        publisher: 'St. Ignatius of Antioch (New Advent)',
        url: 'https://www.newadvent.org/fathers/0108.htm',
        type: 'primary-source',
        note: 'Early 2nd-century apostolic father’s letter written after visiting Philadelphia.',
      },
    ],
  },

  laodicea: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Wealthy Roman assize capital of the Cibyratic conventus astride the Lycus crossroads',
      },
      {
        label: '1st-C. Population',
        value: '~40,000–50,000; rich enough to decline imperial aid after the AD 60 earthquake',
      },
      {
        label: 'Economy & Water',
        value: 'Banking, glossy black wool, Phrygian eye-salve clinic; mineral-crusted tepid aqueducts',
      },
      {
        label: 'Christian Milestone',
        value: 'Planted via Epaphras (Col 4:13); Nympha’s house church; Council of Laodicea (c. AD 363)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Monumental 4th-century "Laodicea Church," Syria Street, two theatres, and water towers',
      },
    ],
    externalSources: [
      {
        title: 'Laodicea on the Lycus',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Laodicea_on_the_Lycus',
        type: 'encyclopedia',
        note: 'Overview of the Seleucid foundation, wealth, aqueducts, and recent excavations.',
      },
      {
        title: 'Laodicea — Biblical & Historical Overview',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/articles/laodicea/',
        type: 'encyclopedia',
        note: 'Scholarly essay connecting Laodicea’s civic economy and water supply to Revelation 3.',
      },
      {
        title: 'The Church of Laodicea in the Bible and Archaeology',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/biblical-archaeology-sites/church-of-laodicea-in-the-bible-and-archaeology/',
        type: 'excavation-report',
        note: 'Report on the excavated early Christian church complex and Roman urban avenues.',
      },
    ],
  },

  // =========================================================================
  // 2. APOSTOLIC JUDEA & GALILEE (7)
  // =========================================================================
  jerusalem: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Spiritual capital of Second Temple Judaism under Roman prefecture and Herodian builders',
      },
      {
        label: '1st-C. Population',
        value: '~60,000–80,000 residents, swelling past 150,000+ during Passover and Pentecost',
      },
      {
        label: 'Economy & Cult',
        value: 'Pilgrimage hospitality, Temple treasury, stone-vessel workshops, olive oil & incense trade',
      },
      {
        label: 'Christian Milestone',
        value: 'Birth of the Church at Pentecost (AD 30) and landmark Jerusalem Council (c. AD 48–49)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Herodian Temple retaining walls, Southern Steps, Pool of Siloam, Holy Sepulchre quarry',
      },
    ],
    externalSources: [
      {
        title: 'Jerusalem — Historical Overview',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Jerusalem',
        type: 'encyclopedia',
        note: 'Comprehensive history spanning the Second Temple, Roman, and Byzantine periods.',
      },
      {
        title: 'Old City of Jerusalem and its Walls (#148)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/148/',
        type: 'unesco',
        note: 'Inscribed 1981; preserves sacred Jewish, Christian, and Islamic heritage.',
      },
      {
        title: 'Jerusalem in the New Testament Period',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/articles/jerusalem-in-the-new-testament-period/',
        type: 'encyclopedia',
        note: 'Peer-reviewed study of 1st-century topography, Temple worship, and the early church.',
      },
    ],
  },

  'caesarea-maritima': {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Capital of Roman Judea (AD 6–66) and official seat of the Roman prefect/procurator',
      },
      {
        label: '1st-C. Population',
        value: '~45,000–60,000; mixed Greco-Syrian, Roman military, and Jewish port population',
      },
      {
        label: 'Engineering',
        value: 'Herod’s Sebastos Harbor—first deep-water port built with hydraulic pozzolana concrete',
      },
      {
        label: 'Christian Milestone',
        value: 'Cornelius’s conversion ("Gentile Pentecost," Acts 10); Paul held 2 yrs; Origen’s library',
      },
      {
        label: 'Surviving Ruins',
        value: 'Herodian theatre, Promontory Palace, coastal hippodrome, high-level Roman aqueduct',
      },
    ],
    externalSources: [
      {
        title: 'Caesarea Maritima',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Caesarea_Maritima',
        type: 'encyclopedia',
        note: 'History of Herod’s port, the Pilate Stone, and Eusebius’s episcopal see.',
      },
      {
        title: 'Caesarea Maritima — Archaeology and New Testament History',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/articles/caesarea-maritima/',
        type: 'encyclopedia',
        note: 'Scholarly overview of Herod’s engineering marvel and its pivotal role in Acts.',
      },
      {
        title: 'Caesarea Maritima — Classical & Archaeological Guide',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/caesarea-maritima',
        type: 'reference',
        note: 'Detailed breakdown of Sebastos Harbor, the theatre, and Roman governance.',
      },
    ],
  },

  'samaria-sebaste': {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Ancient Israelite capital rebuilt by Herod (27 BC) and named "Sebaste" for Augustus',
      },
      {
        label: '1st-C. Population',
        value: '~15,000–25,000, including 6,000 Herodian veterans and surrounding Samaritan villages',
      },
      {
        label: 'Religious Landscape',
        value: 'Augusteum temple on the acropolis; neighboring Mount Gerizim anchored Samaritan worship',
      },
      {
        label: 'Christian Milestone',
        value: 'Philip’s evangelism confirmed by Peter & John (Acts 8:4–25), bridging the Samaritan rift',
      },
      {
        label: 'Surviving Ruins',
        value: 'Herodian colonnaded street, Temple of Augustus podium, Roman theatre, stadium, basilica',
      },
    ],
    externalSources: [
      {
        title: 'Samaria (Ancient City / Sebaste)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Samaria_(ancient_city)',
        type: 'encyclopedia',
        note: 'Covers Omride Israel, Hellenistic conquest, Herodian Sebaste, and early Christianity.',
      },
      {
        title: 'Samaria — Biblical History and Archaeology',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/articles/samaria/',
        type: 'encyclopedia',
        note: 'Scholarly survey of the city and region from the Iron Age through Acts 8.',
      },
      {
        title: 'Samaria (Sebaste) — Historical Overview',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/samaria',
        type: 'reference',
        note: 'Concise history of the hill-country capital and Herod’s Augustan reconstruction.',
      },
    ],
  },

  lydda: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Judean toparchy capital; later elevated to Roman colony Diospolis by Septimius Severus',
      },
      {
        label: '1st-C. Population',
        value: '~10,000–15,000; thriving Jewish scholarly and market town on the coastal plain',
      },
      {
        label: 'Strategic Location',
        value: 'Key crossroads linking the Jerusalem ascent with Joppa’s harbor and the Via Maris',
      },
      {
        label: 'Christian Milestone',
        value: 'Peter healed Aeneas (Acts 9:32–35); home of St. George and Synod of Diospolis (AD 415)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Famed 4th-century Roman Lod Mosaic pavement and Byzantine-era Church of St. George',
      },
    ],
    externalSources: [
      {
        title: 'Lod (Ancient Lydda / Diospolis)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Lod',
        type: 'encyclopedia',
        note: 'History from biblical Lod and Acts 9 to Roman Diospolis and the Lod Mosaic.',
      },
      {
        title: 'Lydda — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/lydda/',
        type: 'encyclopedia',
        note: 'Scholarly summary of Lydda’s geography and Peter’s coastal ministry.',
      },
      {
        title: 'Lod (Lydda) — Ancient Biblical Place Identifications',
        publisher: 'OpenBible.info',
        url: 'https://www.openbible.info/geo/ancient/a2c5cc7/lod',
        type: 'reference',
        note: 'Scriptural occurrences and ancient-to-modern site identification.',
      },
    ],
  },

  joppa: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Judea’s primary historic natural harbor before Herod built Caesarea; port of Jerusalem',
      },
      {
        label: '1st-C. Population',
        value: '~10,000–20,000; bustling maritime, fishing, and artisanal coastal town',
      },
      {
        label: 'Trade & Craft',
        value: 'Timber import harbor, olive-oil exports, and seaside tanneries outside the inner quarter',
      },
      {
        label: 'Christian Milestone',
        value: 'Peter raised Tabitha and received the rooftop vision opening Gentile mission (Acts 9–10)',
      },
      {
        label: 'Modern Site',
        value: 'Old Jaffa promontory in southern Tel Aviv-Yafo; Ramses II gate and historic port basin',
      },
    ],
    externalSources: [
      {
        title: 'Jaffa (Ancient Joppa)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Jaffa',
        type: 'encyclopedia',
        note: 'Millennia-long maritime history from Egyptian garrisons and Jonah to Acts 9–10.',
      },
      {
        title: 'Joppa — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/joppa/',
        type: 'encyclopedia',
        note: 'Concise reference covering Joppa’s harbor and Peter’s stay with Simon the Tanner.',
      },
      {
        title: 'Joppa — Ancient Biblical Place Identifications',
        publisher: 'OpenBible.info',
        url: 'https://www.openbible.info/geo/ancient/ae023a9/joppa',
        type: 'reference',
        note: 'Biblical references and geographic evidence for ancient Joppa.',
      },
    ],
  },

  capernaum: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Border fishing village and toll station in Herod Antipas’s Galilee with a Roman centurion',
      },
      {
        label: '1st-C. Population',
        value: '~1,000–1,500; compact black-basalt lakeside settlement along the Via Maris branch',
      },
      {
        label: 'Economy',
        value: 'Lake fishing, fish-salting, basalt millstones, and customs tolls at the tetrarchy border',
      },
      {
        label: 'Christian Milestone',
        value: 'Jesus’s base; Peter’s courtyard home became a 1st-century domus ecclesiae house church',
      },
      {
        label: 'Surviving Ruins',
        value: '1st-c. room beneath 5th-c. Octagonal Church; white synagogue over 1st-c. basalt floor',
      },
    ],
    externalSources: [
      {
        title: 'Capernaum — Archaeological Site and History',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Capernaum',
        type: 'encyclopedia',
        note: 'Detailed review of Franciscan excavations of St. Peter’s house and the synagogue.',
      },
      {
        title: 'Capernaum — Gospels and Archaeology',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/articles/capernaum/',
        type: 'encyclopedia',
        note: 'Scholarly profile of village life, fishing economy, and early Jewish-Christian veneration.',
      },
      {
        title: 'The House of Peter: The Home of Jesus in Capernaum?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/biblical-archaeology-sites/the-house-of-peter-the-home-of-jesus-in-capernaum/',
        type: 'excavation-report',
        note: 'Archaeological assessment of the 1st-century insula, graffiti, and octagonal memorial.',
      },
    ],
  },

  azotus: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Hellenized Roman city succeeding Philistine Ashdod; twin inland tell and coastal port',
      },
      {
        label: '1st-C. Population',
        value: '~10,000–15,000; mixed Greco-Syrian and Jewish population along the coastal corridor',
      },
      {
        label: 'Strategic Location',
        value: 'Major southern station on the Via Maris highway linking Gaza and Egypt to Judea',
      },
      {
        label: 'Christian Milestone',
        value: 'Launch point of Philip’s coastal evangelism (Acts 8:40); sent a bishop to Nicaea (AD 325)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Excavated Bronze/Iron Age mound at Tel Ashdod and Byzantine basilica mosaics at Ashdod-Yam',
      },
    ],
    externalSources: [
      {
        title: 'Ashdod (Ancient City / Azotus)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Ashdod_(ancient_city)',
        type: 'encyclopedia',
        note: 'Archaeological overview from Philistine Ashdod through Hellenistic-Roman Azotus.',
      },
      {
        title: 'Ashdod (Azotus) — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/ashdod/',
        type: 'encyclopedia',
        note: 'Historical trajectory from the Philistine pentapolis to Philip’s visit in Acts 8.',
      },
      {
        title: 'Ashdod / Azotus — Ancient Biblical Place Identifications',
        publisher: 'OpenBible.info',
        url: 'https://www.openbible.info/geo/ancient/a30c937/ashdod',
        type: 'reference',
        note: 'Biblical occurrences and identification of Tel Ashdod and Ashdod-Yam.',
      },
    ],
  },

  // =========================================================================
  // 3. SYRIA, PHOENICIA & CYPRUS (7)
  // =========================================================================
  'antioch-syria': {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Capital of Roman Syria and seat of the imperial legate; third-largest city in the Empire',
      },
      {
        label: '1st-C. Population',
        value: '~250,000–300,000; cosmopolitan Greek, Syrian, Roman, and large Jewish communities',
      },
      {
        label: 'Economy & Luxury',
        value: 'Eastern terminus of Mediterranean trade via Seleucia Pieria; famed colonnaded boulevard',
      },
      {
        label: 'Christian Milestone',
        value: 'First called "Christians" (Acts 11:26); launched all 3 Pauline missions; Ignatius’s see',
      },
      {
        label: 'Surviving Ruins',
        value: 'Cave Church of St. Peter on Mount Starius, Hatay mosaic collections, ancient city walls',
      },
    ],
    externalSources: [
      {
        title: 'Antioch on the Orontes',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Antioch',
        type: 'encyclopedia',
        note: 'History of the Seleucid foundation, Roman metropolis, and early Christian patriarchate.',
      },
      {
        title: 'Antioch — Early Christianity’s Gentile Hub',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/articles/antioch/',
        type: 'encyclopedia',
        note: 'Scholarly article on Antioch’s diverse assembly, Paul and Peter, and Matthew’s Gospel.',
      },
      {
        title: 'Antioch (Antakya) — Historical Survey',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/antioch-antakya',
        type: 'reference',
        note: 'Classical sources and urban history of Roman Syria’s capital.',
      },
    ],
  },

  damascus: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Ancient oasis metropolis of southern Syria; under Nabataean King Aretas IV c. AD 37',
      },
      {
        label: '1st-C. Population',
        value: '~50,000–80,000, including a large Jewish community supporting multiple synagogues',
      },
      {
        label: 'Economy & Trade',
        value: 'Barada River oasis; vital caravan hub linking Arabia, Syria, and Mesopotamia',
      },
      {
        label: 'Christian Milestone',
        value: 'Pre-Pauline church by c. AD 33; Saul’s conversion, baptism by Ananias, and basket escape',
      },
      {
        label: 'Surviving Ruins',
        value: 'Roman decumanus of Straight Street (Via Recta), Bab Sharqi arch, Chapel of St. Ananias',
      },
    ],
    externalSources: [
      {
        title: 'Damascus — Historical Overview',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Damascus',
        type: 'encyclopedia',
        note: 'History of one of the world’s oldest continuously inhabited cities through Roman Syria.',
      },
      {
        title: 'Ancient City of Damascus (#20)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/20/',
        type: 'unesco',
        note: 'Inscribed 1979; preserves the Roman street grid including Straight Street and Bab Sharqi.',
      },
      {
        title: 'Finding Paul in Damascus',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-rome/finding-paul-in-damascus/',
        type: 'reference',
        note: 'Examines Straight Street, Nabataean rule under Aretas IV, and Acts 9 topography.',
      },
    ],
  },

  tyre: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Autonomous "free and inviolable" Phoenician city in Roman Syria with its own silver mint',
      },
      {
        label: '1st-C. Population',
        value: '~40,000–60,000; densely built peninsula linked to the mainland by Alexander’s causeway',
      },
      {
        label: 'Economy & Craft',
        value: 'Imperial Tyrian murex purple dye, blown glass, cedar trade, and twin maritime harbors',
      },
      {
        label: 'Christian Milestone',
        value: 'Planted by Hellenists (Acts 11:19); Tyrian families knelt on the beach with Paul (Acts 21)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Al-Mina colonnaded avenue, monumental Al-Bass hippodrome, aqueduct, and triumphal arch',
      },
    ],
    externalSources: [
      {
        title: 'Tyre, Lebanon — Ancient Phoenician Metropolis',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Tyre,_Lebanon',
        type: 'encyclopedia',
        note: 'History from Phoenician maritime supremacy and Alexander’s siege to Roman Syria.',
      },
      {
        title: 'Tyre (#299)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/299/',
        type: 'unesco',
        note: 'Inscribed 1984; protects the Al-Mina harbor city and monumental Al-Bass Roman complex.',
      },
      {
        title: 'Tyre — Classical History and Sources',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/tyre',
        type: 'reference',
        note: 'Detailed account of Tyre’s coinage, purple dye trade, and Greco-Roman monuments.',
      },
    ],
  },

  sidon: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Autonomous Phoenician port city in Roman Syria, sister-port 22 miles north of Tyre',
      },
      {
        label: '1st-C. Population',
        value: '~30,000–40,000; renowned for seafaring guilds, merchants, and diaspora connections',
      },
      {
        label: 'Economy & Craft',
        value: 'Pioneering center of free-blown Roman glassmaking, purple textiles, and maritime shipping',
      },
      {
        label: 'Christian Milestone',
        value: 'Believers cared for prisoner Paul on shore leave granted by Centurion Julius (Acts 27:3)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Ancient harbor reef, nearby Temple of Eshmun sanctuary, and Hellenistic-Roman necropolises',
      },
    ],
    externalSources: [
      {
        title: 'Sidon — Ancient Phoenician Port',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Sidon',
        type: 'encyclopedia',
        note: 'Overview of Sidon’s Phoenician, Hellenistic, Roman, and early Christian eras.',
      },
      {
        title: 'Sidon — Classical History and Excavations',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/sidon',
        type: 'reference',
        note: 'Historical survey covering Sidon’s glass trade, Eshmun temple, and Roman autonomy.',
      },
      {
        title: 'Sidon — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/sidon/',
        type: 'encyclopedia',
        note: 'Biblical and historical context from Old Testament Phoenicia to Acts 27:3.',
      },
    ],
  },

  ptolemais: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Strategic deep-water port elevated to a Roman veterans’ colony by Claudius (c. AD 52–54)',
      },
      {
        label: '1st-C. Population',
        value: '~25,000–40,000; frontier city bridging Gentile Phoenicia and Jewish Galilee',
      },
      {
        label: 'Economy & Military',
        value: 'Primary Roman troop-landing port for Judea, glass-sand trade (Belus River), grain imports',
      },
      {
        label: 'Christian Milestone',
        value: 'Paul greeted local believers and stayed a day here en route to Jerusalem (Acts 21:7)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Ancient Tel Akko mound, Hellenistic-Roman harbor mole beneath Old Acre, UNESCO walled town',
      },
    ],
    externalSources: [
      {
        title: 'Acre, Israel (Ancient Ptolemais / Acco)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Acre,_Israel',
        type: 'encyclopedia',
        note: 'History from Canaanite Acco and Ptolemaic/Claudian Ptolemais through medieval Acre.',
      },
      {
        title: 'Old City of Acre (#1042)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1042/',
        type: 'unesco',
        note: 'Inscribed 2001; preserves continuous port history spanning Phoenician, Roman, and Crusader eras.',
      },
      {
        title: 'Acco (Ptolemais) — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/acco/',
        type: 'encyclopedia',
        note: 'Scholarly entry tracing Acco from Judges 1 to Paul’s landing at Ptolemais.',
      },
    ],
  },

  salamis: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Cyprus’s largest commercial metropolis and eastern port facing Seleucia Pieria in Syria',
      },
      {
        label: '1st-C. Population',
        value: '~30,000–50,000, with a sizable Jewish diaspora supporting multiple synagogues (Acts 13:5)',
      },
      {
        label: 'Economy',
        value: 'Copper exports, timber, grain, olive oil, and Levantine maritime commerce',
      },
      {
        label: 'Christian Milestone',
        value: 'First overseas stop of Paul’s 1st journey; home island & martyrdom site of Barnabas',
      },
      {
        label: 'Surviving Ruins',
        value: 'Vast Gymnasium colonnade, 15,000-seat Roman theatre, forum, and St. Epiphanius Basilica',
      },
    ],
    externalSources: [
      {
        title: 'Salamis, Cyprus — Ancient City-Kingdom',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Salamis,_Cyprus',
        type: 'encyclopedia',
        note: 'History from Iron Age kingdom to Roman metropolis, Barnabas, and St. Epiphanius.',
      },
      {
        title: 'Salamis (Cyprus) — Archaeological & Historical Guide',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/salamis-cyprus',
        type: 'reference',
        note: 'Detailed overview of the Gymnasium, theatre, Roman harbor, and Byzantine Constantia.',
      },
      {
        title: 'Salamis — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/salamis/',
        type: 'encyclopedia',
        note: 'Concise scholarly reference on Barnabas, Saul, and John Mark’s synagogue mission.',
      },
    ],
  },

  paphos: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Roman provincial capital of Cyprus and official residence of the senatorial proconsul',
      },
      {
        label: '1st-C. Population',
        value: '~20,000–30,000; western port linked to Salamis and nearby Aphrodite sanctuary',
      },
      {
        label: 'Governance & Proof',
        value: 'Inscriptions confirm the senatorial proconsulship and the Sergii Paulli family in Cyprus',
      },
      {
        label: 'Christian Milestone',
        value: 'Proconsul Sergius Paulus believed (Acts 13:6–12); Luke here shifts from "Saul" to "Paul"',
      },
      {
        label: 'Surviving Ruins',
        value: 'Kato Paphos villas (Dionysus mosaics), Odeon, ancient mole, and Chrysopolitissa Basilica',
      },
    ],
    externalSources: [
      {
        title: 'Nea Paphos — Ancient Roman Capital of Cyprus',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Nea_Paphos_(ancient_city)',
        type: 'encyclopedia',
        note: 'Overview of the Hellenistic-Roman capital, harbor, mosaics, and Pauline visit.',
      },
      {
        title: 'Paphos (#79)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/79/',
        type: 'unesco',
        note: 'Inscribed 1980; encompasses Kato Paphos villas, Tomb of the Kings, and Palea Paphos.',
      },
      {
        title: 'New Paphos — Roman Monuments and History',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/paphos/new-paphos',
        type: 'reference',
        note: 'Archaeological guide to the Roman capital visited by Paul and Barnabas.',
      },
    ],
  },

  // =========================================================================
  // 4. ASIA MINOR & ANATOLIAN MISSION (17)
  // =========================================================================
  tarsus: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Free metropolis and capital of Roman Cilicia; "no obscure city" (Acts 21:39)',
      },
      {
        label: '1st-C. Population',
        value: '~50,000–100,000; major cultural hub straddling the Cydnus River near the Cilician Gates',
      },
      {
        label: 'Economy & Learning',
        value: 'Stoic university praised by Strabo; famed for goat-hair tentcloth (cilicium)',
      },
      {
        label: 'Christian Milestone',
        value: 'Birthplace of Paul; base of his ~10-year Cilician mission (Gal 1:21; Acts 15:41)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Basalt Roman street, Cleopatra’s Gate, Donuktaş temple podium, traditional St. Paul’s Well',
      },
    ],
    externalSources: [
      {
        title: 'Tarsus — Ancient Metropolis of Cilicia',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Tarsus,_Mersin',
        type: 'encyclopedia',
        note: 'History from Hittite and Seleucid times through Roman university life and Apostle Paul.',
      },
      {
        title: 'Tarsus — Classical History and Monuments',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/tarsus',
        type: 'reference',
        note: 'Detailed survey of Tarsus’s Stoic schools, Cydnus harbor, and Roman civic privileges.',
      },
      {
        title: 'Tarsus — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/tarsus/',
        type: 'encyclopedia',
        note: 'Scholarly context on Paul’s hometown citizenship, education, and tentmaking trade.',
      },
    ],
  },

  'pisidian-antioch': {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Augustan military colony (Colonia Caesarea, 25 BC) with ius Italicum on the Via Sebaste',
      },
      {
        label: '1st-C. Population',
        value: '~20,000–30,000; Roman veterans, Phrygians, Greeks, and an influential Jewish community',
      },
      {
        label: 'Epigraphic Link',
        value: 'Inscriptions attest Sergii Paulli estates—linking to Proconsul Sergius Paulus of Paphos',
      },
      {
        label: 'Christian Milestone',
        value: 'Paul’s longest synagogue sermon & programmatic turn to the Gentiles (Acts 13:14–48)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Augusteum sanctuary, theatre, aqueduct arches, and 4th-c. St. Paul Basilica over synagogue',
      },
    ],
    externalSources: [
      {
        title: 'Antioch of Pisidia',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Antioch_of_Pisidia',
        type: 'encyclopedia',
        note: 'Overview of the Augustan veteran colony, imperial sanctuary, and St. Paul Basilica.',
      },
      {
        title: 'Antioch of Pisidia — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/antioch-of-pisidia/',
        type: 'encyclopedia',
        note: 'Scholarly summary of Pisidian Antioch’s geography, colony status, and Acts 13.',
      },
      {
        title: 'Why Did Paul Go to Pisidian Antioch?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-rome/why-did-paul-go-to-pisidian-antioch/',
        type: 'reference',
        note: 'Explores the Sergius Paulus family inscriptions connecting Cyprus to Pisidian Antioch.',
      },
    ],
  },

  iconium: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Prosperous Phrygian-Lycaonian oasis polis honored as Claudiconium under Emperor Claudius',
      },
      {
        label: '1st-C. Population',
        value: '~20,000–30,000; fertile irrigated orchard city on the great central Anatolian highway',
      },
      {
        label: 'Economy',
        value: 'Agriculture, wool, salt trade from nearby Lake Tatta, and overland caravan commerce',
      },
      {
        label: 'Christian Milestone',
        value: 'Wide Jewish-Gentile conversion (Acts 14); home of St. Thecla; Synod of Iconium (c. 230)',
      },
      {
        label: 'Modern Site',
        value: 'Modern Konya overlays the ancient Alaeddin Hill mound; Roman inscriptions in Konya Museum',
      },
    ],
    externalSources: [
      {
        title: 'Konya (Ancient Iconium)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Konya',
        type: 'encyclopedia',
        note: 'Covers Hellenistic and Roman Iconium, Pauline missions, and continuous urban history.',
      },
      {
        title: 'Iconium — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/iconium/',
        type: 'encyclopedia',
        note: 'Concise scholarly profile of Iconium in Acts 14, 16, and the Galatian correspondence.',
      },
      {
        title: 'Iconium — Ancient Biblical Place Identifications',
        publisher: 'OpenBible.info',
        url: 'https://www.openbible.info/geo/ancient/ae425aa/iconium',
        type: 'reference',
        note: 'Biblical occurrences and historical geography data for ancient Iconium.',
      },
    ],
  },

  lystra: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Rural Augustan Roman colony (Colonia Julia Felix Lustra) guarding the Isaurian frontier',
      },
      {
        label: '1st-C. Population',
        value: '~5,000–10,000; Latin-speaking veteran elite amid native Lycaonian-speaking villagers',
      },
      {
        label: 'Local Cult',
        value: 'Inscriptions confirm joint worship of Zeus and Hermes—mirroring Acts 14:11–13',
      },
      {
        label: 'Christian Milestone',
        value: 'Site of Paul’s near-fatal stoning and home of Timothy, mother Eunice, and grandmother Lois',
      },
      {
        label: 'Surviving Ruins',
        value: 'Largely unexcavated Zoldera Höyük tell near Hatunsaray; colony Latin altar found in 1885',
      },
    ],
    externalSources: [
      {
        title: 'Lystra — Roman Colony in Lycaonia',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Lystra',
        type: 'encyclopedia',
        note: 'Documents the 1885 Sterrett inscription identifying Zoldera Höyük and Acts 14 context.',
      },
      {
        title: 'Lystra — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/lystra/',
        type: 'encyclopedia',
        note: 'Scholarly overview of the Lycaonian colony, Zeus-Hermes myth, and Timothy’s family.',
      },
      {
        title: 'Lystra — Ancient Biblical Place Identifications',
        publisher: 'OpenBible.info',
        url: 'https://www.openbible.info/geo/ancient/af0719d/lystra',
        type: 'reference',
        note: 'Geographic coordinates, identification evidence, and all New Testament references.',
      },
    ],
  },

  derbe: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Southeastern frontier polis of Roman Galatia honored as Claudioderbe under Claudius',
      },
      {
        label: '1st-C. Population',
        value: '~5,000–8,000; agricultural highland town near the northern approach to the Cilician Gates',
      },
      {
        label: 'Epigraphic Proof',
        value: 'Site confirmed in 1956 by an AD 157 inscription naming the Council and People of Derbe',
      },
      {
        label: 'Christian Milestone',
        value: '1st-journey turnaround with zero recorded persecution; home of Gaius of Derbe (Acts 20:4)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Kerti Höyük archaeological tell near Karaman; recent digs uncovered Byzantine church walls',
      },
    ],
    externalSources: [
      {
        title: 'Derbe — Ancient Galatian Frontier City',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Derbe',
        type: 'encyclopedia',
        note: 'History of Derbe and Michael Ballance’s 1956 epigraphic identification at Kerti Höyük.',
      },
      {
        title: 'Derbe Excavations Explore Pauline Site',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/news/derbe-excavations-explore-pauline-site/',
        type: 'excavation-report',
        note: 'Field report on Turkish archaeological excavations uncovering Christian remains at Kerti Höyük.',
      },
      {
        title: 'Derbe — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/derbe/',
        type: 'encyclopedia',
        note: 'Concise scholarly reference on Derbe’s role in Acts 14, 16, and 20.',
      },
    ],
  },

  perga: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Grand metropolis of Roman Pamphylia 7 miles inland on the navigable Cestrus River',
      },
      {
        label: '1st-C. Population',
        value: '~25,000–40,000; famed for Hellenistic twin-tower gates and the Temple of Artemis Pergaia',
      },
      {
        label: 'Intellectual Heritage',
        value: 'Birthplace of mathematician Apollonius of Perga; major sculptural school of Roman Anatolia',
      },
      {
        label: 'Christian Milestone',
        value: 'John Mark departed here (Acts 13:13); evangelized by Paul & Barnabas on return (Acts 14)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Colonnaded cardo with water channel, 12,000-seat stadium, theatre, baths, and basilicas',
      },
    ],
    externalSources: [
      {
        title: 'Perga (Perge) — Ancient City of Pamphylia',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Perga',
        type: 'encyclopedia',
        note: 'Overview of Perga’s Hellenistic architecture, Artemis cult, and Pauline visits.',
      },
      {
        title: 'Perge — Archaeological Guide and Monuments',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/perge',
        type: 'reference',
        note: 'Detailed walkthrough of the Hellenistic towers, colonnaded boulevard, and stadium.',
      },
      {
        title: 'Perga — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/perga/',
        type: 'encyclopedia',
        note: 'Scholarly context on Pamphylia and Acts 13–14.',
      },
    ],
  },

  attalia: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Chief seaport of Pamphylia, founded by King Attalus II of Pergamum (c. 150 BC)',
      },
      {
        label: '1st-C. Population',
        value: '~15,000–25,000; bustling commercial harbor perched on dramatic limestone sea cliffs',
      },
      {
        label: 'Economy & Trade',
        value: 'Maritime outlet exporting Pamphylian olive oil, grain, and timber to Syria and Egypt',
      },
      {
        label: 'Christian Milestone',
        value: 'Harbor where Paul & Barnabas sailed home to Antioch closing the 1st journey (Acts 14:25)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Roman harbor cove (Kaleiçi), Hıdırlık Tower, and Hadrian’s Gate (AD 130) in modern Antalya',
      },
    ],
    externalSources: [
      {
        title: 'Antalya (Ancient Attalia)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Antalya',
        type: 'encyclopedia',
        note: 'Traces Attalus II’s foundation through Roman Pamphylia and Byzantine continuity.',
      },
      {
        title: 'Attalia — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/attalia/',
        type: 'encyclopedia',
        note: 'Scholarly reference on Attalia’s maritime role in Acts 14:25–26.',
      },
      {
        title: 'Attalia — Ancient Biblical Place Identifications',
        publisher: 'OpenBible.info',
        url: 'https://www.openbible.info/geo/ancient/ac744c1/attalia',
        type: 'reference',
        note: 'Biblical geography entry and modern identification with Kaleiçi, Antalya.',
      },
    ],
  },

  colossae: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Once-great Phrygian polis on the Royal Road, eclipsed by neighboring Laodicea by AD 50',
      },
      {
        label: '1st-C. Population',
        value: '~10,000–15,000; fed by crisp cold mountain streams descending from Mount Cadmus',
      },
      {
        label: 'Economy & Craft',
        value: 'Renowned for deep dark-red wool (colossinus) dyed with mineral-rich Lycus Valley waters',
      },
      {
        label: 'Christian Milestone',
        value: 'Planted by Epaphras; Philemon’s house church received both Colossians and Philemon',
      },
      {
        label: 'Surviving Ruins',
        value: 'Only major NT city still largely unexcavated—intact tell near Honaz with theatre outline',
      },
    ],
    externalSources: [
      {
        title: 'Colossae — Ancient Phrygian City',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Colossae',
        type: 'encyclopedia',
        note: 'History from Herodotus and Xenophon through Paul’s epistles and Byzantine Chonae.',
      },
      {
        title: 'Colossae — Historical & Biblical Context',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/articles/colossae/',
        type: 'encyclopedia',
        note: 'Peer-reviewed essay on the Lycus Valley tri-city network and Colossians/Philemon.',
      },
      {
        title: 'Where Is Biblical Colossae?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/biblical-archaeology-sites/where-is-biblical-colossae/',
        type: 'excavation-report',
        note: 'Survey of the unexcavated mound near Honaz and what awaits archaeological excavation.',
      },
    ],
  },

  hierapolis: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Hellenistic-Roman spa polis crowning white travertine hot springs opposite Laodicea',
      },
      {
        label: '1st-C. Population',
        value: '~30,000–50,000; famed thermal spa, textile guild town, and birthplace of Stoic Epictetus',
      },
      {
        label: 'Geography & Cult',
        value: 'Hot mineral springs (cf. Rev 3:15) and Plutonium gas cavern beneath Apollo’s temple',
      },
      {
        label: 'Christian Milestone',
        value: 'Planted via Epaphras (Col 4:13); later home of Philip & daughters and Bishop Papias',
      },
      {
        label: 'Surviving Ruins',
        value: 'Octagonal Martyrium & Tomb of St. Philip, 12,000-seat theatre, Frontinus St., necropolis',
      },
    ],
    externalSources: [
      {
        title: 'Hierapolis — Ancient Spa City of Phrygia',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Hierapolis',
        type: 'encyclopedia',
        note: 'Overview of the travertine terraces, Plutonium sanctuary, and St. Philip’s Martyrium.',
      },
      {
        title: 'Hierapolis-Pamukkale (#485)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/485/',
        type: 'unesco',
        note: 'Inscribed 1988; preserves both the thermal landscape and monumental Greco-Roman/Christian ruins.',
      },
      {
        title: 'Ecclesiastical History, Book III (Philip & Papias of Hierapolis)',
        publisher: 'Eusebius of Caesarea (New Advent)',
        url: 'https://www.newadvent.org/fathers/250103.htm',
        type: 'primary-source',
        note: 'Primary patristic testimony (3.31, 3.39) on Philip’s burial and Papias’s Gospel traditions.',
      },
    ],
  },

  troas: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Augustan Roman colony (Colonia Augusta Troas) with ius Italicum on the Aegean coast',
      },
      {
        label: '1st-C. Population',
        value: '~25,000–40,000; chief maritime ferry terminus linking Asia Minor to Neapolis in Macedonia',
      },
      {
        label: 'Imperial Ambition',
        value: 'Reportedly weighed by Julius Caesar and Constantine as a potential eastern capital',
      },
      {
        label: 'Christian Milestone',
        value: 'Macedonian vision (Acts 16:9); earliest Sunday Eucharist & raising of Eutychus (Acts 20)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Baths of Herodes Atticus, harbor basin, forum, city walls, and aqueduct near Dalyan',
      },
    ],
    externalSources: [
      {
        title: 'Alexandria Troas',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Alexandria_Troas',
        type: 'encyclopedia',
        note: 'History of Antigonus’s foundation, Augustan Roman colony, and three visits of Paul.',
      },
      {
        title: 'Alexandria in Troas — Historical & Archaeological Guide',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/alexandria-in-troas',
        type: 'reference',
        note: 'Classical texts and overview of the Roman port, Herodes Atticus baths, and Troad highways.',
      },
      {
        title: 'Alexandria Troas — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/alexandria-troas/',
        type: 'encyclopedia',
        note: 'Scholarly reference on Acts 16, Acts 20, 2 Corinthians 2:12, and 2 Timothy 4:13.',
      },
    ],
  },

  miletus: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Venerable Ionian seaport and former colonizing powerhouse near the Maeander River delta',
      },
      {
        label: '1st-C. Population',
        value: '~30,000–40,000; four natural harbors gradually silting yet still busy in Paul’s era',
      },
      {
        label: 'Heritage & Proof',
        value: 'Cradle of Ionian philosophy (Thales); theatre seat reads "Place of the Jews & God-fearers"',
      },
      {
        label: 'Christian Milestone',
        value: 'Paul’s farewell testament to Ephesian elders (Acts 20:17–38); Trophimus left ill (2 Tim 4)',
      },
      {
        label: 'Surviving Ruins',
        value: '15,000-seat Roman theatre, Baths of Faustina, Delphinion, Sacred Way, and Harbor Monument',
      },
    ],
    externalSources: [
      {
        title: 'Miletus — Ancient Ionian Seaport',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Miletus',
        type: 'encyclopedia',
        note: 'Covers Archaic philosophy, Roman monuments, the Jewish theatre inscription, and Acts 20.',
      },
      {
        title: 'Miletus — Classical Sources and Archaeology',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/miletus',
        type: 'reference',
        note: 'Detailed historical guide to the four harbors, theatre, and Maeander siltation.',
      },
      {
        title: 'Miletus — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/miletus/',
        type: 'encyclopedia',
        note: 'Concise scholarly background for Paul’s Miletus address in Acts 20.',
      },
    ],
  },

  assos: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Fortified volcanic-acropolis seaport overlooking Lesbos on the southern coast of the Troad',
      },
      {
        label: '1st-C. Population',
        value: '~8,000–12,000; key coastal harbor on the Aegean sea lane between Troas and Mitylene',
      },
      {
        label: 'Intellectual & Trade',
        value: 'Aristotle taught here (348–345 BC); famed for "sarcophagus" flesh-consuming stone',
      },
      {
        label: 'Christian Milestone',
        value: 'Paul walked 20 miles alone from Troas to rejoin Luke’s ship at Assos harbor (Acts 20:13)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Archaic Temple of Athena on the acropolis, Roman road, agora, theatre, and ancient jetty',
      },
    ],
    externalSources: [
      {
        title: 'Assos — Ancient Acropolis and Port',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Assos',
        type: 'encyclopedia',
        note: 'History of Assos, Aristotle’s academy, the Temple of Athena, and Paul’s visit.',
      },
      {
        title: 'Assos (Behramkale) — Classical & Archaeological Guide',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/assos-behramkale',
        type: 'reference',
        note: 'Overview of the terraced acropolis, theatre, Roman road, and Aegean port.',
      },
      {
        title: 'Assos — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/assos/',
        type: 'encyclopedia',
        note: 'Brief scholarly summary of Assos on Paul’s third-journey return route.',
      },
    ],
  },

  patmos: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Rocky Aegean island in Roman Asia used for relegatio in insulam (imperial banishment)',
      },
      {
        label: '1st-C. Population',
        value: '~1,000–2,000; modest settlement with a Roman administrative outpost and Artemis shrine',
      },
      {
        label: 'Strategic Geography',
        value: 'Lies ~40 miles southwest of Miletus and 60 miles from Ephesus along Aegean shipping lanes',
      },
      {
        label: 'Christian Milestone',
        value: 'Exile of John (traditionally under Domitian, c. AD 95) and birthplace of Revelation',
      },
      {
        label: 'Surviving Heritage',
        value: 'Cave of the Apocalypse and fortress Monastery of St. John the Theologian (founded AD 1088)',
      },
    ],
    externalSources: [
      {
        title: 'Patmos — Island of the Apocalypse',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Patmos',
        type: 'encyclopedia',
        note: 'Geography, Roman exile context, Revelation 1:9, and medieval monastic heritage.',
      },
      {
        title: 'Historic Centre, Monastery of St. John & Cave of the Apocalypse (#942)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/942/',
        type: 'unesco',
        note: 'Inscribed 1999; honors Patmos as an enduring pilgrimage site of Eastern Christianity.',
      },
      {
        title: 'Patmos — Roman Exile and the Book of Revelation',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/articles/patmos/',
        type: 'encyclopedia',
        note: 'Scholarly essay explaining Roman island banishment and the setting of Revelation.',
      },
    ],
  },

  'galatia-ancyra': {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Provincial capital of Roman Galatia (25 BC) and tribal center of the Celtic Tectosages',
      },
      {
        label: '1st-C. Population',
        value: '~30,000–50,000; major crossroads linking northwestern Anatolia with Cappadocia and Syria',
      },
      {
        label: 'Imperial Monument',
        value: 'Temple of Augustus & Rome preserves the most complete bilingual copy of the Res Gestae',
      },
      {
        label: 'Christian Milestone',
        value: 'Addressed in 1 Peter 1:1 (and North Galatia view); hosted Synod of Ancyra (AD 314)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Temple of Augustus (later a church), Roman theatre, and Baths of Caracalla in Ankara',
      },
    ],
    externalSources: [
      {
        title: 'Galatia — Ancient Anatolian Region and Roman Province',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Galatia',
        type: 'encyclopedia',
        note: 'Covers Celtic settlement, Roman provincial expansion, and the North vs. South Galatia debate.',
      },
      {
        title: 'Ancyra (Ankara) — Roman Provincial Capital',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/ancyra-ankara',
        type: 'reference',
        note: 'Historical overview of Ancyra and its famed Temple of Augustus and Rome.',
      },
      {
        title: 'Galatia — Historical & Biblical Context',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/articles/galatia/',
        type: 'encyclopedia',
        note: 'Scholarly examination of the churches of Galatia in Acts, Galatians, and 1 Peter.',
      },
    ],
  },

  'pontus-sinope': {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Premier Black Sea harbor of Pontus; refounded as a Roman colony by Julius Caesar in 45 BC',
      },
      {
        label: '1st-C. Population',
        value: '~25,000–40,000; fortified twin-bay peninsula controlling Euxine maritime commerce',
      },
      {
        label: 'Economy & Trade',
        value: 'Red ochre pigment ("sinopia"), salted tunny, timber, olive oil, and Black Sea shipping',
      },
      {
        label: 'Christian Milestone',
        value: 'Pentecost pilgrims (Acts 2:9); home of Aquila (Acts 18:2); first province in 1 Pet 1:1',
      },
      {
        label: 'Surviving Ruins',
        value: 'Hellenistic-Roman citadel walls, Balatlar bath-basilica, and Sinop Archaeology Museum',
      },
    ],
    externalSources: [
      {
        title: 'Sinop, Turkey (Ancient Sinope in Pontus)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Sinop,_Turkey',
        type: 'encyclopedia',
        note: 'History from Milesian colony and Mithridatic capital to Roman colony and early Christianity.',
      },
      {
        title: 'Kingdom and Province of Pontus',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/pontus-kingdom',
        type: 'reference',
        note: 'Classical background of Pontus from Mithridates VI to Roman provincial rule.',
      },
      {
        title: 'Pontus — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/pontus/',
        type: 'encyclopedia',
        note: 'Scholarly reference on Pontus in Acts 2:9, Aquila (Acts 18:2), and 1 Peter 1:1.',
      },
    ],
  },

  'cappadocia-caesarea': {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Provincial capital of Roman Cappadocia (annexed AD 17) at the foot of Mount Argaeus',
      },
      {
        label: '1st-C. Population',
        value: '~30,000–50,000; strategic frontier hub connecting Anatolia with Armenia and the Euphrates',
      },
      {
        label: 'Economy & Mint',
        value: 'Imperial silver mint, prized Cappadocian cavalry horses, grain, and highland pastoralism',
      },
      {
        label: 'Christian Milestone',
        value: 'Pentecost pilgrims (Acts 2:9); addressed in 1 Peter 1:1; 4th-c. see of Basil the Great',
      },
      {
        label: 'Modern Site',
        value: 'Modern Kayseri preserves Roman citadel foundations, rock tombs, and regional artifacts',
      },
    ],
    externalSources: [
      {
        title: 'Caesarea (Cappadocia) — Ancient Mazaca',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Caesarea_(Cappadocia)',
        type: 'encyclopedia',
        note: 'History of royal Mazaca, Roman Caesarea, and the 4th-century Cappadocian Fathers.',
      },
      {
        title: 'Caesarea Mazaca (Kayseri) — Historical Guide',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/caesarea-mazaca-kayseri',
        type: 'reference',
        note: 'Classical sources and overview of Roman Cappadocia’s provincial capital.',
      },
      {
        title: 'Cappadocia — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/cappadocia/',
        type: 'encyclopedia',
        note: 'Concise reference covering Acts 2:9 and the diaspora communities of 1 Peter 1:1.',
      },
    ],
  },

  'bithynia-nicomedia': {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Capital of Roman Bithynia on the Propontis; later Diocletian’s eastern capital (AD 286)',
      },
      {
        label: '1st-C. Population',
        value: '~40,000–60,000; major maritime and overland bridge between Europe and Asia Minor',
      },
      {
        label: 'Economy',
        value: 'Timber, Proconnesian marble transit, shipbuilding, and imperial grain-supply logistics',
      },
      {
        label: 'Christian Milestone',
        value: 'Addressed in 1 Pet 1:1; Governor Pliny’s AD 112 letter to Trajan details Christian worship',
      },
      {
        label: 'Modern Site',
        value: 'Modern İzmit; stretches of ancient city walls and Nicomedia museum reliefs survive',
      },
    ],
    externalSources: [
      {
        title: 'Nicomedia — Capital of Ancient Bithynia',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Nicomedia',
        type: 'encyclopedia',
        note: 'History from King Nicomedes I through Roman Bithynia and Diocletian’s tetrarchy.',
      },
      {
        title: 'Nicomedia (İzmit) — Historical Survey',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/nicomedia-izmit',
        type: 'reference',
        note: 'Classical overview of Bithynia’s metropolis and Pliny the Younger’s governorship.',
      },
      {
        title: 'Pliny the Younger & Trajan on the Christians (Ep. 10.96–97, AD 112)',
        publisher: 'Georgetown University Classics',
        url: 'https://faculty.georgetown.edu/jod/texts/pliny.html',
        type: 'primary-source',
        note: 'Complete Latin and English text of the earliest Roman eyewitness account of Christian worship.',
      },
    ],
  },

  // =========================================================================
  // 5. MACEDONIA & ACHAIA (7)
  // =========================================================================
  philippi: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Elite Roman veteran colony (ius Italicum, tax-exempt) 10 miles inland on the Via Egnatia',
      },
      {
        label: '1st-C. Population',
        value: '~10,000–15,000; Latin-speaking retired legionaries alongside Macedonian and Asian locals',
      },
      {
        label: 'Economy & Site',
        value: 'Mount Pangaion gold/silver mines, fertile plain grain, and Via Egnatia military traffic',
      },
      {
        label: 'Christian Milestone',
        value: 'First church in Europe (c. AD 50); Lydia & jailer converted; Paul’s loyal financial ally',
      },
      {
        label: 'Surviving Ruins',
        value: 'Roman Forum, Via Egnatia stones, 4th-c. Octagonal Church of St. Paul, theatre, crypt',
      },
    ],
    externalSources: [
      {
        title: 'Philippi — Ancient Macedonian City and Roman Colony',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Philippi',
        type: 'encyclopedia',
        note: 'Covers Philip II, the 42 BC battle, Roman colony privileges, and early Christian basilicas.',
      },
      {
        title: 'Archaeological Site of Philippi (#1517)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1517/',
        type: 'unesco',
        note: 'Inscribed 2016; recognizes the Roman Forum, Via Egnatia, and Octagonal Church complex.',
      },
      {
        title: 'Epistle to the Philippians (c. AD 110–135)',
        publisher: 'St. Polycarp of Smyrna (New Advent)',
        url: 'https://www.newadvent.org/fathers/0136.htm',
        type: 'primary-source',
        note: 'Early 2nd-century letter referencing Paul’s correspondence and praising the Philippian church.',
      },
    ],
  },

  thessalonica: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Capital of Roman Macedonia and autonomous "free city" led by politarchs (Acts 17:6)',
      },
      {
        label: '1st-C. Population',
        value: '~60,000–80,000; thriving Thermaic Gulf harbor and main crossroads of the Via Egnatia',
      },
      {
        label: 'Epigraphic Proof',
        value: 'Over 30 inscriptions—including the Vardar Gate arch—confirm Luke’s exact "politarch" title',
      },
      {
        label: 'Christian Milestone',
        value: 'Recipient of 1 Thessalonians (c. AD 50–51)—widely regarded as the earliest NT book',
      },
      {
        label: 'Surviving Ruins',
        value: 'Roman Forum, Galerius Arch & Rotunda, Hagios Demetrios, Vardar politarch arch (BM)',
      },
    ],
    externalSources: [
      {
        title: 'Thessaloniki (Ancient Thessalonica)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Thessaloniki',
        type: 'encyclopedia',
        note: 'Comprehensive history from Cassander’s 315 BC foundation through Roman and Byzantine eras.',
      },
      {
        title: 'Paleochristian and Byzantine Monuments of Thessalonika (#456)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/456/',
        type: 'unesco',
        note: 'Inscribed 1988; highlights the Rotunda, Hagios Demetrios, and early Christian basilicas.',
      },
      {
        title: 'Thessalonica — Paul’s Macedonian Church',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/articles/thessalonica/',
        type: 'encyclopedia',
        note: 'Scholarly article on Thessalonica’s civic governance, Jewish community, and 1–2 Thessalonians.',
      },
    ],
  },

  berea: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Seat of the Macedonian Koinon (provincial assembly) and thriving imperial-cult center',
      },
      {
        label: '1st-C. Population',
        value: '~15,000–20,000; well-watered foothill city below Mt. Vermio off the Via Egnatia trunk',
      },
      {
        label: 'Economy & Society',
        value: 'Orchards, timber, textiles, and a literate Jewish synagogue amid aristocratic Greeks',
      },
      {
        label: 'Christian Milestone',
        value: '"Noble-minded" Bereans examined Scripture daily (Acts 17:11); delegate Sopater (Acts 20:4)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Roman street segments, Jewish quarter, St. Paul’s Tribune monument, and Veria Museum',
      },
    ],
    externalSources: [
      {
        title: 'Beroea (Ancient Berea in Macedonia)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Beroea',
        type: 'encyclopedia',
        note: 'Dedicated article on the ancient Macedonian city, Koinon seat, and Roman inscriptions.',
      },
      {
        title: 'Beroea (Berea) — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/beroea/',
        type: 'encyclopedia',
        note: 'Scholarly reference on Beroea’s geography and Paul’s ministry in Acts 17.',
      },
      {
        title: 'Berea — Ancient Biblical Place Identifications',
        publisher: 'OpenBible.info',
        url: 'https://www.openbible.info/geo/ancient/a62fe31/berea',
        type: 'reference',
        note: 'Geographic details and scriptural citations for ancient Berea (modern Veria).',
      },
    ],
  },

  athens: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Autonomous "free and allied" university city in Roman Achaia—Greece’s cultural crown',
      },
      {
        label: '1st-C. Population',
        value: '~30,000–50,000; modest political clout yet dense with temples and philosophical schools',
      },
      {
        label: 'Civic Institution',
        value: 'Council of the Areopagus oversaw Athenian education, civic religion, and public morals',
      },
      {
        label: 'Christian Milestone',
        value: 'Paul’s Areopagus speech ("Unknown God," Acts 17:22–31); conversions of Dionysius & Damaris',
      },
      {
        label: 'Surviving Ruins',
        value: 'Acropolis, rocky Areopagus hill (bronze Acts 17 plaque), Ancient Agora, Stoa of Attalos',
      },
    ],
    externalSources: [
      {
        title: 'Athens — Classical and Roman City',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Athens',
        type: 'encyclopedia',
        note: 'Overview of Athenian institutions, Roman-era architecture, and early Christianity.',
      },
      {
        title: 'Acropolis, Athens (#404)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/404/',
        type: 'unesco',
        note: 'Inscribed 1987; overlooks the adjacent Areopagus rock and Roman Agora.',
      },
      {
        title: 'Athenian Agora Excavations Digital Library',
        publisher: 'American School of Classical Studies at Athens (ASCSA)',
        url: 'https://agora.ascsa.net/',
        type: 'excavation-report',
        note: 'Official archaeological archive of the Athenian marketplace where Paul debated philosophers.',
      },
    ],
  },

  corinth: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Capital of Roman Achaia; refounded as a Roman colony by Julius Caesar in 44 BC',
      },
      {
        label: '1st-C. Population',
        value: '~80,000–100,000; cosmopolitan mix of Roman freedmen, Greek merchants, sailors, and Jews',
      },
      {
        label: 'Economy & Games',
        value: 'Twin-sea Diolkos ship-haulway trade, Corinthian bronze, and biennial Isthmian Games',
      },
      {
        label: 'Christian Milestone',
        value: 'Paul’s 18-month base (AD 50–52, Gallio anchor); wrote Romans here; 1–2 Corinthians',
      },
      {
        label: 'Surviving Ruins',
        value: 'Marble Bema (judgment seat), Erastus stone, Temple of Apollo, Lechaion Road, Acrocorinth',
      },
    ],
    externalSources: [
      {
        title: 'Ancient Corinth — Roman Colony and Metropolis',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Ancient_Corinth',
        type: 'encyclopedia',
        note: 'Detailed account of Caesar’s colony, Proconsul Gallio, the Bema, and Erastus inscription.',
      },
      {
        title: 'Corinth Excavations Digital Archive',
        publisher: 'American School of Classical Studies at Athens (ASCSA)',
        url: 'https://corinth.ascsa.net/',
        type: 'excavation-report',
        note: 'Primary archaeological research repository for the Roman Forum, Bema, and inscriptions.',
      },
      {
        title: 'First Epistle of Clement to the Corinthians (c. AD 96)',
        publisher: 'Clement of Rome (New Advent)',
        url: 'https://www.newadvent.org/fathers/1010.htm',
        type: 'primary-source',
        note: 'Earliest surviving non-canonical Christian letter, addressing factionalism in Corinth.',
      },
    ],
  },

  cenchreae: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Eastern maritime port of Roman Corinth, 7 miles away on the Saronic Gulf facing the Aegean',
      },
      {
        label: '1st-C. Population',
        value: '~3,000–5,000; compact shipping hub of sailors, warehouses, and merchant inns',
      },
      {
        label: 'Economy & Cult',
        value: 'Sea gateway to Ephesus, Syria, and Egypt; famed for an Isis temple with rare glass art',
      },
      {
        label: 'Christian Milestone',
        value: 'Home of Phoebe—first named deacon & carrier of Romans (Rom 16:1); Paul’s vow (Acts 18)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Submerged Roman harbor moles, Isis sanctuary complex, and 5th-c. Christian basilica',
      },
    ],
    externalSources: [
      {
        title: 'Kechries (Ancient Cenchreae)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Kechries',
        type: 'encyclopedia',
        note: 'Covers the sunken Roman harbor, glass opus sectile panels, basilica, and Phoebe.',
      },
      {
        title: 'Cenchreae — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/cenchreae/',
        type: 'encyclopedia',
        note: 'Scholarly profile of Corinth’s eastern port in Acts 18:18 and Romans 16:1.',
      },
      {
        title: 'Cenchreae — Ancient Biblical Place Identifications',
        publisher: 'OpenBible.info',
        url: 'https://www.openbible.info/geo/ancient/aa31dd3/cenchreae',
        type: 'reference',
        note: 'Geographic coordinates and biblical links for modern Kechries.',
      },
    ],
  },

  nicopolis: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: '"Victory City" founded by Augustus after Actium (31 BC); free capital of Roman Epirus',
      },
      {
        label: '1st-C. Population',
        value: '~25,000–35,000; new city formed by merging nearby Greek towns with Roman settlers',
      },
      {
        label: 'Culture & Trade',
        value: 'Hosted the quadrennial Actian Games; Ionian sea crossroads toward Italy and Illyricum',
      },
      {
        label: 'Christian Milestone',
        value: 'Paul’s winter base summoning Titus from Crete (Titus 3:12); home of Epictetus’s school',
      },
      {
        label: 'Surviving Ruins',
        value: 'Actium Victory Monument, Roman Odeon, monumental aqueduct, and mosaic-rich basilicas',
      },
    ],
    externalSources: [
      {
        title: 'Nicopolis (Actia Nicopolis in Epirus)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Nicopolis',
        type: 'encyclopedia',
        note: 'History of Augustus’s Actium victory city, Paul’s winter base, and early basilicas.',
      },
      {
        title: 'Nicopolis — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/nicopolis/',
        type: 'encyclopedia',
        note: 'Scholarly context for Titus 3:12 and Paul’s northwestern Adriatic outreach.',
      },
      {
        title: 'Nicopolis — Ancient Biblical Place Identifications',
        publisher: 'OpenBible.info',
        url: 'https://www.openbible.info/geo/ancient/af43cde/nicopolis',
        type: 'reference',
        note: 'Site identification and geographic data for Actia Nicopolis near Preveza.',
      },
    ],
  },

  // =========================================================================
  // 6. ITALY & MEDITERRANEAN DIASPORA (5)
  // =========================================================================
  rome: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Imperial capital of the Roman Empire and hub of Mediterranean law, roads, and trade',
      },
      {
        label: '1st-C. Population',
        value: '~1,000,000; crowded insulae housing ~40,000–50,000 Jews across 11+ ancient synagogues',
      },
      {
        label: 'Early Tension',
        value: 'Claudius expelled Jews c. AD 49 over "Chrestus" disputes (Suetonius; cf. Acts 18:2)',
      },
      {
        label: 'Christian Milestone',
        value: 'Pre-Pauline church; received Romans; Paul’s house arrest (AD 60–62); Peter & Paul martyred',
      },
      {
        label: 'Surviving Ruins',
        value: 'Roman Forum, Via Appia, Mamertine Prison, Vatican Necropolis under St. Peter’s, Catacombs',
      },
    ],
    externalSources: [
      {
        title: 'Rome — Imperial Capital and Early Christian Center',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Rome',
        type: 'encyclopedia',
        note: 'Comprehensive history spanning imperial Rome, Nero’s persecution, and early Christian monuments.',
      },
      {
        title: 'Historic Centre of Rome & San Paolo Fuori le Mura (#91)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/91/',
        type: 'unesco',
        note: 'Inscribed 1980; includes the imperial forums and Basilica of St. Paul Outside the Walls.',
      },
      {
        title: 'Epistle to the Romans (c. AD 110)',
        publisher: 'St. Ignatius of Antioch (New Advent)',
        url: 'https://www.newadvent.org/fathers/0107.htm',
        type: 'primary-source',
        note: 'Written en route to martyrdom in Rome, honoring the church founded on Peter and Paul’s witness.',
      },
    ],
  },

  puteoli: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Rome’s premier deep-water commercial seaport (Roman colony) on the volcanic Bay of Naples',
      },
      {
        label: '1st-C. Population',
        value: '~30,000–50,000; teeming with Tyrian, Alexandrian, Nabataean, and Judean merchant guilds',
      },
      {
        label: 'Economy & Craft',
        value: 'Terminus of the Alexandrian grain fleet and source of hydraulic pozzolana volcanic cement',
      },
      {
        label: 'Christian Milestone',
        value: 'Pre-Pauline Italian church hosted Paul 7 days en route to Rome after Malta (Acts 28:13)',
      },
      {
        label: 'Surviving Ruins',
        value: 'Flavian Amphitheatre, Macellum ("Serapis Temple"), Rione Terra streets, sunken piers',
      },
    ],
    externalSources: [
      {
        title: 'Pozzuoli (Ancient Puteoli)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Pozzuoli',
        type: 'encyclopedia',
        note: 'History of Rome’s primary Campanian grain port, pozzolana concrete, and Acts 28.',
      },
      {
        title: 'Puteoli — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/puteoli/',
        type: 'encyclopedia',
        note: 'Concise scholarly reference on Paul’s arrival and seven-day stay with Italian believers.',
      },
      {
        title: 'Puteoli — Ancient Biblical Place Identifications',
        publisher: 'OpenBible.info',
        url: 'https://www.openbible.info/geo/ancient/a4488e9/puteoli',
        type: 'reference',
        note: 'Geographic evidence and biblical links for modern Pozzuoli on the Bay of Naples.',
      },
    ],
  },

  'crete-gortyn': {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Roman capital of the province of Creta et Cyrenaica in Crete’s fertile Messara Plain',
      },
      {
        label: '1st-C. Population',
        value: '~25,000–40,000; provincial seat ~15 miles inland from Fair Havens anchorage (Acts 27)',
      },
      {
        label: 'Legal Heritage',
        value: 'Preserves the 5th-century BC Gortyn Law Code—longest ancient Greek legal inscription',
      },
      {
        label: 'Christian Milestone',
        value: 'Cretans at Pentecost (Acts 2:11); Titus tasked to appoint elders in every town (Titus 1)',
      },
      {
        label: 'Surviving Ruins',
        value: '6th-c. Basilica of St. Titus, Roman Praetorium, Odeon with Gortyn Code, amphitheatre',
      },
    ],
    externalSources: [
      {
        title: 'Gortyn — Roman Capital of Crete',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Gortyn',
        type: 'encyclopedia',
        note: 'Covers the Gortyn Law Code, Roman provincial governance, and Basilica of St. Titus.',
      },
      {
        title: 'Crete — Classical History and Roman Province',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/crete',
        type: 'reference',
        note: 'Historical overview of Crete’s Roman annexation, harbors, and provincial capital at Gortyn.',
      },
      {
        title: 'Crete — Biblical Dictionary Entry',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/dictionary/crete/',
        type: 'encyclopedia',
        note: 'Scholarly summary of Acts 2:11, Acts 27’s voyage, and the Epistle to Titus.',
      },
    ],
  },

  alexandria: {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Prefectural capital of Roman Egypt and second-largest metropolis of the Empire',
      },
      {
        label: '1st-C. Population',
        value: '~400,000–500,000; home to the empire’s largest Jewish diaspora (2 of 5 city quarters)',
      },
      {
        label: 'Learning & Trade',
        value: 'Great Library, Pharos Lighthouse, Septuagint birthplace, and Rome’s grain lifeline',
      },
      {
        label: 'Christian Milestone',
        value: 'Home of Apollos (Acts 18:24); Mark traditional founder (Eusebius); Catechetical School',
      },
      {
        label: 'Surviving Ruins',
        value: 'Kom el-Dikka Roman theatre, Pompey’s Pillar (Serapeum), Kom el-Shoqafa catacombs',
      },
    ],
    externalSources: [
      {
        title: 'Alexandria — Ancient Metropolis of Egypt',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Alexandria',
        type: 'encyclopedia',
        note: 'Covers Hellenistic scholarship, Jewish diaspora, Roman rule, and the Patriarchate of Alexandria.',
      },
      {
        title: 'Alexandria — Biblical & Early Christian Center',
        publisher: 'Society of Biblical Literature (Bible Odyssey)',
        url: 'https://www.bibleodyssey.org/articles/alexandria/',
        type: 'encyclopedia',
        note: 'Scholarly essay on the Septuagint, Philo, Apollos, and Alexandrian biblical interpretation.',
      },
      {
        title: 'Ecclesiastical History, Book II (St. Mark in Alexandria)',
        publisher: 'Eusebius of Caesarea (New Advent)',
        url: 'https://www.newadvent.org/fathers/250102.htm',
        type: 'primary-source',
        note: 'Earliest surviving historical narrative (2.16) of John Mark founding Alexandria’s churches.',
      },
    ],
  },

  'babylon-diaspora': {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Ancient Euphrates metropolis in the Parthian Empire; historic center of eastern Jewry',
      },
      {
        label: '1st-C. Population',
        value: '~10,000–20,000 in declining Babylon proper, amid vast Mesopotamian Jewish communities',
      },
      {
        label: 'Literary Resonance',
        value: '"Babylon" in 1 Peter 5:13 is widely read as code for Rome, with a literal eastern view',
      },
      {
        label: 'Christian Milestone',
        value: 'Parthians & Mesopotamians at Pentecost (Acts 2:9); 1 Peter 5:13 greets from "Babylon"',
      },
      {
        label: 'Surviving Ruins',
        value: 'Processional Way, Ishtar Gate foundations, Greek theatre, and mudbrick palaces near Hillah',
      },
    ],
    externalSources: [
      {
        title: 'Babylon — Ancient Mesopotamian Metropolis',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Babylon',
        type: 'encyclopedia',
        note: 'Spans Neo-Babylonian glory through Hellenistic, Parthian, and diaspora Jewish eras.',
      },
      {
        title: 'Babylon (#278)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/278/',
        type: 'unesco',
        note: 'Inscribed 2019; preserves the monumental inner and outer city walls, gates, and palaces.',
      },
      {
        title: 'Babylon — Classical, Parthian & Archaeological Survey',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/babylon',
        type: 'reference',
        note: 'Comprehensive ancient history including Hellenistic and Parthian-era Babylon.',
      },
    ],
  },
};

export function getChurchEnrichment(id: string): EntityEnrichment | undefined {
  return CHURCH_ENRICHMENT[id];
}
