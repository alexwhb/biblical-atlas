import type { BookGeoContext, ChapterLocationContext } from '../types/atlas';

export interface ChapterGeoContextResult {
  bookContext: BookGeoContext | null;
  chapterContext: ChapterLocationContext | null;
  /** Effective early-church IDs for this chapter (chapter-specific when defined, otherwise book primary) */
  churchIds: string[];
  /** Effective archaeological discovery IDs for this chapter (chapter-specific when defined, otherwise book primary) */
  discoveryIds: string[];
  /** Recommended geographic reading granularity for this chapter */
  granularity: 'chapter' | 'verse' | 'both';
}

export interface FeaturedStudyPassage {
  id: string;
  bookId: string;
  chapter: number;
  verse?: number;
  title: string;
  subtitle: string;
  reference: string;
  category: 'seven-churches' | 'acts-journeys' | 'epistles' | 'gospels' | 'old-testament';
  highlight: string;
  churchIds: string[];
  discoveryIds: string[];
}

export const BOOK_GEO_CONTEXTS: Record<string, BookGeoContext> = {
  // =========================================================================
  // OLD TESTAMENT — PENTATEUCH
  // =========================================================================
  genesis: {
    bookId: 'genesis',
    writtenDate: 'c. 1446–1406 BC (traditional); compiled through monarchic/exilic periods',
    traditionalAuthor: 'Moses',
    settingSummary:
      'Spans the entire Fertile Crescent — from Mesopotamia (Ur of the Chaldees and Haran) along the central ridge of Canaan (Shechem, Bethel, Hebron, Beersheba) down to the Nile Delta in Egypt (Goshen).',
    provenance: {
      placeName: 'Wilderness of Sinai / Plains of Moab',
      lat: 31.7683,
      lng: 35.7253,
      note: 'Traditionally composed by Moses during Israel’s wilderness journey prior to entering Canaan.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['ur-great-ziggurat', 'sychar-jacobs-well-gerizim', 'qumran-dead-sea-scrolls', 'nuzi-and-mari-tablets'],
    primaryRegions: ['Mesopotamia', 'Aram-Naharaim', 'Canaan', 'Negev', 'Egypt (Goshen)'],
    chapterContexts: {
      11: {
        title: 'Babel on the Plain of Shinar & Terah’s Journey from Ur to Haran',
        summary:
          'Traces humanity’s dispersion from the ziggurat-building cities of southern Mesopotamia (Shinar/Babylon) and introduces Abram’s family departing Ur of the Chaldees along the Euphrates caravan corridor to Haran in Upper Mesopotamia.',
        granularity: 'both',
        discoveryIds: ['ur-great-ziggurat', 'babylon-ishtar-gate', 'nuzi-and-mari-tablets'],
        keyPlaces: [
          {
            name: 'Babylon (Plain of Shinar)',
            lat: 32.5364,
            lng: 44.4208,
            role: 'setting',
            note: 'Alluvial southern Mesopotamia, famed for baked-brick ziggurats bound with bitumen (Gen 11:3).',
          },
          {
            name: 'Ur of the Chaldees',
            lat: 30.9627,
            lng: 46.1031,
            role: 'setting',
            note: 'Sumerian metropolis excavated by Leonard Woolley, dominated by the Great Ziggurat of Nanna.',
          },
          {
            name: 'Haran',
            lat: 36.865,
            lng: 39.0314,
            role: 'journey-stop',
            note: 'Major Upper Mesopotamian crossroads on the Balikh River where Terah settled and died (Gen 11:31–32).',
          },
        ],
      },
      12: {
        title: 'Abram’s Call: From Haran into Canaan and Down to Egypt',
        summary:
          'Follows Abram’s covenant migration southwest from Haran down the central hill-country spine of Canaan — building altars at Shechem and Bethel — before famine drives him temporarily to Egypt.',
        granularity: 'verse',
        discoveryIds: ['ur-great-ziggurat', 'sychar-jacobs-well-gerizim', 'nuzi-and-mari-tablets'],
        keyPlaces: [
          {
            name: 'Haran',
            lat: 36.865,
            lng: 39.0314,
            role: 'journey-stop',
            note: 'Point of departure at age 75 when Abram answered God’s promise (Gen 12:4).',
          },
          {
            name: 'Shechem (Oak of Moreh)',
            lat: 32.2139,
            lng: 35.2819,
            role: 'journey-stop',
            note: 'Strategic pass between Mt. Ebal and Mt. Gerizim; site of Abram’s first altar in Canaan (Gen 12:6–7).',
          },
          {
            name: 'Bethel & Ai',
            lat: 31.9269,
            lng: 35.2397,
            role: 'journey-stop',
            note: 'Highland ridge north of Jerusalem where Abram pitched his tent and called on the LORD (Gen 12:8).',
          },
          {
            name: 'Negev',
            lat: 31.2447,
            lng: 34.8408,
            role: 'journey-stop',
            note: 'Semi-arid southern steppe traversed en route toward Egypt during famine (Gen 12:9–10).',
          },
          {
            name: 'Nile Delta (Egypt)',
            lat: 30.8,
            lng: 31.8333,
            role: 'destination',
            note: 'Fertile Nile floodplain where Pharaoh’s court resided and Abram sought relief from famine (Gen 12:10–20).',
          },
        ],
      },
    },
  },

  exodus: {
    bookId: 'exodus',
    writtenDate: 'c. 1446–1406 BC (traditional)',
    traditionalAuthor: 'Moses',
    settingSummary:
      'Moves from the eastern Nile Delta (Goshen, Pithom, and Rameses) across the Red Sea (Yam Suph) into the rugged granite wilderness of the Sinai Peninsula, culminating in the covenant and Tabernacle at Mount Sinai.',
    provenance: {
      placeName: 'Sinai Peninsula / Plains of Moab',
      lat: 28.5392,
      lng: 33.975,
      note: 'Records Israel’s deliverance from Egypt and covenant formation at Mount Sinai.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: [
      'codex-sinaiticus-st-catherine',
      'qumran-dead-sea-scrolls',
      'merneptah-israel-stele',
      'serabit-el-khadim-proto-sinaitic',
    ],
    primaryRegions: ['Nile Delta (Goshen)', 'Sinai Peninsula', 'Midian'],
    chapterContexts: {
      14: {
        title: 'Crossing of the Red Sea (Yam Suph)',
        summary:
          'Israel encamps along Egypt’s eastern frontier canal and lake corridor between Migdol, Pi-hahiroth, and Baal-zephon, where Pharaoh’s chariot army pursues them into the parted waters of Yam Suph ("Sea of Reeds").',
        granularity: 'both',
        discoveryIds: ['qumran-dead-sea-scrolls', 'merneptah-israel-stele'],
        keyPlaces: [
          {
            name: 'Pi-Ramesses / Eastern Nile Delta',
            lat: 30.8,
            lng: 31.8333,
            role: 'mentioned',
            note: 'Ramesside Delta capital and chariot staging base from which Pharaoh launched his pursuit.',
          },
          {
            name: 'Yam Suph (Red Sea / Reed Sea Crossing Corridor)',
            lat: 30.25,
            lng: 32.55,
            role: 'setting',
            note: 'Eastern frontier lake-and-gulf barrier between Egypt and the Sinai wilderness (Exod 14:2, 21–29).',
          },
        ],
      },
      19: {
        title: 'Arrival & Theophany at Mount Sinai',
        summary:
          'Three months after leaving Egypt, Israel camps before Mount Sinai in the southern Sinai massif, where God establishes His covenant with Israel as a kingdom of priests and a holy nation.',
        granularity: 'chapter',
        discoveryIds: ['codex-sinaiticus-st-catherine', 'qumran-dead-sea-scrolls', 'serabit-el-khadim-proto-sinaitic'],
        keyPlaces: [
          {
            name: 'Mount Sinai (Jebel Musa)',
            lat: 28.5392,
            lng: 33.975,
            role: 'setting',
            note: 'Traditional site of Mount Sinai; Saint Catherine’s Monastery at its base preserved Codex Sinaiticus for centuries.',
          },
        ],
      },
    },
  },

  leviticus: {
    bookId: 'leviticus',
    writtenDate: 'c. 1445–1406 BC (traditional)',
    traditionalAuthor: 'Moses',
    settingSummary:
      'Unfolds entirely at the foot of Mount Sinai inside and around the newly erected Tabernacle, prescribing Israel’s sacrificial liturgy, priestly holiness, and festival calendar before the march to Canaan.',
    provenance: {
      placeName: 'Wilderness of Sinai',
      lat: 28.5392,
      lng: 33.975,
      note: 'Spoken by the LORD from the Tent of Meeting at Mount Sinai (Lev 1:1; 27:34).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['qumran-dead-sea-scrolls', 'en-gedi-leviticus-scroll'],
    primaryRegions: ['Sinai Peninsula'],
    chapterContexts: {
      1: {
        title: 'Burnt Offerings at the Tent of Meeting & the En-Gedi Leviticus Scroll',
        summary:
          'Opens with the LORD calling Moses from the Tent of Meeting at Mount Sinai to prescribe the burnt offering (Lev 1:1–17). Remarkably, a charred parchment scroll excavated from the destroyed ancient synagogue ark at En-Gedi by the Dead Sea was digitally unrolled via micro-CT scanning in 2015–2016, revealing the opening verses of Leviticus 1–2 letter-for-letter identical to the traditional Masoretic consonantal text.',
        granularity: 'chapter',
        discoveryIds: ['en-gedi-leviticus-scroll', 'qumran-dead-sea-scrolls'],
        keyPlaces: [
          {
            name: 'Mount Sinai (Tent of Meeting)',
            lat: 28.5392,
            lng: 33.975,
            role: 'setting',
            note: 'Wilderness sanctuary where Moses received the Levitical sacrificial instructions (Lev 1:1).',
          },
          {
            name: 'En-Gedi Synagogue (Dead Sea Shore)',
            lat: 31.4547,
            lng: 35.3886,
            role: 'mentioned',
            note: 'Oasis synagogue whose Torah ark yielded the carbonized scroll of Leviticus 1–2, virtually unwrapped by 3D X-ray microtomography.',
          },
        ],
      },
    },
  },

  numbers: {
    bookId: 'numbers',
    writtenDate: 'c. 1406 BC (traditional)',
    traditionalAuthor: 'Moses',
    settingSummary:
      'Follows Israel’s 38-year wilderness trek from Mount Sinai north to Kadesh-barnea in the Wilderness of Paran, around Edom and Moab, and onto the Plains of Moab opposite Jericho.',
    provenance: {
      placeName: 'Plains of Moab',
      lat: 31.7683,
      lng: 35.7253,
      note: 'Concludes at the Israelite encampment east of the Jordan River opposite Jericho (Num 36:13).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: [
      'ketef-hinnom-silver-scrolls',
      'mesha-stele-moabite-stone',
      'qumran-dead-sea-scrolls',
      'deir-alla-balaam-inscription',
    ],
    primaryRegions: ['Sinai Peninsula', 'Wilderness of Paran (Kadesh-barnea)', 'Edom', 'Transjordan & Moab'],
    chapterContexts: {
      6: {
        title: 'The Nazirite Vow & the Aaronic Priestly Blessing',
        summary:
          'Set at the Sinai encampment, Numbers 6 concludes with the Aaronic Priestly Blessing (Num 6:24–26) — the oldest biblical text ever recovered archaeologically, inscribed in Paleo-Hebrew on two tiny silver scrolls from Ketef Hinnom in Jerusalem (c. 600 BC).',
        granularity: 'chapter',
        discoveryIds: ['ketef-hinnom-silver-scrolls'],
        keyPlaces: [
          {
            name: 'Mount Sinai Encampment',
            lat: 28.5392,
            lng: 33.975,
            role: 'setting',
            note: 'Narrative setting where Aaron and his sons received the blessing formula for Israel.',
          },
          {
            name: 'Ketef Hinnom (Jerusalem)',
            lat: 31.7689,
            lng: 35.2253,
            role: 'mentioned',
            note: 'First Temple burial cave southwest of Jerusalem where the c. 600 BC silver amulet scrolls containing Num 6:24–26 were excavated in 1979.',
          },
        ],
      },
      22: {
        title: 'Plains of Moab, Balaam Son of Beor & the Deir Alla Inscription',
        summary:
          'As Israel encamps on the Plains of Moab opposite Jericho, King Balak summons the famous diviner Balaam son of Beor from Pethor by the Euphrates to curse Israel. In 1967, Dutch archaeologists at Tell Deir Alla in the eastern Jordan Valley uncovered an 8th-century BC wall-plaster ink inscription explicitly titled the prophecies of "Balaam son of Beor, a seer of the gods."',
        granularity: 'both',
        discoveryIds: ['deir-alla-balaam-inscription', 'mesha-stele-moabite-stone'],
        keyPlaces: [
          {
            name: 'Plains of Moab (East of the Jordan)',
            lat: 31.7683,
            lng: 35.7253,
            role: 'setting',
            note: 'Israel’s staging camp overlooking Jericho before entering Canaan (Num 22:1).',
          },
          {
            name: 'Tell Deir Alla (Jordan Valley)',
            lat: 32.1972,
            lng: 35.6219,
            role: 'mentioned',
            note: 'Transjordanian site where the c. 800 BC Aramaic plaster inscription naming "Balaam son of Beor" was excavated.',
          },
        ],
      },
    },
  },

  deuteronomy: {
    bookId: 'deuteronomy',
    writtenDate: 'c. 1406 BC (traditional)',
    traditionalAuthor: 'Moses',
    settingSummary:
      'Moses’s farewell covenant addresses delivered on the Plains of Moab overlooking the Jordan Valley, closing with his panoramic view of the Promised Land from Mount Nebo.',
    provenance: {
      placeName: 'Plains of Moab (Mount Nebo)',
      lat: 31.7683,
      lng: 35.7253,
      note: 'Delivered east of the Jordan River in the territory of Moab before Moses’s death on Mount Nebo (Deut 1:1, 5; 34:1).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['ketef-hinnom-silver-scrolls', 'qumran-dead-sea-scrolls', 'aleppo-and-leningrad-codices'],
    primaryRegions: ['Plains of Moab', 'Mount Nebo', 'Jordan Valley', 'Canaan'],
  },

  // =========================================================================
  // OLD TESTAMENT — HISTORICAL BOOKS
  // =========================================================================
  joshua: {
    bookId: 'joshua',
    writtenDate: 'c. 1380–1050 BC',
    traditionalAuthor: 'Joshua',
    settingSummary:
      'Narrates Israel’s crossing of the Jordan River at Gilgal, military campaigns across the central highlands (Jericho, Ai, Gibeon), the southern Shephelah (Lachish, Hebron), and northern Galilee (Hazor), followed by tribal land allotments and covenant renewal at Shechem.',
    provenance: {
      placeName: 'Shiloh / Shechem (Canaan)',
      lat: 32.0558,
      lng: 35.2894,
      note: 'Records the settlement and tribal boundary archives centered on Shiloh and Shechem.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: [
      'jericho-tell-es-sultan',
      'megiddo-hazor-solomonic-gates',
      'sychar-jacobs-well-gerizim',
      'amarna-letters-canaan',
      'shiloh-tabernacle-excavations',
      'ekron-royal-dedicatory-inscription',
    ],
    primaryRegions: ['Jordan Valley', 'Central Hill Country', 'Judean Shephelah', 'Galilee', 'Transjordan'],
    chapterContexts: {
      6: {
        title: 'The Fall of Jericho (Tell es-Sultan)',
        summary:
          'At the strategic oasis guarding the ascent from the Jordan Valley into the central hills, Israel encircles Jericho for seven days. Excavations at Tell es-Sultan have uncovered massive stone revetment walls, fallen mudbricks, a fierce burn layer, and grain jars from Bronze Age destruction strata — sparking vigorous scholarly debate over the chronology of the conquest.',
        granularity: 'both',
        discoveryIds: ['jericho-tell-es-sultan', 'amarna-letters-canaan'],
        keyPlaces: [
          {
            name: 'Jericho (Tell es-Sultan)',
            lat: 31.8711,
            lng: 35.4444,
            role: 'setting',
            note: 'Ancient oasis city in the Jordan Rift Valley (250 m below sea level), extensively excavated by Garstang, Kenyon, and Italian-Palestinian teams.',
          },
          {
            name: 'Gilgal',
            lat: 31.883,
            lng: 35.475,
            role: 'journey-stop',
            note: 'Israel’s base camp east of Jericho where the Ark of the Covenant returned after each circuit.',
          },
        ],
      },
    },
  },

  judges: {
    bookId: 'judges',
    writtenDate: 'c. 1050–1000 BC',
    traditionalAuthor: 'Samuel (traditional)',
    settingSummary:
      'Cycles of tribal conflict across the Jezreel Valley (Mount Tabor, Kishon, Megiddo), the central hills (Shiloh, Shechem, Ophrah), Transjordan (Gilead), and the Philistine coastal frontier (Zorah, Ashkelon, Gaza).',
    provenance: {
      placeName: 'Central Hill Country of Israel',
      lat: 32.0558,
      lng: 35.2894,
      note: 'Compiled in the early monarchy looking back on the pre-monarchic tribal confederacy ("in those days there was no king in Israel").',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: [
      'megiddo-hazor-solomonic-gates',
      'tel-dan-house-of-david-stele',
      'merneptah-israel-stele',
      'shiloh-tabernacle-excavations',
    ],
    primaryRegions: ['Jezreel Valley', 'Central Highlands', 'Philistine Coastal Plain', 'Gilead', 'Upper Galilee'],
  },

  ruth: {
    bookId: 'ruth',
    writtenDate: 'c. 1010–950 BC',
    traditionalAuthor: 'Samuel (traditional)',
    settingSummary:
      'An intimate journey from the plateau of Moab across the Dead Sea rim back to the terraced barley fields and city gate of Bethlehem in Judah.',
    provenance: {
      placeName: 'Bethlehem / Judah',
      lat: 31.7043,
      lng: 35.2076,
      note: 'Preserves the ancestral lineage of King David centered in Bethlehem of Judah.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['bethlehem-nativity-mosaics', 'tel-dan-house-of-david-stele'],
    primaryRegions: ['Moab', 'Judean Hill Country (Bethlehem)'],
  },

  '1-samuel': {
    bookId: '1-samuel',
    writtenDate: 'c. 970–930 BC',
    traditionalAuthor: 'Samuel, Nathan, and Gad',
    settingSummary:
      'Transitions Israel from the Shiloh sanctuary to the early monarchy across Ramah, Gibeah, Mizpah, the Valley of Elah, the Philistine pentapolis, the Judean wilderness (En-gedi, Ziph), and Mount Gilboa.',
    provenance: {
      placeName: 'Judah / Jerusalem',
      lat: 31.7767,
      lng: 35.2345,
      note: 'Compiled from early prophetic chronicles of Samuel, Nathan, and Gad (1 Chr 29:29).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: [
      'tel-dan-house-of-david-stele',
      'shiloh-tabernacle-excavations',
      'khirbet-qeiyafa-ostracon',
      'tell-es-safi-goliath-ostracon',
      'ekron-royal-dedicatory-inscription',
    ],
    primaryRegions: ['Ephraim & Benjamin Highlands', 'Judean Shephelah', 'Judean Wilderness', 'Jezreel Valley'],
    chapterContexts: {
      17: {
        title: 'Valley of Elah: David, Goliath, Khirbet Qeiyafa & Philistine Gath',
        summary:
          'Israelite and Philistine battle lines face off across the strategic Valley of Elah between Socoh and Azekah, right beside the excavated 10th-century BC double-gated Judean fortress of Khirbet Qeiyafa (biblical Shaaraim, 1 Sam 17:52) — where an early Hebrew ink ostracon was found — and 12 km east of Goliath’s hometown of Gath (Tell es-Safi), whose Iron Age strata yielded a Philistine pottery sherd bearing the Indo-European name stem parallel to "Goliath."',
        granularity: 'both',
        discoveryIds: [
          'khirbet-qeiyafa-ostracon',
          'tell-es-safi-goliath-ostracon',
          'ekron-royal-dedicatory-inscription',
          'tel-dan-house-of-david-stele',
        ],
        keyPlaces: [
          {
            name: 'Valley of Elah & Khirbet Qeiyafa (Shaaraim)',
            lat: 31.6967,
            lng: 34.9578,
            role: 'setting',
            note: 'Fortified 10th-century BC Shephelah border city overlooking the Valley of Elah battlefield (1 Sam 17:1–2, 52).',
          },
          {
            name: 'Gath of the Philistines (Tell es-Safi)',
            lat: 31.7,
            lng: 34.847,
            role: 'mentioned',
            note: 'Dominant Iron Age Philistine metropolis and hometown of Goliath, where the "Goliath" ostracon was excavated (1 Sam 17:4).',
          },
        ],
      },
    },
  },

  '2-samuel': {
    bookId: '2-samuel',
    writtenDate: 'c. 970–930 BC',
    traditionalAuthor: 'Nathan and Gad (traditional)',
    settingSummary:
      'Tracks David’s reign from Hebron to the capture of Jebusite Jerusalem as his new royal capital, his military campaigns against Philistia, Moab, Aram-Damascus, and Ammon, and Absalom’s flight across the Jordan to Mahanaim.',
    provenance: {
      placeName: 'Jerusalem',
      lat: 31.7767,
      lng: 35.2345,
      note: 'Royal court chronicle anchored in David’s newly established capital, the City of David.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['tel-dan-house-of-david-stele'],
    primaryRegions: ['Judah (Hebron & Jerusalem)', 'Judean Shephelah', 'Transjordan', 'Aram-Damascus'],
    chapterContexts: {
      5: {
        title: 'David Captures Jerusalem & Establishes the City of David',
        summary:
          'Anointed king over all Israel at Hebron, David captures the Jebusite stronghold of Zion on Jerusalem’s southeastern spur and defeats the Philistines in the Valley of Rephaim.',
        granularity: 'both',
        discoveryIds: ['tel-dan-house-of-david-stele'],
        keyPlaces: [
          {
            name: 'Hebron',
            lat: 31.5247,
            lng: 35.1107,
            role: 'journey-stop',
            note: 'David’s capital for seven and a half years before uniting all twelve tribes (2 Sam 5:1–5).',
          },
          {
            name: 'Jerusalem (City of David)',
            lat: 31.7736,
            lng: 35.2356,
            role: 'setting',
            note: 'Strategically neutral Jebusite ridge captured by David to serve as the political and religious capital of united Israel.',
          },
        ],
      },
      7: {
        title: 'The Davidic Covenant — "House of David"',
        summary:
          'In his cedar palace in Jerusalem, David receives Nathan’s oracle promising an enduring "house" (dynasty). A century later, an Aramean victory monument at Tel Dan explicitly names the Judean dynasty "bytdwd" ("House of David"), providing the earliest extra-biblical attestation of David.',
        granularity: 'chapter',
        discoveryIds: ['tel-dan-house-of-david-stele'],
        keyPlaces: [
          {
            name: 'Jerusalem (City of David)',
            lat: 31.7736,
            lng: 35.2356,
            role: 'setting',
            note: 'Royal court where Nathan delivered God’s dynastic covenant promise (2 Sam 7:11–16).',
          },
          {
            name: 'Tel Dan',
            lat: 33.2492,
            lng: 35.6522,
            role: 'mentioned',
            note: 'Northernmost city of Israel where the 9th-century BC Aramean stele naming the "House of David" was discovered in 1993.',
          },
        ],
      },
    },
  },

  '1-kings': {
    bookId: '1-kings',
    writtenDate: 'c. 560–540 BC (compiled from royal annals)',
    traditionalAuthor: 'Jeremiah / Deuteronomistic Historian',
    settingSummary:
      'Opens with Solomon’s Temple and administrative fortification network across Jerusalem, Hazor, Megiddo, and Gezer, then follows the divided kingdoms of Judah (Jerusalem) and Israel (Shechem, Tirzah, Samaria) alongside Elijah’s ministry from Mount Carmel to Horeb.',
    provenance: {
      placeName: 'Jerusalem / Babylon',
      lat: 31.7767,
      lng: 35.2345,
      note: 'Compiled from the Book of the Acts of Solomon and the royal chronicles of Israel and Judah.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: [
      'megiddo-hazor-solomonic-gates',
      'tel-dan-house-of-david-stele',
      'gezer-calendar-tablet',
      'karnak-shishak-relief',
      'kurkh-monolith-ahab',
      'samaria-ivory-plaques',
    ],
    primaryRegions: ['Jerusalem & Judah', 'Samaria & Northern Israel', 'Jezreel Valley', 'Phoenicia (Tyre & Sidon)', 'Aram-Damascus'],
    chapterContexts: {
      9: {
        title: 'Solomon’s Fortified Chariot Cities: Hazor, Megiddo & Gezer',
        summary:
          '1 Kings 9:15 explicitly lists Solomon’s royal building program at Jerusalem, Hazor, Megiddo, and Gezer, alongside maritime trade from Ezion-geber on the Red Sea. Excavations at Hazor, Megiddo, and Gezer revealed strikingly similar six-chambered Iron Age gateway complexes guarding Israel’s key trade corridors.',
        granularity: 'both',
        discoveryIds: ['megiddo-hazor-solomonic-gates', 'gezer-calendar-tablet'],
        keyPlaces: [
          {
            name: 'Jerusalem (Temple & Palace)',
            lat: 31.7781,
            lng: 35.2354,
            role: 'setting',
            note: 'Completed 20-year Temple and royal palace complex on Mount Moriah (1 Kgs 9:1–10).',
          },
          {
            name: 'Hazor (Tel Hazor)',
            lat: 33.0169,
            lng: 35.5681,
            role: 'mentioned',
            note: 'Northern fortress guarding the Via Maris approach from Syria; features a six-chambered gate.',
          },
          {
            name: 'Megiddo (Tel Megiddo)',
            lat: 32.5853,
            lng: 35.1844,
            role: 'mentioned',
            note: 'Commanding pass over the Jezreel Valley with monumental Iron Age gates and administrative complexes.',
          },
          {
            name: 'Gezer (Tel Gezer)',
            lat: 31.8589,
            lng: 34.9189,
            role: 'mentioned',
            note: 'Strategic Shephelah fortress gifted by Pharaoh and fortified with a matching six-chambered gate.',
          },
        ],
      },
    },
  },

  '2-kings': {
    bookId: '2-kings',
    writtenDate: 'c. 560–540 BC',
    traditionalAuthor: 'Jeremiah / Deuteronomistic Historian',
    settingSummary:
      'Chronicles the climax of the divided monarchy against the backdrop of rising Near Eastern empires — Moab, Aram-Damascus, Assyria (Nineveh), and Babylon — including the fall of Samaria (722 BC), Sennacherib’s siege of Lachish and Jerusalem (701 BC), and Babylon’s destruction of Jerusalem (586 BC).',
    provenance: {
      placeName: 'Babylon / Judah',
      lat: 32.5364,
      lng: 44.4208,
      note: 'Final edition completed in exile after Jehoiachin’s release in Babylon (561 BC; 2 Kgs 25:27–30).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: [
      'hezekiahs-tunnel-siloam-inscription',
      'mesha-stele-moabite-stone',
      'lachish-reliefs-and-letters',
      'nineveh-sennacherib-palace',
      'tel-dan-house-of-david-stele',
      'babylon-ishtar-gate',
      'black-obelisk-shalmaneser-jehu',
      'sennacherib-taylor-prism',
      'king-hezekiah-royal-bulla',
      'isaiah-prophet-bulla',
      'tel-arad-house-of-yhwh',
      'babylonian-chronicle-jerusalem-597',
      'jehoiachin-rations-tablets',
    ],
    primaryRegions: ['Judah & Jerusalem', 'Samaria & Israel', 'Moab', 'Assyria (Nineveh)', 'Babylon'],
    chapterContexts: {
      3: {
        title: 'Moab’s Rebellion & the Mesha Stele',
        summary:
          'King Mesha of Moab rebels against Israel’s Omride dynasty after Ahab’s death, prompting a coalition campaign of Israel, Judah, and Edom into Moab. The 9th-century BC Mesha Stele (Moabite Stone), found at Dibon, gives Mesha’s own first-person royal account naming King Omri, YHWH, and Israelite towns.',
        granularity: 'both',
        discoveryIds: ['mesha-stele-moabite-stone'],
        keyPlaces: [
          {
            name: 'Dibon (Capital of Moab)',
            lat: 31.5019,
            lng: 35.7767,
            role: 'setting',
            note: 'Royal capital where King Mesha erected his black basalt victory stele around 840 BC.',
          },
          {
            name: 'Kir-hareseth (Karak)',
            lat: 31.1806,
            lng: 35.7019,
            role: 'journey-stop',
            note: 'Hilltop Moabite fortress besieged by the Israelite-Judean coalition (2 Kgs 3:25–27).',
          },
          {
            name: 'Samaria',
            lat: 32.2764,
            lng: 35.195,
            role: 'mentioned',
            note: 'Omride capital of Israel from which King Jehoram marched against Moab.',
          },
        ],
      },
      18: {
        title: 'Sennacherib’s Invasion of Judah & the Siege of Lachish (701 BC)',
        summary:
          'Assyrian King Sennacherib sweeps through Judah’s fortified Shephelah cities and sets up his military headquarters at Lachish while sending the Rabshakeh to demand Jerusalem’s surrender. Sennacherib’s own palace reliefs from Nineveh vividly depict the siege ramp and capture of Lachish.',
        granularity: 'both',
        discoveryIds: [
          'lachish-reliefs-and-letters',
          'nineveh-sennacherib-palace',
          'hezekiahs-tunnel-siloam-inscription',
          'sennacherib-taylor-prism',
          'king-hezekiah-royal-bulla',
          'tel-arad-house-of-yhwh',
        ],
        keyPlaces: [
          {
            name: 'Lachish (Tel Lachish)',
            lat: 31.565,
            lng: 34.8492,
            role: 'setting',
            note: 'Second-most-important city in Judah; still preserves the only surviving Assyrian siege ramp in the ancient Near East (2 Kgs 18:14, 17).',
          },
          {
            name: 'Jerusalem (Conduit of the Upper Pool)',
            lat: 31.7767,
            lng: 35.2345,
            role: 'destination',
            note: 'Fortified capital where the Rabshakeh taunted Hezekiah’s officials in Hebrew before the city walls (2 Kgs 18:17–37).',
          },
        ],
      },
      19: {
        title: 'Deliverance of Jerusalem & Sennacherib’s Return to Nineveh',
        summary:
          'Isaiah promises Jerusalem will not fall to Assyria; Sennacherib withdraws without breaching the city — corroborating Sennacherib’s Prism, which boasts of shutting Hezekiah up "like a caged bird" but never claims Jerusalem’s capture — and returns to Nineveh, where he is later assassinated.',
        granularity: 'both',
        discoveryIds: [
          'nineveh-sennacherib-palace',
          'lachish-reliefs-and-letters',
          'sennacherib-taylor-prism',
          'isaiah-prophet-bulla',
          'king-hezekiah-royal-bulla',
        ],
        keyPlaces: [
          {
            name: 'Jerusalem (Temple of the LORD)',
            lat: 31.7781,
            lng: 35.2354,
            role: 'setting',
            note: 'Where Hezekiah spread Sennacherib’s threatening letter before the LORD and received Isaiah’s oracle.',
          },
          {
            name: 'Nineveh (Southwest Palace)',
            lat: 36.3594,
            lng: 43.1528,
            role: 'destination',
            note: 'Assyrian imperial capital where Sennacherib returned and decorated his palace with the Lachish reliefs (2 Kgs 19:36–37).',
          },
        ],
      },
      20: {
        title: 'Hezekiah’s Water Tunnel & the Pool of Siloam',
        summary:
          'Closes Hezekiah’s reign by noting "how he made the pool and the conduit and brought water into the city" (2 Kgs 20:20). The 533-meter S-curved rock-cut tunnel from the Gihon Spring to the Pool of Siloam still carries water today, and the Siloam Inscription carved inside describes the two teams of stonecutters meeting pickaxe to pickaxe.',
        granularity: 'chapter',
        discoveryIds: [
          'hezekiahs-tunnel-siloam-inscription',
          'babylon-ishtar-gate',
          'king-hezekiah-royal-bulla',
          'isaiah-prophet-bulla',
        ],
        keyPlaces: [
          {
            name: 'Hezekiah’s Tunnel & Pool of Siloam (Jerusalem)',
            lat: 31.7706,
            lng: 35.2351,
            role: 'setting',
            note: 'Engineering marvel cut beneath the City of David to secure Jerusalem’s water supply inside the walls (2 Kgs 20:20).',
          },
          {
            name: 'Babylon',
            lat: 32.5364,
            lng: 44.4208,
            role: 'mentioned',
            note: 'Source of Merodach-baladan’s envoys, foreshadowing Judah’s eventual exile to Babylon (2 Kgs 20:12–18).',
          },
        ],
      },
    },
  },

  '1-chronicles': {
    bookId: '1-chronicles',
    writtenDate: 'c. 450–400 BC',
    traditionalAuthor: 'Ezra / The Chronicler',
    settingSummary:
      'Retells Israel’s sacred genealogy and King David’s reign for the post-exilic community in Yehud (Judah), focusing on Jerusalem, the Ark of the Covenant, Levitical worship, and preparations for the Temple.',
    provenance: {
      placeName: 'Jerusalem (Persian Province of Yehud)',
      lat: 31.7767,
      lng: 35.2345,
      note: 'Composed in post-exilic Jerusalem to ground the restored community in Davidic and Levitical heritage.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['tel-dan-house-of-david-stele', 'cyrus-cylinder-babylon'],
    primaryRegions: ['Jerusalem & Yehud', 'Tribal Territories of Israel'],
  },

  '2-chronicles': {
    bookId: '2-chronicles',
    writtenDate: 'c. 450–400 BC',
    traditionalAuthor: 'Ezra / The Chronicler',
    settingSummary:
      'Centers on the Jerusalem Temple from Solomon’s dedication through Hezekiah’s and Josiah’s reforms, concluding with Babylon’s exile and Cyrus the Great’s 539/538 BC edict permitting the return to Jerusalem.',
    provenance: {
      placeName: 'Jerusalem (Persian Province of Yehud)',
      lat: 31.7767,
      lng: 35.2345,
      note: 'Written in post-exilic Judah, ending directly with Cyrus’s decree of restoration (2 Chr 36:22–23).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: [
      'hezekiahs-tunnel-siloam-inscription',
      'lachish-reliefs-and-letters',
      'megiddo-hazor-solomonic-gates',
      'cyrus-cylinder-babylon',
      'babylon-ishtar-gate',
      'karnak-shishak-relief',
      'lmlk-royal-jar-handles',
      'sennacherib-taylor-prism',
    ],
    primaryRegions: ['Jerusalem & Judah', 'Judean Shephelah (Lachish)', 'Babylon'],
    chapterContexts: {
      32: {
        title: 'Hezekiah’s Fortifications, Broad Wall & Siloam Water Tunnel',
        summary:
          'Gives the fullest account of Hezekiah’s defensive engineering against Sennacherib’s 701 BC invasion: stopping up springs outside Jerusalem, constructing the Broad Wall, and diverting the upper outlet of the Gihon Spring west to the City of David (2 Chr 32:3–4, 30).',
        granularity: 'chapter',
        discoveryIds: [
          'hezekiahs-tunnel-siloam-inscription',
          'lachish-reliefs-and-letters',
          'nineveh-sennacherib-palace',
          'sennacherib-taylor-prism',
          'lmlk-royal-jar-handles',
          'king-hezekiah-royal-bulla',
        ],
        keyPlaces: [
          {
            name: 'Gihon Spring & Hezekiah’s Tunnel (Jerusalem)',
            lat: 31.7728,
            lng: 35.2364,
            role: 'setting',
            note: 'Water diversion engineered to deny Assyria surface water while bringing the Gihon safely inside Jerusalem’s walls (2 Chr 32:30).',
          },
          {
            name: 'Lachish (Tel Lachish)',
            lat: 31.565,
            lng: 34.8492,
            role: 'mentioned',
            note: 'Assyrian siege base from which Sennacherib sent officers to intimidate Jerusalem (2 Chr 32:9).',
          },
        ],
      },
    },
  },

  ezra: {
    bookId: 'ezra',
    writtenDate: 'c. 450–400 BC',
    traditionalAuthor: 'Ezra',
    settingSummary:
      'Traces two waves of Jewish exiles returning from Persian-ruled Babylon across the Euphrates corridor ("Beyond the River") to rebuild the Temple and restore Torah life in Jerusalem.',
    provenance: {
      placeName: 'Jerusalem (Yehud)',
      lat: 31.7767,
      lng: 35.2345,
      note: 'Incorporates official Achaemenid Persian royal archives and Ezra’s memoirs in Jerusalem.',
    },
    destination: {
      placeName: 'Jerusalem (Second Temple)',
      lat: 31.7781,
      lng: 35.2354,
      note: 'Focus of the returning exiles’ rebuilding mission under Zerubbabel, Jeshua, and Ezra.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['cyrus-cylinder-babylon', 'babylon-ishtar-gate'],
    primaryRegions: ['Babylon & Persia', 'Transeuphrates', 'Jerusalem & Yehud'],
    chapterContexts: {
      1: {
        title: 'Cyrus’s Edict of Return & the Cyrus Cylinder (538 BC)',
        summary:
          'In his first regnal year after conquering Babylon (539 BC), Persian King Cyrus II authorizes Jewish exiles to return and rebuild the Temple in Jerusalem. The clay Cyrus Cylinder discovered in Babylon in 1879 independently confirms Cyrus’s imperial policy of repatriating displaced peoples and restoring their sanctuaries.',
        granularity: 'both',
        discoveryIds: ['cyrus-cylinder-babylon', 'babylon-ishtar-gate'],
        keyPlaces: [
          {
            name: 'Babylon (Esagila Temple Precinct)',
            lat: 32.5364,
            lng: 44.4208,
            role: 'setting',
            note: 'Site where the Akkadian Cyrus Cylinder was buried as a foundation deposit proclaiming religious repatriation.',
          },
          {
            name: 'Jerusalem (Temple Mount)',
            lat: 31.7781,
            lng: 35.2354,
            role: 'destination',
            note: 'Ruined sanctuary to which Sheshbazzar carried back the Temple vessels seized by Nebuchadnezzar (Ezra 1:7–11).',
          },
        ],
      },
    },
  },

  nehemiah: {
    bookId: 'nehemiah',
    writtenDate: 'c. 445–420 BC',
    traditionalAuthor: 'Nehemiah',
    settingSummary:
      'Begins in the Persian winter citadel of Susa (Shushan) and moves rapidly to Jerusalem, offering a gate-by-gate architectural tour of the city’s ruined walls during the 52-day reconstruction project.',
    provenance: {
      placeName: 'Jerusalem',
      lat: 31.7767,
      lng: 35.2345,
      note: 'First-person gubernatorial memoir composed in Jerusalem after Nehemiah’s commission from Susa.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: [
      'cyrus-cylinder-babylon',
      'hezekiahs-tunnel-siloam-inscription',
      'susa-palace-darius-xerxes',
      'elephantine-papyri-sanballat',
    ],
    primaryRegions: ['Susa (Persia)', 'Jerusalem & Yehud', 'Samaria'],
  },

  esther: {
    bookId: 'esther',
    writtenDate: 'c. 465–400 BC',
    traditionalAuthor: 'Mordecai (traditional)',
    settingSummary:
      'Set entirely inside the opulent Achaemenid royal citadel of Susa (Shushan) in southwestern Iran under King Ahasuerus (Xerxes I, 486–465 BC), whose decrees reach 127 provinces from India to Cush.',
    provenance: {
      placeName: 'Susa (Shushan, Elam / Persia)',
      lat: 32.1892,
      lng: 48.2578,
      note: 'Shows intimate knowledge of the excavated Apadana palace complex, court gardens, and royal postal system of Susa.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['cyrus-cylinder-babylon', 'susa-palace-darius-xerxes'],
    primaryRegions: ['Susa (Elam / Persia)', 'Achaemenid Empire'],
    chapterContexts: {
      1: {
        title: 'Xerxes’s Royal Banquet in the Apadana Palace of Susa (Shushan)',
        summary:
          'Opens inside the winter capital of Susa during the third year of Ahasuerus (Xerxes I, c. 483 BC), describing white and violet cotton hangings, marble pillars, and a mosaic pavement of porphyry, marble, mother-of-pearl, and precious stones — architectural details matching French excavations of Darius and Xerxes’s Apadana palace complex and its glazed-brick courtyards.',
        granularity: 'chapter',
        discoveryIds: ['susa-palace-darius-xerxes', 'cyrus-cylinder-babylon'],
        keyPlaces: [
          {
            name: 'Susa (Apadana Royal Citadel, Shushan)',
            lat: 32.1892,
            lng: 48.2578,
            role: 'setting',
            note: 'Excavated Achaemenid winter palace featuring the monumental columned Apadana audience hall, royal gate, and inner garden courts (Esth 1:2–6).',
          },
        ],
      },
    },
  },

  // =========================================================================
  // OLD TESTAMENT — WISDOM & POETRY
  // =========================================================================
  job: {
    bookId: 'job',
    writtenDate: 'Patriarchal setting; composed c. 1000–500 BC',
    traditionalAuthor: 'Unknown (traditionally Moses or Job)',
    settingSummary:
      'Set in the "Land of Uz" along the desert caravan borderlands of Edom and Northern Arabia, evoking the wider ancient Near Eastern world of Teman, Sheba, Chaldea, and the Nile.',
    provenance: {
      placeName: 'Land of Uz (Edom / Northern Arabia Borderlands)',
      lat: 30.2,
      lng: 36.2,
      note: 'Eastern wisdom setting adjacent to Edom (Lam 4:21) and Arabian caravan routes.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['qumran-dead-sea-scrolls'],
    primaryRegions: ['Land of Uz', 'Edom (Teman)', 'Northern Arabia'],
  },

  psalms: {
    bookId: 'psalms',
    writtenDate: 'c. 1000–450 BC (Davidic through post-exilic)',
    traditionalAuthor: 'David, Asaph, Sons of Korah, Solomon, Moses & others',
    settingSummary:
      'Israel’s liturgical hymnal centered on Mount Zion and the Jerusalem Temple, yet echoing across the Judean wilderness refuges (En-gedi, Adullam), pilgrimage roads ascending to Jerusalem, and the canals of Babylonian exile.',
    provenance: {
      placeName: 'Jerusalem (Mount Zion)',
      lat: 31.7781,
      lng: 35.2354,
      note: 'Compiled for Temple worship in Jerusalem; the largest single biblical book found among the Dead Sea Scrolls.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: [
      'qumran-dead-sea-scrolls',
      'tel-dan-house-of-david-stele',
      'babylon-ishtar-gate',
      'aleppo-and-leningrad-codices',
    ],
    primaryRegions: ['Jerusalem (Mount Zion)', 'Judean Wilderness', 'Babylon'],
    chapterContexts: {
      122: {
        title: 'Song of Ascents — Pilgrimage to Jerusalem',
        summary:
          'Sung by festival pilgrims climbing the steep Judean mountain roads up to Jerusalem’s gates and Temple courts ("Our feet have been standing within your gates, O Jerusalem").',
        granularity: 'chapter',
        discoveryIds: ['qumran-dead-sea-scrolls', 'aleppo-and-leningrad-codices', 'jerusalem-pilgrimage-stepped-street'],
        keyPlaces: [
          {
            name: 'Jerusalem (Temple Mount)',
            lat: 31.7781,
            lng: 35.2354,
            role: 'destination',
            note: 'Pilgrimage goal of the three annual festivals where the tribes gathered to praise the LORD.',
          },
        ],
      },
      137: {
        title: 'By the Rivers of Babylon — Lament in Exile',
        summary:
          'Vividly captures the geographic grief of Judean deportees seated beside the irrigation canals of Babylon, refusing to sing Zion’s Temple hymns in a foreign land.',
        granularity: 'chapter',
        discoveryIds: ['babylon-ishtar-gate', 'qumran-dead-sea-scrolls', 'aleppo-and-leningrad-codices', 'jehoiachin-rations-tablets'],
        keyPlaces: [
          {
            name: 'Babylon (Euphrates Canals)',
            lat: 32.5364,
            lng: 44.4208,
            role: 'setting',
            note: 'Network of Babylonian canals (such as the Chebar and Shatt en-Nil) where exiled Judean communities lived.',
          },
          {
            name: 'Jerusalem (Zion)',
            lat: 31.7781,
            lng: 35.2354,
            role: 'mentioned',
            note: 'Remembered homeland toward which exiles oriented their prayers and longing.',
          },
        ],
      },
    },
  },

  proverbs: {
    bookId: 'proverbs',
    writtenDate: 'c. 970–700 BC (Solomon through Hezekiah’s scribes)',
    traditionalAuthor: 'Solomon, Agur, King Lemuel',
    settingSummary:
      'Rooted in the royal court, city gates, and scribal academies of Jerusalem under Solomon and later compiled by "the men of Hezekiah king of Judah" (Prov 25:1).',
    provenance: {
      placeName: 'Jerusalem (Royal Court)',
      lat: 31.7767,
      lng: 35.2345,
      note: 'Reflects Israelite court wisdom in dialogue with wider ancient Near Eastern scribal traditions.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['hezekiahs-tunnel-siloam-inscription', 'qumran-dead-sea-scrolls', 'king-hezekiah-royal-bulla'],
    primaryRegions: ['Jerusalem & Judah'],
  },

  ecclesiastes: {
    bookId: 'ecclesiastes',
    writtenDate: 'c. 935 BC (traditional) / 5th–3rd century BC',
    traditionalAuthor: 'Solomon (Qoheleth)',
    settingSummary:
      'Set in royal Jerusalem ("son of David, king in Jerusalem"), reflecting on royal gardens, water pools, labor, and mortality from the vantage point of the Judean capital.',
    provenance: {
      placeName: 'Jerusalem',
      lat: 31.7767,
      lng: 35.2345,
      note: 'Spoken by Qoheleth ("the Preacher") addressing an assembly in Jerusalem (Eccl 1:1, 12).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['qumran-dead-sea-scrolls'],
    primaryRegions: ['Jerusalem & Judah'],
  },

  'song-of-solomon': {
    bookId: 'song-of-solomon',
    writtenDate: 'c. 960 BC (traditional)',
    traditionalAuthor: 'Solomon',
    settingSummary:
      'A lush poetic celebration traversing the whole geography of the land — from the vineyards of En-gedi and Sharon’s coastal plains to Jerusalem, Tirzah, Mount Carmel, Mount Hermon, and the cedar peaks of Lebanon.',
    provenance: {
      placeName: 'Jerusalem',
      lat: 31.7767,
      lng: 35.2345,
      note: 'Celebrates the landscape of united Israel from the Dead Sea oases to the Lebanese mountains.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['qumran-dead-sea-scrolls'],
    primaryRegions: ['Jerusalem', 'En-gedi', 'Plain of Sharon', 'Lebanon & Mount Hermon'],
  },

  // =========================================================================
  // OLD TESTAMENT — MAJOR PROPHETS
  // =========================================================================
  isaiah: {
    bookId: 'isaiah',
    writtenDate: 'c. 740–681 BC (with exilic/restoration horizons to c. 538 BC)',
    traditionalAuthor: 'Isaiah son of Amoz',
    settingSummary:
      'Anchored in Jerusalem during the Assyrian crisis under kings Uzziah, Jotham, Ahaz, and Hezekiah, while projecting prophetic comfort across the Babylonian exile to Cyrus’s decree of restoration. Preserved intact in the Great Isaiah Scroll (1QIsa-a) from Qumran.',
    provenance: {
      placeName: 'Jerusalem',
      lat: 31.7781,
      lng: 35.2354,
      note: 'Isaiah’s prophetic call occurred inside the Jerusalem Temple in the year King Uzziah died (Isa 6:1).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: [
      'qumran-dead-sea-scrolls',
      'lachish-reliefs-and-letters',
      'nineveh-sennacherib-palace',
      'hezekiahs-tunnel-siloam-inscription',
      'cyrus-cylinder-babylon',
      'sennacherib-taylor-prism',
      'isaiah-prophet-bulla',
      'king-hezekiah-royal-bulla',
    ],
    primaryRegions: ['Jerusalem & Judah', 'Assyria (Nineveh)', 'Babylon', 'Syria & Egypt'],
    chapterContexts: {
      36: {
        title: 'Sennacherib at Lachish & the Rabshakeh at Jerusalem’s Upper Pool',
        summary:
          'Parallels 2 Kings 18 as Sennacherib’s imperial army besieges Lachish in the Shephelah and confronts Hezekiah’s envoys outside Jerusalem’s water conduit.',
        granularity: 'both',
        discoveryIds: [
          'lachish-reliefs-and-letters',
          'hezekiahs-tunnel-siloam-inscription',
          'nineveh-sennacherib-palace',
          'sennacherib-taylor-prism',
          'king-hezekiah-royal-bulla',
          'isaiah-prophet-bulla',
        ],
        keyPlaces: [
          {
            name: 'Lachish (Tel Lachish)',
            lat: 31.565,
            lng: 34.8492,
            role: 'setting',
            note: 'Judean fortress stormed by Sennacherib in 701 BC, memorialized in his Nineveh palace wall reliefs.',
          },
          {
            name: 'Jerusalem (Upper Pool Conduit)',
            lat: 31.7767,
            lng: 35.2345,
            role: 'destination',
            note: 'Site of the diplomatic standoff outside Jerusalem’s walls (Isa 36:2).',
          },
        ],
      },
      40: {
        title: '"Comfort, Comfort My People" — Highway Through the Wilderness & the Great Isaiah Scroll',
        summary:
          'Opens Isaiah’s Book of Consolation, proclaiming a prepared highway in the desert from Babylon back to Zion — famously adopted by the Qumran community at the Dead Sea (1QS 8:14) and by John the Baptist in the Judean wilderness. The Great Isaiah Scroll from Qumran Cave 1 (c. 125 BC) preserves this text virtually verbatim.',
        granularity: 'chapter',
        discoveryIds: ['qumran-dead-sea-scrolls', 'cyrus-cylinder-babylon', 'isaiah-prophet-bulla', 'aleppo-and-leningrad-codices'],
        keyPlaces: [
          {
            name: 'Qumran (Judean Wilderness)',
            lat: 31.7414,
            lng: 35.4594,
            role: 'mentioned',
            note: 'Desert caves where the 24-foot Great Isaiah Scroll (1QIsa-a) was preserved for two millennia.',
          },
          {
            name: 'Jerusalem (Zion)',
            lat: 31.7781,
            lng: 35.2354,
            role: 'destination',
            note: 'Herald of good news announcing the LORD’s return to Zion (Isa 40:9).',
          },
        ],
      },
    },
  },

  jeremiah: {
    bookId: 'jeremiah',
    writtenDate: 'c. 627–580 BC',
    traditionalAuthor: 'Jeremiah (scribed by Baruch)',
    settingSummary:
      'Born into a priestly family at Anathoth just northeast of Jerusalem, Jeremiah prophesied through Jerusalem’s final four decades under Babylonian siege (588–586 BC), before being carried against his will down to Tahpanhes in Egypt.',
    provenance: {
      placeName: 'Jerusalem & Anathoth (later Tahpanhes, Egypt)',
      lat: 31.8142,
      lng: 35.2611,
      note: 'Dictated in Jerusalem to his scribe Baruch and supplemented in Egypt after 586 BC.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: [
      'lachish-reliefs-and-letters',
      'babylon-ishtar-gate',
      'qumran-dead-sea-scrolls',
      'city-of-david-jeremiah-bullae',
      'jehoiachin-rations-tablets',
      'shiloh-tabernacle-excavations',
    ],
    primaryRegions: ['Jerusalem & Anathoth', 'Judean Shephelah (Lachish & Azekah)', 'Babylon', 'Egypt (Tahpanhes)'],
    chapterContexts: {
      34: {
        title: 'Nebuchadnezzar’s Siege & the Last Fire Signals of Lachish and Azekah',
        summary:
          'Jeremiah 34:7 records that during Nebuchadnezzar’s final assault (588–587 BC), only Lachish and Azekah remained standing among the fortified cities of Judah. In 1935, excavations in the burned gatehouse of Tel Lachish uncovered the Lachish Letters — ink ostraca written by a Judean outpost officer watching the fire signals of Lachish because "we cannot see Azekah."',
        granularity: 'both',
        discoveryIds: [
          'lachish-reliefs-and-letters',
          'babylon-ishtar-gate',
          'city-of-david-jeremiah-bullae',
          'jehoiachin-rations-tablets',
        ],
        keyPlaces: [
          {
            name: 'Jerusalem (Zedekiah’s Court)',
            lat: 31.7767,
            lng: 35.2345,
            role: 'setting',
            note: 'Besieged capital where Jeremiah confronted King Zedekiah over broken covenant emancipation (Jer 34:1–22).',
          },
          {
            name: 'Lachish (Tel Lachish)',
            lat: 31.565,
            lng: 34.8492,
            role: 'mentioned',
            note: 'Gatehouse guardroom where Lachish Letter IV confirmed the exact military crisis named in Jer 34:7.',
          },
          {
            name: 'Azekah (Tel Azekah)',
            lat: 31.6997,
            lng: 34.9358,
            role: 'mentioned',
            note: 'Shephelah fortress overlooking the Valley of Elah, whose fire signals had just gone dark.',
          },
        ],
      },
    },
  },

  lamentations: {
    bookId: 'lamentations',
    writtenDate: 'c. 586–570 BC',
    traditionalAuthor: 'Jeremiah (traditional)',
    settingSummary:
      'Five acrostic funeral dirges composed amid the smoking ruins of Jerusalem after Nebuchadnezzar’s Babylonian army breached its walls and burned the First Temple in 586 BC.',
    provenance: {
      placeName: 'Jerusalem (Ruins of Zion)',
      lat: 31.7767,
      lng: 35.2345,
      note: 'Eyewitness grief over the fallen gates, streets, and sanctuary of Jerusalem.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['babylon-ishtar-gate', 'lachish-reliefs-and-letters'],
    primaryRegions: ['Jerusalem (Mount Zion)'],
  },

  ezekiel: {
    bookId: 'ezekiel',
    writtenDate: 'c. 593–571 BC',
    traditionalAuthor: 'Ezekiel son of Buzi',
    settingSummary:
      'Set among the 597 BC Judean exiles settled along the Chebar Canal (Tel-abib) near Nippur in southern Babylonia, while Ezekiel’s visionary journeys sweep back to the Jerusalem Temple, Tyre’s island port, and Egypt.',
    provenance: {
      placeName: 'Chebar Canal (Tel-abib, Babylonia)',
      lat: 32.1264,
      lng: 45.2308,
      note: 'Priest-prophet deported with King Jehoiachin to the Babylonian canal network near Nippur (Ezek 1:1–3).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: [
      'babylon-ishtar-gate',
      'qumran-dead-sea-scrolls',
      'babylonian-chronicle-jerusalem-597',
      'masada-fortress-and-synagogue',
    ],
    primaryRegions: ['Babylonia (Chebar Canal)', 'Jerusalem', 'Tyre & Phoenicia', 'Egypt'],
  },

  daniel: {
    bookId: 'daniel',
    writtenDate: 'c. 536 BC (6th-century Babylonian/Persian court setting; debated 2nd-century final form)',
    traditionalAuthor: 'Daniel',
    settingSummary:
      'Centered in the Neo-Babylonian imperial capital of Babylon under Nebuchadnezzar and Belshazzar, continuing into early Achaemenid Persian rule under Darius the Mede and Cyrus the Great, with visions set at Susa and along the Tigris River.',
    provenance: {
      placeName: 'Babylon',
      lat: 32.5364,
      lng: 44.4208,
      note: 'Spans the exile from Nebuchadnezzar’s first deportation (605 BC) to the third year of Cyrus (536 BC).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: [
      'babylon-ishtar-gate',
      'cyrus-cylinder-babylon',
      'qumran-dead-sea-scrolls',
      'nabonidus-cylinder-belshazzar',
      'susa-palace-darius-xerxes',
    ],
    primaryRegions: ['Babylon', 'Susa (Elam)', 'Tigris River Valley', 'Jerusalem'],
    chapterContexts: {
      1: {
        title: 'Deportation from Jerusalem to Nebuchadnezzar’s Babylon',
        summary:
          'Following the 605 BC campaign, Nebuchadnezzar carries Jerusalem Temple vessels and young Judean nobles — Daniel, Hananiah, Mishael, and Azariah — to Shinar (Babylon) for royal scribal training in the Chaldean court.',
        granularity: 'both',
        discoveryIds: [
          'babylon-ishtar-gate',
          'qumran-dead-sea-scrolls',
          'babylonian-chronicle-jerusalem-597',
          'jehoiachin-rations-tablets',
        ],
        keyPlaces: [
          {
            name: 'Jerusalem',
            lat: 31.7781,
            lng: 35.2354,
            role: 'mentioned',
            note: 'City besieged in the third year of King Jehoiakim (Dan 1:1–2).',
          },
          {
            name: 'Babylon (Southern Palace & Ishtar Gate)',
            lat: 32.5364,
            lng: 44.4208,
            role: 'setting',
            note: 'Monumental brick capital rebuilt by Nebuchadnezzar II, where ration tablets from the Ishtar Gate archive even list exiled Judean royalty.',
          },
        ],
      },
      4: {
        title: '"Is Not This Great Babylon?" — Nebuchadnezzar’s Imperial Architecture',
        summary:
          'Strolling on the roof of his royal palace, Nebuchadnezzar boasts of building "great Babylon" as a residence of royal majesty (Dan 4:30) — echoing the very brick inscriptions Nebuchadnezzar stamped across the Processional Way, Ishtar Gate, and Southern Palace excavated by Robert Koldewey.',
        granularity: 'chapter',
        discoveryIds: ['babylon-ishtar-gate'],
        keyPlaces: [
          {
            name: 'Babylon (Nebuchadnezzar’s Royal Palace & Ishtar Gate)',
            lat: 32.5433,
            lng: 44.4222,
            role: 'setting',
            note: 'Glazed blue-brick Processional Way and palace complex celebrating Nebuchadnezzar’s unmatched architectural vanity.',
          },
        ],
      },
      5: {
        title: 'Belshazzar’s Feast, the Fall of Babylon & the Nabonidus Cylinder (539 BC)',
        summary:
          'Inside the plastered banquet hall of Babylon’s Southern Palace, co-regent Belshazzar promises Daniel the "third" highest rank in the kingdom (Dan 5:7, 29) — a puzzle resolved by the cuneiform Nabonidus Cylinder from Ur, which names Belshazzar (Bel-shar-usur) as firstborn son and acting crown-prince of absent King Nabonidus when Persia captured Babylon in October 539 BC.',
        granularity: 'chapter',
        discoveryIds: ['nabonidus-cylinder-belshazzar', 'babylon-ishtar-gate', 'cyrus-cylinder-babylon'],
        keyPlaces: [
          {
            name: 'Babylon (Southern Palace Throne Room)',
            lat: 32.5433,
            lng: 44.4222,
            role: 'setting',
            note: 'Excavated 52-meter-long white-gypsum-plastered banquet hall where Belshazzar hosted his final royal feast (Dan 5:1–5).',
          },
          {
            name: 'Ur (Temple of Sin — Nabonidus Cylinder)',
            lat: 30.9627,
            lng: 46.1031,
            role: 'mentioned',
            note: 'Site where four clay foundation cylinders of King Nabonidus naming his eldest son Belshazzar were discovered in 1854.',
          },
        ],
      },
    },
  },

  // =========================================================================
  // OLD TESTAMENT — MINOR PROPHETS
  // =========================================================================
  hosea: {
    bookId: 'hosea',
    writtenDate: 'c. 755–715 BC',
    traditionalAuthor: 'Hosea son of Beeri',
    settingSummary:
      'Addressed directly to the Northern Kingdom of Israel (Ephraim) during its turbulent final decades before the 722 BC Assyrian conquest, naming its cultic and political centers: Samaria, Bethel (Beth-aven), Gilgal, Jezreel, and Gilead.',
    provenance: {
      placeName: 'Northern Kingdom of Israel (Samaria / Ephraim)',
      lat: 32.2764,
      lng: 35.195,
      note: 'Native northern prophet warning Israel of covenant unfaithfulness and impending Assyrian exile.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['qumran-dead-sea-scrolls', 'nineveh-sennacherib-palace', 'kuntillet-ajrud-inscriptions'],
    primaryRegions: ['Samaria & Ephraim', 'Jezreel Valley', 'Bethel & Gilgal', 'Assyria & Egypt'],
  },

  joel: {
    bookId: 'joel',
    writtenDate: 'c. 835 BC or 500–400 BC (debated)',
    traditionalAuthor: 'Joel son of Pethuel',
    settingSummary:
      'Rooted in Jerusalem, Mount Zion, and the Temple courts during a devastating locust plague and drought, looking ahead to the Day of the LORD in the Valley of Jehoshaphat (Kidron) and the outpouring of the Spirit later cited at Pentecost (Acts 2).',
    provenance: {
      placeName: 'Jerusalem (Mount Zion)',
      lat: 31.7781,
      lng: 35.2354,
      note: 'Calls priests and elders to assemble in solemn fast at the Jerusalem Temple (Joel 1:14; 2:15–17).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['qumran-dead-sea-scrolls'],
    primaryRegions: ['Jerusalem & Judah', 'Valley of Jehoshaphat'],
  },

  amos: {
    bookId: 'amos',
    writtenDate: 'c. 760–750 BC',
    traditionalAuthor: 'Amos of Tekoa',
    settingSummary:
      'A Judean shepherd and sycamore-fig dresser from Tekoa near Bethlehem who traveled north across the border to indict luxury and injustice at the royal sanctuary of Bethel and the ivory palaces of Samaria.',
    provenance: {
      placeName: 'Tekoa (Judah) / Bethel (Israel)',
      lat: 31.6353,
      lng: 35.2144,
      note: 'Prophesied "two years before the earthquake" during the prosperous reigns of Uzziah and Jeroboam II (Amos 1:1).',
    },
    destination: {
      placeName: 'Bethel & Samaria (Northern Kingdom)',
      lat: 31.9269,
      lng: 35.2397,
      note: 'Confronted the royal priest Amaziah directly at Bethel’s golden-calf sanctuary (Amos 7:10–13).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['qumran-dead-sea-scrolls', 'samaria-ivory-plaques'],
    primaryRegions: ['Tekoa (Judah)', 'Bethel & Samaria (Israel)', 'Syria, Philistia, Tyre, Edom, Ammon & Moab'],
  },

  obadiah: {
    bookId: 'obadiah',
    writtenDate: 'c. 586–550 BC (or 9th century BC)',
    traditionalAuthor: 'Obadiah',
    settingSummary:
      'A concentrated oracle against Edom — perched in the sandstone cliff strongholds of Mount Seir (Bozrah, Teman, Sela/Petra) — for gloating and looting when enemies sacked Jerusalem.',
    provenance: {
      placeName: 'Judah / Jerusalem',
      lat: 31.7767,
      lng: 35.2345,
      note: 'Judah’s covenant indictment against its southern mountain neighbor Edom.',
    },
    destination: {
      placeName: 'Edom (Mount Seir / Bozrah)',
      lat: 30.7358,
      lng: 35.6094,
      note: 'Rugged red-rock highlands southeast of the Dead Sea ("you who live in the clefts of the rock", Obad 3).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['qumran-dead-sea-scrolls'],
    primaryRegions: ['Edom (Mount Seir)', 'Jerusalem & Judah', 'Negev'],
  },

  jonah: {
    bookId: 'jonah',
    writtenDate: 'c. 780–750 BC (setting under Jeroboam II; 2 Kgs 14:25)',
    traditionalAuthor: 'Jonah son of Amittai (of Gath-hepher, Galilee)',
    settingSummary:
      'The Bible’s widest geographic ironies: called from Galilee to preach 800 km northeast in Assyria’s capital Nineveh, Jonah flees to the port of Joppa and boards a ship bound for distant Tarshish at the western edge of the Mediterranean before being redirected to Nineveh.',
    provenance: {
      placeName: 'Gath-hepher (Galilee) / Israel',
      lat: 32.7433,
      lng: 35.3239,
      note: 'Jonah hailed from Gath-hepher in Lower Galilee, just north of Nazareth (2 Kgs 14:25).',
    },
    destination: {
      placeName: 'Nineveh (Assyria)',
      lat: 36.3594,
      lng: 43.1528,
      note: 'Immense walled metropolis on the Tigris River ("an exceedingly great city, three days’ journey in breadth").',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['nineveh-sennacherib-palace', 'qumran-dead-sea-scrolls'],
    primaryRegions: ['Mediterranean Coast (Joppa)', 'Tarshish (Western Mediterranean)', 'Assyria (Nineveh)'],
    chapterContexts: {
      1: {
        title: 'Flight from Joppa Toward Tarshish',
        summary:
          'Refusing God’s call to Nineveh, Jonah descends to Joppa — Israel’s primary Mediterranean harbor — and pays passage on a Phoenician merchant vessel bound for Tarshish (traditionally Tartessos in southern Spain), putting maximum distance between himself and Assyria.',
        granularity: 'both',
        discoveryIds: ['nineveh-sennacherib-palace'],
        keyPlaces: [
          {
            name: 'Joppa (Ancient Harbor)',
            lat: 32.0543,
            lng: 34.7516,
            role: 'setting',
            note: 'Natural rocky anchorage on the Mediterranean coast where Jonah boarded the Tarshish ship (Jonah 1:3).',
          },
          {
            name: 'Tarshish (Western Mediterranean / Southern Spain)',
            lat: 36.5297,
            lng: -6.2925,
            role: 'destination',
            note: 'Farthest western Phoenician metal-trading outpost known to ancient Israel, opposite the direction of Nineveh.',
          },
          {
            name: 'Nineveh (Assyria)',
            lat: 36.3594,
            lng: 43.1528,
            role: 'mentioned',
            note: 'Assyrian imperial metropolis on the Tigris that Jonah sought to avoid (Jonah 1:2).',
          },
        ],
      },
      3: {
        title: 'Jonah’s Proclamation & Nineveh’s Repentance',
        summary:
          'Walking into the vast urban administrative district of Greater Nineveh on the Tigris River, Jonah proclaims forty days until judgment — triggering city-wide fasting from king to commoner. Archaeological excavations at Kuyunjik and Nebi Yunus ("Mound of Prophet Jonah") confirm Nineveh’s immense walls, palaces, and longstanding local association with Jonah.',
        granularity: 'chapter',
        discoveryIds: ['nineveh-sennacherib-palace'],
        keyPlaces: [
          {
            name: 'Nineveh (Kuyunjik & Nebi Yunus)',
            lat: 36.3594,
            lng: 43.1528,
            role: 'setting',
            note: 'Twin mounds of ancient Nineveh opposite modern Mosul; Nebi Yunus bears Jonah’s name in local tradition.',
          },
        ],
      },
    },
  },

  micah: {
    bookId: 'micah',
    writtenDate: 'c. 735–700 BC',
    traditionalAuthor: 'Micah of Moresheth',
    settingSummary:
      'Spoken from Moresheth-gath in the rolling Judean Shephelah right in the path of Sennacherib’s 701 BC invasion (Lachish, Mareshah, Adullam), contrasting corrupt capitals (Samaria and Jerusalem) with humble Bethlehem-Ephrathah as the Messiah’s birthplace (Mic 5:2).',
    provenance: {
      placeName: 'Moresheth-gath (Judean Shephelah)',
      lat: 31.6331,
      lng: 34.9169,
      note: 'Rural foothill town near Lachish directly exposed to Assyrian invasion routes (Mic 1:1, 10–15).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['lachish-reliefs-and-letters', 'bethlehem-nativity-mosaics', 'qumran-dead-sea-scrolls'],
    primaryRegions: ['Judean Shephelah (Moresheth & Lachish)', 'Jerusalem & Bethlehem', 'Samaria'],
  },

  nahum: {
    bookId: 'nahum',
    writtenDate: 'c. 663–612 BC',
    traditionalAuthor: 'Nahum of Elkosh',
    settingSummary:
      'A triumphant poetic oracle announcing the downfall of brutal Nineveh on the Tigris River (fulfilled in 612 BC by the Babylonian-Median coalition), citing Assyria’s earlier sack of Thebes (No-Amon) in Egypt (663 BC).',
    provenance: {
      placeName: 'Judah / Elkosh',
      lat: 31.7767,
      lng: 35.2345,
      note: 'Addressed to Judah as comfort ("Nahum") anticipating Nineveh’s imminent collapse.',
    },
    destination: {
      placeName: 'Nineveh (Assyria)',
      lat: 36.3594,
      lng: 43.1528,
      note: 'Capital of the Neo-Assyrian Empire whose river gates and palaces fell in 612 BC (Nah 2:6; 3:1).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['nineveh-sennacherib-palace', 'qumran-dead-sea-scrolls'],
    primaryRegions: ['Assyria (Nineveh)', 'Judah', 'Egypt (Thebes)'],
  },

  habakkuk: {
    bookId: 'habakkuk',
    writtenDate: 'c. 610–600 BC',
    traditionalAuthor: 'Habakkuk',
    settingSummary:
      'Set on a watchtower in Judah on the eve of the Neo-Babylonian (Chaldean) advance across the Levant; famously interpreted verse-by-verse in the Dead Sea Scrolls Pesher Habakkuk (1QpHab).',
    provenance: {
      placeName: 'Jerusalem / Judah',
      lat: 31.7767,
      lng: 35.2345,
      note: 'Wrestles with God’s justice as the Chaldeans rise to sweep over Judah.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['qumran-dead-sea-scrolls', 'babylon-ishtar-gate'],
    primaryRegions: ['Judah & Jerusalem', 'Babylonia (Chaldea)'],
  },

  zephaniah: {
    bookId: 'zephaniah',
    writtenDate: 'c. 640–622 BC',
    traditionalAuthor: 'Zephaniah',
    settingSummary:
      'Delivered in Jerusalem during King Josiah’s reign, naming specific urban quarters — the Fish Gate, Second Quarter (Mishneh), and Mortar (Maktesh) — while announcing judgment on Philistia, Moab, Ammon, Cush, and Nineveh.',
    provenance: {
      placeName: 'Jerusalem',
      lat: 31.7767,
      lng: 35.2345,
      note: 'Intimate urban topography of late 7th-century BC Jerusalem prior to Josiah’s reform (Zeph 1:10–11).',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['nineveh-sennacherib-palace', 'qumran-dead-sea-scrolls'],
    primaryRegions: ['Jerusalem & Judah', 'Philistia', 'Assyria (Nineveh)'],
  },

  haggai: {
    bookId: 'haggai',
    writtenDate: '520 BC (precisely dated to the 2nd year of Darius I)',
    traditionalAuthor: 'Haggai',
    settingSummary:
      'Four precisely dated messages delivered in Jerusalem over four months in 520 BC, rallying Governor Zerubbabel and High Priest Joshua to resume rebuilding the stalled Second Temple.',
    provenance: {
      placeName: 'Jerusalem (Temple Mount)',
      lat: 31.7781,
      lng: 35.2354,
      note: 'Delivered on Mount Moriah amid economic hardship in the small Persian province of Yehud.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['cyrus-cylinder-babylon'],
    primaryRegions: ['Jerusalem (Yehud)'],
  },

  zechariah: {
    bookId: 'zechariah',
    writtenDate: '520–518 BC (chapters 1–8); 5th century BC (chapters 9–14)',
    traditionalAuthor: 'Zechariah son of Berechiah',
    settingSummary:
      'Partnering with Haggai in post-exilic Jerusalem, Zechariah’s night visions celebrate the rebuilding of the Second Temple while his later oracles survey Damascus, Tyre, Philistia, and the Mount of Olives overlooking Jerusalem.',
    provenance: {
      placeName: 'Jerusalem (Yehud)',
      lat: 31.7781,
      lng: 35.2354,
      note: 'Spoken to the returned exiles rebuilding Jerusalem’s Temple under Persian rule.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['cyrus-cylinder-babylon', 'qumran-dead-sea-scrolls'],
    primaryRegions: ['Jerusalem (Mount Zion & Mount of Olives)', 'Judah (Yehud)', 'Babylon'],
  },

  malachi: {
    bookId: 'malachi',
    writtenDate: 'c. 450–430 BC',
    traditionalAuthor: 'Malachi',
    settingSummary:
      'Set in Persian-era Jerusalem after the Second Temple was completed, confronting priestly apathy and covenant compromise in the small province of Yehud while pointing toward Edom’s ruins and the coming messenger of the covenant.',
    provenance: {
      placeName: 'Jerusalem (Second Temple)',
      lat: 31.7781,
      lng: 35.2354,
      note: 'Final prophetic voice of the Old Testament, contemporary with Ezra and Nehemiah in Jerusalem.',
    },
    primaryChurchIds: [],
    primaryDiscoveryIds: ['qumran-dead-sea-scrolls'],
    primaryRegions: ['Jerusalem & Yehud', 'Edom'],
  },

  // =========================================================================
  // NEW TESTAMENT — THE FOUR GOSPELS
  // =========================================================================
  matthew: {
    bookId: 'matthew',
    writtenDate: 'c. AD 60–85',
    traditionalAuthor: 'Matthew (Levi), Apostle',
    settingSummary:
      'Traces Jesus the Messiah from Bethlehem and Egypt to Nazareth and His Galilean headquarters in Capernaum, northward to Caesarea Philippi, and down the Jordan corridor to Jerusalem’s Temple, Golgotha, and the Great Commission in Galilee.',
    provenance: {
      placeName: 'Antioch of Syria (most widely proposed)',
      lat: 36.2021,
      lng: 36.1604,
      churchId: 'antioch-syria',
      note: 'Widely linked by scholars to the Jewish-and-Gentile Christian community at Syrian Antioch (where Ignatius later quotes Matthew extensively).',
    },
    destination: {
      placeName: 'Syria & Judea (Jewish-Christian congregations)',
      lat: 36.2021,
      lng: 36.1604,
      churchId: 'antioch-syria',
      note: 'Crafted for Greek-speaking Jewish believers engaging the wider Gentile mission.',
    },
    primaryChurchIds: ['capernaum', 'jerusalem', 'antioch-syria'],
    primaryDiscoveryIds: [
      'bethlehem-nativity-mosaics',
      'capernaum-st-peters-house',
      'magdala-first-century-synagogue',
      'sea-of-galilee-ancient-boat',
      'jerusalem-caiaphas-ossuary',
      'caesarea-pilate-stone',
      'jerusalem-holy-sepulchre-quarry',
      'nazareth-inscription-courtyard-house',
      'herodium-palace-and-tomb',
      'tyrian-shekel-and-tribute-coins',
      'yehohanan-crucifixion-heel-bone',
      'magdalen-papyrus-p64-p67',
      'oxyrhynchus-new-testament-papyri',
    ],
    primaryRegions: ['Judea (Bethlehem & Jerusalem)', 'Galilee (Nazareth & Capernaum)', 'Caesarea Philippi', 'Egypt'],
    chapterContexts: {
      2: {
        title: 'Bethlehem, the Magi, Flight to Egypt & Settlement in Nazareth',
        summary:
          'Moves from Herod the Great’s Jerusalem court to Bethlehem of Judea — commemorated since the 2nd–4th centuries at the Church of the Nativity grotto — then south to Egypt along the coastal Via Maris, and finally back north to the hillside village of Nazareth in Galilee.',
        granularity: 'verse',
        churchIds: ['jerusalem'],
        discoveryIds: [
          'bethlehem-nativity-mosaics',
          'nazareth-inscription-courtyard-house',
          'herodium-palace-and-tomb',
        ],
        keyPlaces: [
          {
            name: 'Bethlehem of Judea',
            lat: 31.7043,
            lng: 35.2076,
            role: 'setting',
            note: 'Birthplace of Jesus (Matt 2:1); Justin Martyr (c. AD 155) and Constantine’s basilica preserve the early cave tradition and 4th-century mosaics.',
          },
          {
            name: 'Jerusalem (Herod’s Palace)',
            lat: 31.7764,
            lng: 35.2286,
            role: 'journey-stop',
            note: 'Capital where the eastern Magi inquired of King Herod regarding the newborn King of the Jews (Matt 2:1–8).',
          },
          {
            name: 'Nazareth (Lower Galilee)',
            lat: 32.7022,
            lng: 35.2978,
            role: 'destination',
            note: 'Small agricultural village of c. 200–400 residents where Joseph settled with Mary and Jesus (Matt 2:23).',
          },
        ],
      },
      4: {
        title: 'Judean Wilderness & Galilean Ministry Headquarters at Capernaum',
        summary:
          'After forty days of testing in the Judean wilderness, Jesus relocates from Nazareth down to the lakeside fishing town of Capernaum ("by the sea, in the territory of Zebulun and Naphtali") and calls Simon Peter, Andrew, James, and John beside their Galilean fishing boats.',
        granularity: 'both',
        churchIds: ['capernaum'],
        discoveryIds: ['capernaum-st-peters-house', 'sea-of-galilee-ancient-boat', 'magdala-first-century-synagogue'],
        keyPlaces: [
          {
            name: 'Capernaum (Kfar Nahum)',
            lat: 32.8803,
            lng: 35.5753,
            role: 'setting',
            note: 'Jesus’s adopted hometown on the northwest shore of Galilee, where excavations uncovered Simon Peter’s insula house and a 1st-century synagogue.',
          },
          {
            name: 'Sea of Galilee (Northwest Shore)',
            lat: 32.86,
            lng: 35.55,
            role: 'setting',
            note: 'Freshwater lake where the 1st-century "Galilee Boat" (27 ft long) illustrates the exact fishing craft used by Peter and Zebedee’s sons.',
          },
          {
            name: 'Magdala (Migdal)',
            lat: 32.8322,
            lng: 35.5169,
            role: 'mentioned',
            note: 'Nearby Galilean fishing port whose 1st-century synagogue exemplifies Jesus "teaching in their synagogues" throughout Galilee (Matt 4:23).',
          },
        ],
      },
      16: {
        title: 'Peter’s Confession at Caesarea Philippi',
        summary:
          'At the northern frontier of Philip the Tetrarch’s realm — beneath the towering limestone cliff and pagan grotto of Pan at Caesarea Philippi (Banias) — Peter confesses Jesus as the Christ, and Jesus declares, "On this rock I will build my church."',
        granularity: 'chapter',
        churchIds: ['capernaum', 'jerusalem'],
        discoveryIds: ['capernaum-st-peters-house'],
        keyPlaces: [
          {
            name: 'Caesarea Philippi (Banias)',
            lat: 33.2481,
            lng: 35.6944,
            role: 'setting',
            note: 'Spring-fed sanctuary of Pan and Augustus at the foot of Mount Hermon, known locally for its dramatic rock cliff and "gates of Hades" grotto (Matt 16:13–18).',
          },
        ],
      },
      26: {
        title: 'Bethany, the Upper Room, Gethsemane & Caiaphas’s Courtyard',
        summary:
          'Traces Passion Week night-by-night across Jerusalem’s eastern slopes: anointed in Bethany, celebrating Passover inside the city, praying amid olive trees in Gethsemane on the Mount of Olives, and standing trial before High Priest Caiaphas — whose ornate limestone ossuary was discovered south of Jerusalem in 1990.',
        granularity: 'verse',
        churchIds: ['jerusalem'],
        discoveryIds: [
          'jerusalem-caiaphas-ossuary',
          'tyrian-shekel-and-tribute-coins',
          'magdalen-papyrus-p64-p67',
        ],
        keyPlaces: [
          {
            name: 'Bethany (el-Eizariya)',
            lat: 31.7714,
            lng: 35.2611,
            role: 'journey-stop',
            note: 'Village on the eastern flank of the Mount of Olives where Jesus was anointed for burial (Matt 26:6–13).',
          },
          {
            name: 'Gethsemane (Mount of Olives)',
            lat: 31.7792,
            lng: 35.24,
            role: 'journey-stop',
            note: 'Olive-press grove ("gat shemanim") across the Kidron Valley where Jesus prayed and was arrested (Matt 26:36–56).',
          },
          {
            name: 'House of High Priest Caiaphas (Upper City, Jerusalem)',
            lat: 31.7731,
            lng: 35.23,
            role: 'setting',
            note: 'Priestly mansion where the Sanhedrin interrogated Jesus; Caiaphas’s inscribed ossuary confirms the historical high priestly family (Matt 26:57).',
          },
        ],
      },
      27: {
        title: 'Trial Before Pontius Pilate, Crucifixion at Golgotha & Burial',
        summary:
          'Jesus is delivered to Roman prefect Pontius Pilate (whose exact title "Prefect of Judea" is confirmed by the Caesarea Pilate Stone), scourged in the Praetorium, and crucified outside Jerusalem’s Second Wall in an abandoned limestone quarry at Golgotha, beside a garden of rock-cut tombs.',
        granularity: 'both',
        churchIds: ['jerusalem'],
        discoveryIds: [
          'caesarea-pilate-stone',
          'jerusalem-holy-sepulchre-quarry',
          'jerusalem-caiaphas-ossuary',
          'yehohanan-crucifixion-heel-bone',
          'tyrian-shekel-and-tribute-coins',
        ],
        keyPlaces: [
          {
            name: 'Pilate’s Praetorium (Herod’s Palace, Jerusalem)',
            lat: 31.7764,
            lng: 35.2286,
            role: 'journey-stop',
            note: 'Western palace complex where Roman prefects held residence and judicial hearings during Passover (Matt 27:2, 27).',
          },
          {
            name: 'Golgotha & Tomb Quarry (Church of the Holy Sepulchre)',
            lat: 31.7785,
            lng: 35.2296,
            role: 'setting',
            note: 'First-century extra-mural limestone quarry and adjacent rock-cut tomb garden matching the Gospel topography (Matt 27:33, 60).',
          },
        ],
      },
      28: {
        title: 'The Empty Tomb in Jerusalem & the Great Commission in Galilee',
        summary:
          'Opens at dawn at the sealed tomb outside Jerusalem (accompanied by the rumors of tomb theft that illuminate the imperial "Nazareth Inscription" decree against grave tampering) and culminates on a mountain in Galilee sending the disciples to all nations.',
        granularity: 'both',
        churchIds: ['jerusalem', 'capernaum'],
        discoveryIds: [
          'jerusalem-holy-sepulchre-quarry',
          'nazareth-inscription-courtyard-house',
          'oxyrhynchus-new-testament-papyri',
        ],
        keyPlaces: [
          {
            name: 'Empty Tomb (Jerusalem)',
            lat: 31.7785,
            lng: 35.2296,
            role: 'setting',
            note: 'Rock-cut tomb visited by Mary Magdalene and the other Mary at dawn (Matt 28:1–8).',
          },
          {
            name: 'Galilee (Commissioning Mountain)',
            lat: 32.8808,
            lng: 35.5558,
            role: 'destination',
            note: 'Hillside overlooking Galilee where the risen Jesus commissioned the Eleven to disciple all nations (Matt 28:16–20).',
          },
        ],
      },
    },
  },

  mark: {
    bookId: 'mark',
    writtenDate: 'c. AD 55–68',
    traditionalAuthor: 'John Mark (interpreter of Peter)',
    settingSummary:
      'Fast-paced narrative centered on the Sea of Galilee — Capernaum, lakeside synagogues, fishing crossings to the Gentile Decapolis, and Tyre/Sidon — before turning sharply south through Jericho to Jerusalem’s Temple and cross.',
    provenance: {
      placeName: 'Rome',
      lat: 41.9028,
      lng: 12.4964,
      churchId: 'rome',
      note: 'Early patristic testimony (Papias, Irenaeus, Clement of Alexandria) places Mark’s composition in Rome based on Peter’s preaching, explaining Mark’s Latinisms (e.g., centurion, quadrans, praetorium).',
    },
    destination: {
      placeName: 'Rome (Gentile believers under pressure)',
      lat: 41.9028,
      lng: 12.4964,
      churchId: 'rome',
      note: 'Explains Aramaic expressions and Jewish purity customs for Roman Gentile listeners.',
    },
    primaryChurchIds: ['capernaum', 'jerusalem', 'rome', 'tyre', 'sidon'],
    primaryDiscoveryIds: [
      'capernaum-st-peters-house',
      'sea-of-galilee-ancient-boat',
      'magdala-first-century-synagogue',
      'jerusalem-holy-sepulchre-quarry',
      'caesarea-pilate-stone',
      'rome-vatican-necropolis-catacombs',
      'tyrian-shekel-and-tribute-coins',
      'temple-trumpeting-place-inscription',
      'codex-vaticanus-b03',
      'chester-beatty-gospels-acts-p45',
    ],
    primaryRegions: ['Galilee (Capernaum & Sea of Galilee)', 'Decapolis', 'Phoenicia (Tyre & Sidon)', 'Jerusalem', 'Rome'],
    chapterContexts: {
      1: {
        title: 'A Sabbath Day in Capernaum: Synagogue & Simon Peter’s House',
        summary:
          'After baptism in the Jordan and wilderness testing, Mark plunges straight into Capernaum: Jesus teaches with authority in the local basalt synagogue and walks a few dozen meters south to heal Simon Peter’s mother-in-law — the exact neighborhood excavated at Capernaum, where a 1st-century house was venerated as an early house church (domus ecclesia) and later crowned by an octagonal Byzantine church.',
        granularity: 'both',
        churchIds: ['capernaum'],
        discoveryIds: [
          'capernaum-st-peters-house',
          'magdala-first-century-synagogue',
          'sea-of-galilee-ancient-boat',
          'codex-vaticanus-b03',
        ],
        keyPlaces: [
          {
            name: 'Capernaum (Synagogue & St. Peter’s House)',
            lat: 32.8803,
            lng: 35.5753,
            role: 'setting',
            note: 'Excavated 1st-century basalt synagogue foundations sit only ~30 m from the plastered "House of Peter" venerated by early Christians (Mark 1:21–34).',
          },
          {
            name: 'Sea of Galilee Shore',
            lat: 32.878,
            lng: 35.576,
            role: 'journey-stop',
            note: 'Lakeshore where Simon, Andrew, James, and John left their nets and boats to follow Jesus (Mark 1:16–20).',
          },
        ],
      },
      4: {
        title: 'Teaching from a Boat & Calming the Storm on the Sea of Galilee',
        summary:
          'Seated inside a wooden fishing vessel just offshore to amplify His voice across the natural cove amphitheater, Jesus teaches the Parable of the Sower before crossing the lake at dusk through a sudden down-slope squall — vividly illuminated by the 1st-century Sea of Galilee Boat discovered in the mud off Ginosar in 1986.',
        granularity: 'chapter',
        churchIds: ['capernaum'],
        discoveryIds: ['sea-of-galilee-ancient-boat', 'capernaum-st-peters-house', 'chester-beatty-gospels-acts-p45'],
        keyPlaces: [
          {
            name: 'Sea of Galilee (Cove of the Sower / Lake Crossing)',
            lat: 32.8669,
            lng: 35.5528,
            role: 'setting',
            note: 'Natural acoustic bay near Capernaum and open lake prone to violent katabatic winds funneling off the Golan plateau (Mark 4:1, 35–41).',
          },
        ],
      },
      5: {
        title: 'Across the Lake to the Gentile Decapolis & Return to Capernaum',
        summary:
          'Crosses from Jewish Galilee to the Gentile eastern shore ("country of the Gerasenes" / Kursi, where steep cliffs plunge directly to the water), heals the demoniac who proclaims Jesus across the ten cities of the Decapolis, and sails back west to raise Jairus’s daughter in Capernaum.',
        granularity: 'both',
        churchIds: ['capernaum'],
        discoveryIds: [
          'sea-of-galilee-ancient-boat',
          'capernaum-st-peters-house',
          'magdala-first-century-synagogue',
          'chester-beatty-gospels-acts-p45',
        ],
        keyPlaces: [
          {
            name: 'Kursi / Eastern Shore of Galilee (Decapolis)',
            lat: 32.8264,
            lng: 35.6497,
            role: 'journey-stop',
            note: 'Only spot along the eastern shore where a steep escarpment drops directly toward the lake near Gentile pig-herding territory (Mark 5:1–20).',
          },
          {
            name: 'Capernaum (Jairus’s Synagogue Community)',
            lat: 32.8803,
            lng: 35.5753,
            role: 'setting',
            note: 'Western Galilean shore where a synagogue ruler named Jairus pleaded for his dying daughter (Mark 5:21–43).',
          },
        ],
      },
    },
  },

  luke: {
    bookId: 'luke',
    writtenDate: 'c. AD 60–80',
    traditionalAuthor: 'Luke the Physician (companion of Paul)',
    settingSummary:
      'Constructs a sweeping geographical journey toward Jerusalem (Luke 9:51–19:44): opening in the Jerusalem Temple, moving to Nazareth, Bethlehem, and Galilee, winding through Samaria and Jericho, and ending back in Jerusalem with the risen Christ on the Emmaus road and Mount of Olives.',
    provenance: {
      placeName: 'Caesarea Maritima / Achaia / Rome',
      lat: 32.5,
      lng: 34.8906,
      churchId: 'caesarea-maritima',
      note: 'Researched via Palestinian eyewitnesses (likely during Paul’s two-year Caesarea detention, AD 57–59) and completed in Achaia or Rome as Volume 1 of Luke–Acts.',
    },
    destination: {
      placeName: 'Theophilus (Mediterranean Greco-Roman audience)',
      lat: 37.9061,
      lng: 22.8803,
      note: 'Dedicated to "most excellent Theophilus," anchoring the Gospel within wider Roman imperial history.',
    },
    primaryChurchIds: ['jerusalem', 'capernaum', 'caesarea-maritima', 'samaria-sebaste'],
    primaryDiscoveryIds: [
      'bethlehem-nativity-mosaics',
      'nazareth-inscription-courtyard-house',
      'capernaum-st-peters-house',
      'magdala-first-century-synagogue',
      'caesarea-pilate-stone',
      'jerusalem-holy-sepulchre-quarry',
      'codex-sinaiticus-st-catherine',
      'arch-of-titus-menorah-relief',
      'masada-fortress-and-synagogue',
      'bodmer-papyri-p66-p75',
      'chester-beatty-gospels-acts-p45',
    ],
    primaryRegions: ['Judea (Jerusalem & Bethlehem)', 'Galilee (Nazareth & Capernaum)', 'Samaria', 'Perea & Jericho'],
    chapterContexts: {
      2: {
        title: 'From Nazareth to Bethlehem & Presentation in the Jerusalem Temple',
        summary:
          'Traces the Holy Family’s 145 km ridge-route journey from Nazareth south to Bethlehem during Quirinius’s Roman census, the shepherds’ fields nearby, and the presentation of Jesus inside the Jerusalem Temple before returning home to Nazareth.',
        granularity: 'verse',
        churchIds: ['jerusalem'],
        discoveryIds: ['bethlehem-nativity-mosaics', 'nazareth-inscription-courtyard-house'],
        keyPlaces: [
          {
            name: 'Nazareth',
            lat: 32.7022,
            lng: 35.2978,
            role: 'journey-stop',
            note: 'Hometown of Joseph and Mary where Jesus grew up; excavations reveal 1st-century courtyard dwellings and rock-cut storage pits (Luke 2:4, 39).',
          },
          {
            name: 'Bethlehem (City of David)',
            lat: 31.7043,
            lng: 35.2076,
            role: 'setting',
            note: 'Ancestral town of David where Jesus was laid in a limestone manger amid terraced hills (Luke 2:4–16).',
          },
          {
            name: 'Jerusalem (Second Temple)',
            lat: 31.7781,
            lng: 35.2354,
            role: 'journey-stop',
            note: 'Sanctuary where Simeon and Anna blessed the infant Messiah and where the 12-year-old Jesus later amazed the teachers (Luke 2:22–49).',
          },
        ],
      },
      4: {
        title: 'Rejection at the Nazareth Synagogue & Ministry in Capernaum',
        summary:
          'Returning to His hometown of Nazareth, Jesus unrolls the Isaiah scroll in the village synagogue to announce the year of the LORD’s favor, is driven to the brow of the Galilean hill, and descends to Capernaum on the lakeshore to teach and heal.',
        granularity: 'both',
        churchIds: ['capernaum'],
        discoveryIds: [
          'nazareth-inscription-courtyard-house',
          'capernaum-st-peters-house',
          'magdala-first-century-synagogue',
          'bodmer-papyri-p66-p75',
          'masada-fortress-and-synagogue',
        ],
        keyPlaces: [
          {
            name: 'Nazareth (Synagogue & Ridge Brow)',
            lat: 32.7022,
            lng: 35.2978,
            role: 'setting',
            note: 'Hilltop basin overlooking the Jezreel Valley where Jesus read Isaiah 61:1–2 (Luke 4:16–30).',
          },
          {
            name: 'Capernaum',
            lat: 32.8803,
            lng: 35.5753,
            role: 'destination',
            note: 'Lakeshore town ~400 m lower in elevation ("went down to Capernaum", Luke 4:31), where Jesus healed Peter’s mother-in-law.',
          },
        ],
      },
      24: {
        title: 'Empty Tomb, Road to Emmaus & Ascension from Bethany',
        summary:
          'All of Luke’s resurrection scenes radiate out from Jerusalem: the empty tomb at dawn, the seven-mile walk with two disciples to Emmaus, supper in Jerusalem commissioning witnesses "beginning from Jerusalem," and the ascension near Bethany on the Mount of Olives — setting the launchpad for Acts 1.',
        granularity: 'both',
        churchIds: ['jerusalem'],
        discoveryIds: [
          'jerusalem-holy-sepulchre-quarry',
          'nazareth-inscription-courtyard-house',
          'bodmer-papyri-p66-p75',
          'chester-beatty-gospels-acts-p45',
        ],
        keyPlaces: [
          {
            name: 'Jerusalem (Empty Tomb & Upper Room)',
            lat: 31.7785,
            lng: 35.2296,
            role: 'setting',
            note: 'Starting point of the resurrection proclamation and waiting place for the Spirit’s power (Luke 24:1–12, 33–49).',
          },
          {
            name: 'Emmaus',
            lat: 31.8394,
            lng: 34.9894,
            role: 'journey-stop',
            note: 'Judean village northwest of Jerusalem where the risen Jesus opened the Scriptures and was recognized in the breaking of bread (Luke 24:13–35).',
          },
          {
            name: 'Bethany (Mount of Olives)',
            lat: 31.7714,
            lng: 35.2611,
            role: 'destination',
            note: 'Ridge east of Jerusalem where Jesus blessed His disciples and ascended into heaven (Luke 24:50–51).',
          },
        ],
      },
    },
  },

  john: {
    bookId: 'john',
    writtenDate: 'c. AD 85–95',
    traditionalAuthor: 'John the Apostle (the Beloved Disciple)',
    settingSummary:
      'Preserves extraordinary first-hand topographical precision in Roman Judea and Samaria — Cana of Galilee, Jacob’s Well beneath Mount Gerizim, the five-colonnaded Pool of Bethesda, the stepped Pool of Siloam, Solomon’s Portico, and the Kidron Garden — traditionally written decades later in Ephesus.',
    provenance: {
      placeName: 'Ephesus (Roman Province of Asia)',
      lat: 37.9411,
      lng: 27.3419,
      churchId: 'ephesus',
      note: 'Early church tradition (Irenaeus, Eusebius) unanimously links John’s final decades, Gospel, and tomb (Basilica of St. John) to Ephesus.',
    },
    destination: {
      placeName: 'Asia Minor & Universal Church',
      lat: 37.9411,
      lng: 27.3419,
      churchId: 'ephesus',
      note: 'Circulated rapidly across the Mediterranean; its earliest surviving fragment (P52, c. AD 125) turned up in Middle Egypt within decades of composition.',
    },
    primaryChurchIds: ['jerusalem', 'capernaum', 'samaria-sebaste', 'ephesus'],
    primaryDiscoveryIds: [
      'jerusalem-pool-of-siloam',
      'jerusalem-pool-of-bethesda',
      'sychar-jacobs-well-gerizim',
      'rylands-papyrus-p52',
      'ephesus-basilica-st-john',
      'caesarea-pilate-stone',
      'jerusalem-caiaphas-ossuary',
      'jerusalem-holy-sepulchre-quarry',
      'jerusalem-temple-warning-inscription',
      'galilean-stone-water-jars',
      'jerusalem-pilgrimage-stepped-street',
      'yehohanan-crucifixion-heel-bone',
      'bodmer-papyri-p66-p75',
    ],
    primaryRegions: ['Jerusalem & Judea', 'Samaria (Sychar)', 'Galilee (Cana & Capernaum)', 'Ephesus (Provenance)'],
    chapterContexts: {
      2: {
        title: 'First Sign at Cana of Galilee & Cleansing the Jerusalem Temple',
        summary:
          'Opens with six Jewish stone water jars at a wedding in Cana of Galilee (chalk vessels widely excavated in 1st-century Galilean villages because stone could not contract ritual impurity), followed by a brief stop in Capernaum and Passover in Herod’s monumental Temple complex in Jerusalem.',
        granularity: 'both',
        churchIds: ['capernaum', 'jerusalem'],
        discoveryIds: [
          'jerusalem-temple-warning-inscription',
          'galilean-stone-water-jars',
          'tyrian-shekel-and-tribute-coins',
          'bodmer-papyri-p66-p75',
        ],
        keyPlaces: [
          {
            name: 'Cana of Galilee',
            lat: 32.7475,
            lng: 35.3414,
            role: 'setting',
            note: 'Galilean hill village near Nazareth where stone ritual-purity jars were common archaeological fixtures (John 2:1–11).',
          },
          {
            name: 'Jerusalem (Herod’s Temple Courts)',
            lat: 31.7781,
            lng: 35.2354,
            role: 'destination',
            note: 'Note on the "46 years" of Herod’s Temple construction (started 20/19 BC) dates this Passover tightly to c. AD 27–28 (John 2:20).',
          },
        ],
      },
      4: {
        title: 'Jacob’s Well at Sychar & Worship Beneath Mount Gerizim',
        summary:
          'Traveling directly north through Samaria instead of bypassing via the Jordan Valley, Jesus rests at noon beside Jacob’s Well at Sychar. Looking straight up at the Samaritan temple ruins atop Mount Gerizim ("our fathers worshiped on this mountain"), Jesus tells the Samaritan woman that true worship transcends both Gerizim and Jerusalem.',
        granularity: 'both',
        churchIds: ['samaria-sebaste', 'capernaum'],
        discoveryIds: ['sychar-jacobs-well-gerizim', 'bodmer-papyri-p66-p75'],
        keyPlaces: [
          {
            name: 'Jacob’s Well (Sychar / Ancient Shechem Valley)',
            lat: 32.2094,
            lng: 35.2853,
            role: 'setting',
            note: '35-meter-deep hand-dug limestone shaft well ("the well is deep", John 4:11) still drawing fresh groundwater today.',
          },
          {
            name: 'Mount Gerizim (Samaritan Sanctuary)',
            lat: 32.1994,
            lng: 35.2728,
            role: 'mentioned',
            note: 'Towering directly above Jacob’s Well; excavations uncovered the massive Persian-Hellenistic Samaritan temple precinct destroyed by John Hyrcanus in 112 BC.',
          },
          {
            name: 'Cana & Capernaum',
            lat: 32.8803,
            lng: 35.5753,
            role: 'destination',
            note: 'Galilean setting where Jesus remotely heals a royal official’s son lying ill at Capernaum (John 4:46–54).',
          },
        ],
      },
      5: {
        title: 'Healing at the Five-Colonnaded Pool of Bethesda',
        summary:
          'John 5:2 describes a pool near Jerusalem’s Sheep Gate called Bethesda in Aramaic, uniquely having "five roofed colonnades." Long dismissed as symbolic allegory, 19th- and 20th-century excavations beside St. Anne’s Church revealed twin rectangular ritual basins divided by a central dam — forming literally five porticoes.',
        granularity: 'chapter',
        churchIds: ['jerusalem'],
        discoveryIds: ['jerusalem-pool-of-bethesda'],
        keyPlaces: [
          {
            name: 'Pool of Bethesda (Jerusalem)',
            lat: 31.7814,
            lng: 35.2358,
            role: 'setting',
            note: 'Double trapezoidal reservoir just north of the Temple Mount with four perimeter colonnades plus a fifth central dividing portico (John 5:2).',
          },
        ],
      },
      9: {
        title: 'Healing the Man Born Blind at the Pool of Siloam',
        summary:
          'Jesus anoints a blind man’s eyes with clay and sends him to wash in the Pool of Siloam ("Sent") at the southern tip of the City of David. In 2004, emergency utility repairs uncovered the genuine monumental 1st-century Pool of Siloam — a vast stone-stepped plaza 70 meters wide fed by Hezekiah’s Tunnel where pilgrims purified themselves before ascending the Pilgrimage Road to the Temple.',
        granularity: 'chapter',
        churchIds: ['jerusalem'],
        discoveryIds: [
          'jerusalem-pool-of-siloam',
          'hezekiahs-tunnel-siloam-inscription',
          'jerusalem-pilgrimage-stepped-street',
          'bodmer-papyri-p66-p75',
        ],
        keyPlaces: [
          {
            name: 'Pool of Siloam (Second Temple Pool, Jerusalem)',
            lat: 31.7706,
            lng: 35.2351,
            role: 'setting',
            note: 'Monumental stepped Second Temple ritual pool discovered in 2004, directly confirming the physical setting of John 9:7.',
          },
        ],
      },
      18: {
        title: 'Kidron Garden, Caiaphas & Trial Before Pilate — Rylands Papyrus P52',
        summary:
          'Moves across the Kidron Brook to Gethsemane, to the priestly courtyard of Annas and Caiaphas, and into Pontius Pilate’s Praetorium. Rylands Papyrus P52 (c. AD 125), the earliest surviving New Testament manuscript fragment ever found, preserves both sides of John 18:31–33 and 37–38 — Jesus’s courtroom exchange with Pilate on truth.',
        granularity: 'both',
        churchIds: ['jerusalem'],
        discoveryIds: ['rylands-papyrus-p52', 'caesarea-pilate-stone', 'jerusalem-caiaphas-ossuary'],
        keyPlaces: [
          {
            name: 'Kidron Valley & Garden of Gethsemane',
            lat: 31.7792,
            lng: 35.24,
            role: 'journey-stop',
            note: 'Winter stream valley crossed by Jesus and His disciples on the night of His arrest (John 18:1).',
          },
          {
            name: 'Pilate’s Praetorium (Jerusalem)',
            lat: 31.7764,
            lng: 35.2286,
            role: 'setting',
            note: 'Governor’s headquarters where Jewish leaders remained outside to avoid Passover defilement while Pilate questioned Jesus inside (John 18:28–38).',
          },
        ],
      },
      19: {
        title: 'The Stone Pavement (Gabbatha), Golgotha & the Garden Tomb',
        summary:
          'Pilate sits on the judgment seat (bema) at the Stone Pavement (Lithostrotos/Gabbatha) and hands Jesus over to be crucified at Golgotha — noted explicitly by John as "near the city" and adjacent to a garden containing a new tomb, matching the ancient quarry beneath the Church of the Holy Sepulchre.',
        granularity: 'both',
        churchIds: ['jerusalem'],
        discoveryIds: [
          'caesarea-pilate-stone',
          'jerusalem-holy-sepulchre-quarry',
          'yehohanan-crucifixion-heel-bone',
          'bodmer-papyri-p66-p75',
        ],
        keyPlaces: [
          {
            name: 'Golgotha & Garden Tomb Quarry (Jerusalem)',
            lat: 31.7785,
            lng: 35.2296,
            role: 'setting',
            note: 'Site outside Jerusalem’s first-century Second Wall combining an execution rock outcrop and rock-cut tombs (John 19:17–20, 41).',
          },
        ],
      },
      20: {
        title: 'The Empty Tomb & Resurrection Appearances in Jerusalem',
        summary:
          'Mary Magdalene, Peter, and the Beloved Disciple run to the garden tomb on the first day of the week; that evening and eight days later, the risen Jesus appears behind locked doors in Jerusalem to commission the disciples and restore Thomas.',
        granularity: 'chapter',
        churchIds: ['jerusalem'],
        discoveryIds: [
          'jerusalem-holy-sepulchre-quarry',
          'nazareth-inscription-courtyard-house',
          'bodmer-papyri-p66-p75',
        ],
        keyPlaces: [
          {
            name: 'Garden Tomb & Locked Room (Jerusalem)',
            lat: 31.7785,
            lng: 35.2296,
            role: 'setting',
            note: 'Birthplace of Easter faith in Jerusalem, where Jesus breathed the Spirit on the disciples (John 20:1–29).',
          },
        ],
      },
    },
  },

  // =========================================================================
  // NEW TESTAMENT — ACTS OF THE APOSTLES (ALL 28 CHAPTERS)
  // =========================================================================
  acts: {
    bookId: 'acts',
    writtenDate: 'c. AD 62–85',
    traditionalAuthor: 'Luke the Physician',
    settingSummary:
      'The geographical backbone of the early church: expanding concentrically along Acts 1:8 from Jerusalem across Judea and Samaria, Syrian Antioch, Cyprus, Galatia, Macedonia, Achaia, and Asia Minor, culminating in Paul’s Roman custody at the heart of the Empire.',
    provenance: {
      placeName: 'Rome / Achaia',
      lat: 41.9028,
      lng: 12.4964,
      churchId: 'rome',
      note: 'Volume 2 of Luke–Acts, concluding with Paul’s two-year unhindered ministry in Rome (AD 60–62).',
    },
    destination: {
      placeName: 'Theophilus & Mediterranean Churches',
      lat: 41.9028,
      lng: 12.4964,
      note: 'Demonstrates the unstoppable spread of the gospel across Roman civic jurisdictions from Jerusalem to Rome.',
    },
    primaryChurchIds: [
      'jerusalem',
      'caesarea-maritima',
      'antioch-syria',
      'pisidian-antioch',
      'philippi',
      'thessalonica',
      'athens',
      'corinth',
      'ephesus',
      'rome',
    ],
    primaryDiscoveryIds: [
      'delphi-gallio-inscription',
      'corinth-bema-judgment-seat',
      'ephesus-great-theatre-artemis',
      'thessalonica-politarch-inscription',
      'philippi-octagonal-church-forum',
      'athens-areopagus-mars-hill',
      'antioch-church-st-peter',
      'paphos-sergius-paulus-villa',
      'pisidian-antioch-st-paul-basilica',
      'caesarea-herodian-harbor-theatre',
      'jerusalem-temple-warning-inscription',
      'rome-vatican-necropolis-catacombs',
      'jerusalem-first-century-mikvaot',
      'theodotus-synagogue-inscription',
      'damascus-straight-street-roman-arch',
      'tarsus-roman-road-pauls-well',
      'perga-hellenistic-gate-and-colonade',
      'alexandria-troas-harbor-and-assos',
      'miletus-theatre-god-fearers-inscription',
      'tyre-roman-hippodrome-basilica',
      'pompeii-sator-and-herculaneum-cross',
      'chester-beatty-gospels-acts-p45',
    ],
    primaryRegions: ['Judea & Samaria', 'Syria & Cyprus', 'Asia Minor (Galatia & Asia)', 'Macedonia & Achaia', 'Italy (Rome)'],
    chapterContexts: {
      1: {
        title: 'Ascension from the Mount of Olives & the Upper Room in Jerusalem',
        summary:
          'Sets the geographical blueprint of the entire book (Acts 1:8: "in Jerusalem and in all Judea and Samaria, and to the end of the earth"). After the ascension from the Mount of Olives, the 120 disciples devote themselves to prayer in Jerusalem’s Upper Room.',
        granularity: 'chapter',
        churchIds: ['jerusalem'],
        discoveryIds: ['jerusalem-holy-sepulchre-quarry'],
        keyPlaces: [
          {
            name: 'Mount of Olives (Jerusalem)',
            lat: 31.7781,
            lng: 35.2458,
            role: 'setting',
            note: 'Sabbath day’s journey (~1 km) east of Jerusalem where Jesus ascended (Acts 1:9–12).',
          },
          {
            name: 'Upper Room (Western Hill, Jerusalem)',
            lat: 31.7717,
            lng: 35.2292,
            role: 'setting',
            note: 'Gathering place of the Eleven, Mary, and the 120 believers awaiting Pentecost (Acts 1:13–15).',
          },
        ],
      },
      2: {
        title: 'Pentecost in Jerusalem & Pilgrims from Across the Diaspora',
        summary:
          'At Shavuot (Pentecost), the Spirit falls upon the disciples in Jerusalem before devout Jews from every corner of the Roman and Parthian worlds — Parthia, Mesopotamia, Cappadocia, Pontus, Asia, Egypt, Crete, and Rome. Hundreds of excavated ritual immersion pools (mikva’ot) along the Southern Steps of the Temple Mount illuminate how 3,000 converts were baptized in a single day.',
        granularity: 'both',
        churchIds: ['jerusalem', 'rome', 'alexandria', 'crete-gortyn', 'pontus-sinope', 'cappadocia-caesarea', 'ephesus'],
        discoveryIds: [
          'jerusalem-temple-warning-inscription',
          'jerusalem-first-century-mikvaot',
          'jerusalem-pilgrimage-stepped-street',
        ],
        keyPlaces: [
          {
            name: 'Jerusalem (Temple Southern Steps & Mikva’ot)',
            lat: 31.7756,
            lng: 35.2361,
            role: 'setting',
            note: 'Excavated rows of 1st-century Jewish immersion baths beside the Temple plaza could easily accommodate mass Pentecost baptisms (Acts 2:41).',
          },
        ],
      },
      3: {
        title: 'Healing at the Beautiful Gate & Preaching in Solomon’s Portico',
        summary:
          'Peter and John ascend to the Jerusalem Temple at the ninth hour (3 p.m. evening sacrifice), heal a lame beggar at the Beautiful Gate, and address the gathering crowd beneath the towering eastern colonnade of Solomon’s Portico.',
        granularity: 'chapter',
        churchIds: ['jerusalem'],
        discoveryIds: [
          'jerusalem-temple-warning-inscription',
          'jerusalem-pilgrimage-stepped-street',
          'temple-trumpeting-place-inscription',
        ],
        keyPlaces: [
          {
            name: 'Jerusalem (Temple Mount — Solomon’s Portico)',
            lat: 31.7781,
            lng: 35.237,
            role: 'setting',
            note: 'Monumental eastern stoa of Herod’s Temple where the earliest Jerusalem congregation gathered daily (Acts 3:11).',
          },
        ],
      },
      4: {
        title: 'Apostles Before High Priests Annas & Caiaphas in Jerusalem',
        summary:
          'Arrested by the Temple captain for proclaiming Jesus’s resurrection, Peter and John stand trial before the priestly dynasty of Annas and Caiaphas — the same family attested by the ornate Caiaphas ossuary discovered in 1990 — and return to a Spirit-shaken house assembly in Jerusalem.',
        granularity: 'chapter',
        churchIds: ['jerusalem'],
        discoveryIds: ['jerusalem-caiaphas-ossuary'],
        keyPlaces: [
          {
            name: 'Jerusalem (Sanhedrin & Temple Precinct)',
            lat: 31.7775,
            lng: 35.2345,
            role: 'setting',
            note: 'Seat of the priestly aristocracy where the apostles boldly proclaimed salvation in no other name (Acts 4:5–12).',
          },
        ],
      },
      5: {
        title: 'The Growing Jerusalem Church in Solomon’s Portico',
        summary:
          'Believers from surrounding Judean towns stream into Jerusalem, assembling in Solomon’s Portico despite apostolic arrests and Gamaliel’s cautious counsel before the Sanhedrin.',
        granularity: 'chapter',
        churchIds: ['jerusalem'],
        discoveryIds: ['jerusalem-caiaphas-ossuary'],
        keyPlaces: [
          {
            name: 'Jerusalem (Solomon’s Portico & Public Prison)',
            lat: 31.7781,
            lng: 35.237,
            role: 'setting',
            note: 'Public meeting space of the early Jerusalem church amid growing friction with the Sadducean leadership (Acts 5:12, 18).',
          },
        ],
      },
      6: {
        title: 'Hellenistic Diaspora Synagogues & the Seven Deacons in Jerusalem',
        summary:
          'Tensions between Aramaic-speaking Hebrews and Greek-speaking Diaspora Jews ("Hellenists") prompt the appointment of the Seven — including Stephen and Nicolaus, a proselyte from Antioch. Stephen debates in Jerusalem’s Synagogue of the Freedmen (representing Cyrene, Alexandria, Cilicia, and Asia).',
        granularity: 'chapter',
        churchIds: ['jerusalem', 'antioch-syria', 'alexandria', 'tarsus'],
        discoveryIds: [
          'jerusalem-temple-warning-inscription',
          'theodotus-synagogue-inscription',
          'chester-beatty-gospels-acts-p45',
        ],
        keyPlaces: [
          {
            name: 'Jerusalem (Diaspora Synagogues Quarter)',
            lat: 31.7739,
            lng: 35.2356,
            role: 'setting',
            note: 'City of David area where the 1st-century Greek Theodotos Synagogue Inscription confirms Greek-speaking Diaspora pilgrim synagogues in Jerusalem (Acts 6:9).',
          },
        ],
      },
      7: {
        title: 'Stephen’s Redemptive Geography Speech & Martyrdom Outside Jerusalem',
        summary:
          'Before the Sanhedrin, Stephen traces God’s presence outside any single temple — across Mesopotamia (Ur and Haran), Egypt, Midian, and Mount Sinai — before being cast outside Jerusalem’s city walls and stoned at the feet of young Saul of Tarsus.',
        granularity: 'both',
        churchIds: ['jerusalem', 'tarsus'],
        discoveryIds: ['ur-great-ziggurat'],
        keyPlaces: [
          {
            name: 'Jerusalem (Outside the Northern Gate)',
            lat: 31.7822,
            lng: 35.2306,
            role: 'setting',
            note: 'Execution site outside the walls (traditionally near Damascus/St. Stephen’s Gate) triggering the church’s scattering (Acts 7:58).',
          },
        ],
      },
      8: {
        title: 'Philip’s Mission: Samaria, the Gaza Desert Road, Azotus & Caesarea',
        summary:
          'Persecution scatters Jerusalem believers along the second ring of Acts 1:8: Philip preaches in the city of Samaria (Sebaste), meets the Ethiopian court treasurer on the desert road descending toward Gaza, and evangelizes north up the Mediterranean coast from Azotus (Ashdod) to Caesarea Maritima.',
        granularity: 'verse',
        churchIds: ['samaria-sebaste', 'jerusalem', 'azotus', 'caesarea-maritima'],
        discoveryIds: ['sychar-jacobs-well-gerizim', 'caesarea-herodian-harbor-theatre'],
        keyPlaces: [
          {
            name: 'Samaria (Sebaste)',
            lat: 32.2764,
            lng: 35.195,
            role: 'journey-stop',
            note: 'Rebuilt by Herod the Great; site of Philip’s revival and Peter and John’s apostolic confirmation (Acts 8:5–17).',
          },
          {
            name: 'Road from Jerusalem to Gaza',
            lat: 31.56,
            lng: 34.72,
            role: 'journey-stop',
            note: 'Southwestern highway toward Egypt where Philip baptized the Ethiopian eunuch reading Isaiah 53 (Acts 8:26–39).',
          },
          {
            name: 'Azotus (Ashdod)',
            lat: 31.758,
            lng: 34.657,
            role: 'journey-stop',
            note: 'Coastal Philistine plain town where Philip resumed his northward coastal evangelism (Acts 8:40).',
          },
          {
            name: 'Caesarea Maritima',
            lat: 32.5,
            lng: 34.8906,
            role: 'destination',
            note: 'Herodian port capital where Philip settled and established a lasting home base (Acts 8:40; 21:8).',
          },
        ],
      },
      9: {
        title: 'Saul on the Damascus Road; Peter’s Ministry in Lydda & Joppa',
        summary:
          'Tracks two pivotal geographic breakthroughs: Saul is blinded by the risen Christ approaching Damascus (housed on Straight Street, still a major east–west artery in Old Damascus) before escaping via Jerusalem and Caesarea to Tarsus; meanwhile Peter travels down the coastal plain to heal Aeneas in Lydda and raise Tabitha in Joppa.',
        granularity: 'verse',
        churchIds: ['damascus', 'jerusalem', 'caesarea-maritima', 'tarsus', 'lydda', 'joppa'],
        discoveryIds: [
          'caesarea-herodian-harbor-theatre',
          'damascus-straight-street-roman-arch',
          'tarsus-roman-road-pauls-well',
          'chester-beatty-gospels-acts-p45',
        ],
        keyPlaces: [
          {
            name: 'Damascus (Straight Street)',
            lat: 33.5102,
            lng: 36.3064,
            role: 'setting',
            note: 'Ancient oasis metropolis 220 km northeast of Jerusalem; its Roman Via Recta ("Straight Street", Acts 9:11) still bisects the old city.',
          },
          {
            name: 'Tarsus (Cilicia)',
            lat: 36.9165,
            lng: 34.8952,
            role: 'destination',
            note: 'Saul’s university hometown to which Jerusalem believers sent him for safety (Acts 9:30).',
          },
          {
            name: 'Lydda (Lod)',
            lat: 31.9514,
            lng: 34.8953,
            role: 'journey-stop',
            note: 'Plain of Sharon crossroads where Peter healed the paralyzed Aeneas (Acts 9:32–35).',
          },
          {
            name: 'Joppa (Jaffa)',
            lat: 32.0543,
            lng: 34.7516,
            role: 'journey-stop',
            note: 'Mediterranean harbor where Peter raised Dorcas (Tabitha) and stayed at Simon the tanner’s seaside house (Acts 9:36–43).',
          },
        ],
      },
      10: {
        title: 'Joppa to Caesarea Maritima — Cornelius & the Gentile Pentecost',
        summary:
          'God orchestrates a two-city coastal convergence: Roman centurion Cornelius in the provincial capital of Caesarea Maritima sends messengers 55 km south to Joppa, where Peter receives his rooftop vision of clean animals and walks north to preach the gospel to the first uncircumcised Gentile household.',
        granularity: 'both',
        churchIds: ['joppa', 'caesarea-maritima'],
        discoveryIds: ['caesarea-herodian-harbor-theatre', 'caesarea-pilate-stone', 'megiddo-christian-prayer-hall'],
        keyPlaces: [
          {
            name: 'Joppa (House of Simon the Tanner)',
            lat: 32.0543,
            lng: 34.7516,
            role: 'journey-stop',
            note: 'Seaside tanning quarter (placed by the water for odor and ritual convenience) where Peter received his vision (Acts 10:6–16).',
          },
          {
            name: 'Caesarea Maritima',
            lat: 32.5,
            lng: 34.8906,
            role: 'setting',
            note: 'Seat of the Roman prefect and Italian Cohort; monumental artificial port where the Spirit fell on Gentiles (Acts 10:1, 24–48).',
          },
        ],
      },
      11: {
        title: 'Antioch of Syria — Where Disciples Were First Called "Christians"',
        summary:
          'Refugees from Stephen’s persecution reach Phoenicia, Cyprus, and Antioch on the Orontes — the third-largest city in the Roman Empire — and begin preaching to Greeks. Barnabas recruits Saul from Tarsus for a year of teaching in Antioch, birthing the first multi-ethnic Gentile-mission church and the name "Christians" (Acts 11:26).',
        granularity: 'both',
        churchIds: ['antioch-syria', 'jerusalem', 'tarsus', 'salamis', 'tyre', 'sidon'],
        discoveryIds: ['antioch-church-st-peter', 'tarsus-roman-road-pauls-well'],
        keyPlaces: [
          {
            name: 'Antioch of Syria (Antakya)',
            lat: 36.2021,
            lng: 36.1604,
            role: 'setting',
            note: 'Cosmopolitan Syrian capital (~300,000–500,000 residents) where the rock-hewn Cave Church of St. Peter preserves early Antiochene memory (Acts 11:19–26).',
          },
          {
            name: 'Tarsus',
            lat: 36.9165,
            lng: 34.8952,
            role: 'journey-stop',
            note: 'City ~180 km northwest of Antioch where Barnabas sought out Saul to co-pastor the booming church (Acts 11:25).',
          },
          {
            name: 'Jerusalem',
            lat: 31.7767,
            lng: 35.2345,
            role: 'destination',
            note: 'Recipient of Antioch’s famine-relief collection during Emperor Claudius’s reign (Acts 11:27–30).',
          },
        ],
      },
      12: {
        title: 'Herod Agrippa I in Jerusalem & His Death at the Caesarea Theatre',
        summary:
          'After executing James son of Zebedee and imprisoning Peter in Jerusalem (who escapes to the house church of Mary, mother of John Mark), Herod Agrippa I travels to Caesarea Maritima — where Josephus independently confirms he was struck fatally in AD 44 while wearing gleaming silver robes in the seaside Herodian theatre.',
        granularity: 'both',
        churchIds: ['jerusalem', 'caesarea-maritima', 'tyre', 'sidon', 'antioch-syria'],
        discoveryIds: ['caesarea-herodian-harbor-theatre'],
        keyPlaces: [
          {
            name: 'Jerusalem (House of Mary, Mother of Mark)',
            lat: 31.774,
            lng: 35.231,
            role: 'setting',
            note: 'Early Jerusalem house church praying through the night during Peter’s imprisonment (Acts 12:12).',
          },
          {
            name: 'Caesarea Maritima (Herodian Theatre)',
            lat: 32.4959,
            lng: 34.8906,
            role: 'destination',
            note: 'Excavated seaside Roman theatre where Agrippa I accepted divine acclamation from Tyre and Sidon delegates and died (Acts 12:20–23).',
          },
        ],
      },
      13: {
        title: 'First Missionary Journey: Antioch → Cyprus (Salamis & Paphos) → Perga → Pisidian Antioch',
        summary:
          'Commissioned from Antioch of Syria via Seleucia, Barnabas and Saul sail across Cyprus from Salamis to the Roman capital Paphos (converting Proconsul Sergius Paulus, attested by Cypriot and Pisidian inscriptions), then cross to Perga in Pamphylia and climb the rugged Taurus Mountains to the Roman colony of Pisidian Antioch.',
        granularity: 'verse',
        churchIds: ['antioch-syria', 'salamis', 'paphos', 'perga', 'pisidian-antioch'],
        discoveryIds: [
          'paphos-sergius-paulus-villa',
          'pisidian-antioch-st-paul-basilica',
          'antioch-church-st-peter',
          'perga-hellenistic-gate-and-colonade',
          'chester-beatty-gospels-acts-p45',
        ],
        keyPlaces: [
          {
            name: 'Seleucia Pieria (Port of Antioch)',
            lat: 36.1244,
            lng: 35.9219,
            role: 'journey-stop',
            note: 'Harbor of Syrian Antioch from which Barnabas and Saul embarked (Acts 13:4).',
          },
          {
            name: 'Salamis (Eastern Cyprus)',
            lat: 35.1847,
            lng: 33.9025,
            role: 'journey-stop',
            note: 'Barnabas’s home island port with multiple Jewish synagogues (Acts 13:5).',
          },
          {
            name: 'Paphos (Roman Capital of Cyprus)',
            lat: 34.7575,
            lng: 32.4067,
            role: 'journey-stop',
            note: 'Seat of Proconsul Sergius Paulus; Saul begins using his Roman name Paul here (Acts 13:6–12).',
          },
          {
            name: 'Perga in Pamphylia',
            lat: 36.9608,
            lng: 30.8533,
            role: 'journey-stop',
            note: 'Lowland Pamphylian city where John Mark departed back to Jerusalem (Acts 13:13).',
          },
          {
            name: 'Pisidian Antioch (Yalvaç)',
            lat: 38.3056,
            lng: 31.1892,
            role: 'setting',
            note: 'Highland Roman colony linked to Sergius Paulus’s family estates; site of Paul’s landmark synagogue sermon and later St. Paul Basilica (Acts 13:14–52).',
          },
        ],
      },
      14: {
        title: 'Iconium, Lystra, Derbe & Return via Attalia to Syrian Antioch',
        summary:
          'Driven east along the Roman Via Sebaste, Paul and Barnabas preach in Iconium, are mistaken for Hermes and Zeus after healing a lame man in rustic Lycaonian Lystra (Zoldera Tell, where inscriptions confirm local Zeus-Hermes devotion!), plant a church at frontier Derbe (Kerti Höyük), and retrace their route appointing elders before sailing from Attalia home to Antioch.',
        granularity: 'verse',
        churchIds: ['iconium', 'lystra', 'derbe', 'pisidian-antioch', 'perga', 'attalia', 'antioch-syria'],
        discoveryIds: [
          'lystra-zoldera-tell',
          'derbe-kerti-hoyuk-inscription',
          'pisidian-antioch-st-paul-basilica',
          'perga-hellenistic-gate-and-colonade',
          'chester-beatty-gospels-acts-p45',
        ],
        keyPlaces: [
          {
            name: 'Iconium (Konya)',
            lat: 37.8714,
            lng: 32.4846,
            role: 'journey-stop',
            note: 'Fertile Anatolian plain city on the Via Sebaste where many Jews and Greeks believed (Acts 14:1–6).',
          },
          {
            name: 'Lystra (Zoldera Tell)',
            lat: 37.575,
            lng: 32.4536,
            role: 'setting',
            note: 'Roman colony in Lycaonia where crowds hailed Barnabas as Zeus and Paul as Hermes before stoning Paul (Acts 14:8–20).',
          },
          {
            name: 'Derbe (Kerti Höyük)',
            lat: 37.35,
            lng: 33.3667,
            role: 'journey-stop',
            note: 'Southeastern frontier city of Roman Galatia, confirmed by a 1956 dedicatory inscription (Acts 14:20–21).',
          },
          {
            name: 'Attalia (Antalya)',
            lat: 36.8841,
            lng: 30.7056,
            role: 'journey-stop',
            note: 'Pamphylian harbor port from which Paul and Barnabas sailed back to Syrian Antioch (Acts 14:25–26).',
          },
        ],
      },
      15: {
        title: 'The Jerusalem Council & Launch of the Second Missionary Journey',
        summary:
          'Disputes over Gentile circumcision send Paul and Barnabas south from Antioch through Phoenicia and Samaria to the Jerusalem Council, which affirms Gentile inclusion without Torah circumcision. Back in Antioch, Paul and Barnabas part ways — Barnabas sailing to Cyprus while Paul and Silas head overland through Syria and Cilicia.',
        granularity: 'both',
        churchIds: ['antioch-syria', 'jerusalem', 'salamis', 'tarsus'],
        discoveryIds: ['antioch-church-st-peter', 'tarsus-roman-road-pauls-well', 'chester-beatty-gospels-acts-p45'],
        keyPlaces: [
          {
            name: 'Antioch of Syria',
            lat: 36.2021,
            lng: 36.1604,
            role: 'setting',
            note: 'Sending church where the circumcision debate erupted and the Jerusalem decree was joyfully read (Acts 15:1–2, 30–35).',
          },
          {
            name: 'Jerusalem',
            lat: 31.7767,
            lng: 35.2345,
            role: 'destination',
            note: 'Site of the c. AD 49 Apostolic Council presided over by James and Peter (Acts 15:4–29).',
          },
        ],
      },
      16: {
        title: 'Crossing into Europe: Troas Vision & the First European Church at Philippi',
        summary:
          'Recruiting young Timothy in Lystra, Paul’s team is guided across Anatolia to the Aegean port of Troas, receives the vision of the Macedonian man, and sails via Samothrace and Neapolis to the proud Roman colony of Philippi. Outside the gate by the Gangites River, purple-cloth merchant Lydia (from Thyatira) becomes Europe’s first recorded convert before Paul and Silas’s earthquake deliverance in the forum jail.',
        granularity: 'both',
        churchIds: ['derbe', 'lystra', 'troas', 'philippi', 'thyatira'],
        discoveryIds: [
          'philippi-octagonal-church-forum',
          'lystra-zoldera-tell',
          'derbe-kerti-hoyuk-inscription',
          'thyatira-guild-inscriptions',
          'alexandria-troas-harbor-and-assos',
          'chester-beatty-gospels-acts-p45',
        ],
        keyPlaces: [
          {
            name: 'Lystra',
            lat: 37.575,
            lng: 32.4536,
            role: 'journey-stop',
            note: 'Hometown where Timothy joined Paul’s missionary team (Acts 16:1–3).',
          },
          {
            name: 'Alexandria Troas',
            lat: 39.7511,
            lng: 26.1536,
            role: 'journey-stop',
            note: 'Northwest Anatolian port where Paul saw the Macedonian vision and Luke’s "we" narrative begins (Acts 16:8–11).',
          },
          {
            name: 'Neapolis (Kavala)',
            lat: 40.937,
            lng: 24.415,
            role: 'journey-stop',
            note: 'Aegean harbor serving Philippi along the Via Egnatia (Acts 16:11).',
          },
          {
            name: 'Philippi (Roman Forum & Gangites River)',
            lat: 41.0131,
            lng: 24.2867,
            role: 'setting',
            note: 'Leading Macedonian Roman colony; excavations revealed the forum bema, Roman prison crypt, and later Octagonal Basilica of St. Paul (Acts 16:12–40).',
          },
        ],
      },
      17: {
        title: 'Via Egnatia to Thessalonica & Berea; Paul on the Athens Areopagus',
        summary:
          'Following the paved Via Egnatia west through Amphipolis and Apollonia, Paul plants churches in Thessalonica — where Luke’s rare civic title "politarchs" is confirmed by surviving Macedonian inscriptions — and noble-minded Berea, before sailing south to Athens to address Stoic and Epicurean philosophers on the rocky Areopagus ("Mars Hill") beneath the Parthenon.',
        granularity: 'both',
        churchIds: ['thessalonica', 'berea', 'athens'],
        discoveryIds: ['thessalonica-politarch-inscription', 'athens-areopagus-mars-hill'],
        keyPlaces: [
          {
            name: 'Amphipolis & Apollonia',
            lat: 40.8244,
            lng: 23.8489,
            role: 'journey-stop',
            note: 'Sequential Via Egnatia highway stations linking Philippi and Thessalonica (Acts 17:1).',
          },
          {
            name: 'Thessalonica',
            lat: 40.6401,
            lng: 22.9444,
            role: 'setting',
            note: 'Capital of Macedonia where the mob dragged Jason before the city "politarchs" — a title once doubted until the Vardar Gate inscription confirmed it (Acts 17:1–9).',
          },
          {
            name: 'Berea (Veria)',
            lat: 40.5244,
            lng: 22.2024,
            role: 'journey-stop',
            note: 'Foothill Macedonian town whose synagogue examined the Scriptures daily (Acts 17:10–14).',
          },
          {
            name: 'Athens (Agora & Areopagus / Mars Hill)',
            lat: 37.9722,
            lng: 23.7233,
            role: 'setting',
            note: 'Limestone outcrop northwest of the Acropolis where Paul spoke on the "Unknown God" and won Dionysius the Areopagite (Acts 17:16–34).',
          },
        ],
      },
      18: {
        title: '18 Months in Corinth (Gallio’s Bema) → Cenchreae → Ephesus → Antioch',
        summary:
          'Marks the chronological anchor of New Testament history: in cosmopolitan Corinth, Paul works as a tentmaker with Priscilla and Aquila (expelled from Rome under Claudius’s AD 49 edict) and is dragged before Proconsul Gallio at the excavated marble Bema in the Corinthian Forum. The Delphi Gallio Inscription pins Gallio’s proconsulship precisely to AD 51–52! Paul departs via Corinth’s eastern port Cenchreae, briefly visits Ephesus, and returns to Antioch.',
        granularity: 'both',
        churchIds: ['corinth', 'cenchreae', 'ephesus', 'caesarea-maritima', 'antioch-syria', 'alexandria'],
        discoveryIds: [
          'delphi-gallio-inscription',
          'corinth-bema-judgment-seat',
          'corinth-synagogue-of-the-hebrews',
          'corinth-erastus-inscription',
          'cenchreae-harbor-basilica',
        ],
        keyPlaces: [
          {
            name: 'Ancient Corinth (Forum Bema & Synagogue Quarter)',
            lat: 37.9061,
            lng: 22.8803,
            role: 'setting',
            note: 'Wealthy Isthmus capital where the elevated marble Bema (judgment seat) and "Synagogue of the Hebrews" lintel survive in the excavated forum (Acts 18:1–17).',
          },
          {
            name: 'Delphi (Gallio Inscription)',
            lat: 38.4824,
            lng: 22.501,
            role: 'mentioned',
            note: 'Sanctuary across the Corinthian Gulf preserving Emperor Claudius’s AD 52 letter naming "L. Junius Gallio, my friend and proconsul of Achaia."',
          },
          {
            name: 'Cenchreae (Eastern Port of Corinth)',
            lat: 37.8831,
            lng: 22.9897,
            role: 'journey-stop',
            note: 'Saronic Gulf harbor where Paul cut his hair for a vow before sailing to Ephesus (Acts 18:18).',
          },
          {
            name: 'Ephesus',
            lat: 37.9411,
            lng: 27.3419,
            role: 'journey-stop',
            note: 'Brief stop leaving Priscilla and Aquila, who later instruct eloquent Apollos of Alexandria here (Acts 18:19–28).',
          },
        ],
      },
      19: {
        title: 'Three Years in Ephesus: Hall of Tyrannus, Artemis & the Great Theatre Riot',
        summary:
          'During his longest single-city stay, Paul teaches daily in Ephesus’s Hall of Tyrannus so that "all the residents of Asia heard the word" (birthing the Seven Churches and Lycus Valley churches). When silversmith Demetrius sees sales of silver shrines of Artemis plummeting, 24,000 Ephesians roar for two hours inside the still-standing Great Theatre overlooking the Harbor Street.',
        granularity: 'both',
        churchIds: ['ephesus', 'corinth'],
        discoveryIds: ['ephesus-great-theatre-artemis', 'ephesus-basilica-st-john', 'corinth-erastus-inscription'],
        keyPlaces: [
          {
            name: 'Ephesus (Great Theatre & Temple of Artemis)',
            lat: 37.9411,
            lng: 27.3419,
            role: 'setting',
            note: 'Monumental 24,000-seat theatre and nearby Artemision (one of the Seven Wonders) that frame the silversmith riot (Acts 19:23–41).',
          },
        ],
      },
      20: {
        title: 'Macedonia, Troas, Assos & Paul’s Farewell to the Ephesian Elders at Miletus',
        summary:
          'Sweeping through Macedonia and three winter months in Greece (Corinth, where he writes Romans), Paul gathers delegates carrying the Jerusalem relief offering, raises Eutychus during an all-night Troas gathering, walks overland to Assos, and sails past Ephesus to deliver his tearful farewell to the Ephesian elders on the harbor of Miletus.',
        granularity: 'verse',
        churchIds: ['philippi', 'corinth', 'troas', 'assos', 'miletus', 'ephesus', 'thessalonica', 'berea', 'derbe'],
        discoveryIds: [
          'ephesus-great-theatre-artemis',
          'philippi-octagonal-church-forum',
          'alexandria-troas-harbor-and-assos',
          'miletus-theatre-god-fearers-inscription',
        ],
        keyPlaces: [
          {
            name: 'Philippi',
            lat: 41.0131,
            lng: 24.2867,
            role: 'journey-stop',
            note: 'Port from which Luke rejoins Paul after Passover ("Days of Unleavened Bread", Acts 20:6).',
          },
          {
            name: 'Alexandria Troas',
            lat: 39.7511,
            lng: 26.1536,
            role: 'journey-stop',
            note: 'Seven-day stop where Eutychus fell from a third-story window during Paul’s midnight discourse (Acts 20:6–12).',
          },
          {
            name: 'Assos',
            lat: 39.4906,
            lng: 26.3367,
            role: 'journey-stop',
            note: 'Clifftop Aegean port reached by Paul on foot along the Roman road across the Troad (Acts 20:13–14).',
          },
          {
            name: 'Miletus',
            lat: 37.5308,
            lng: 27.2783,
            role: 'setting',
            note: 'Ionian harbor ~50 km south of Ephesus where the Ephesian elders knelt and wept with Paul on the beach (Acts 20:17–38).',
          },
        ],
      },
      21: {
        title: 'Voyage to Judea (Tyre, Ptolemais, Caesarea) & Arrest in the Jerusalem Temple',
        summary:
          'Coasting past Cos, Rhodes, and Patara, Paul lands at Tyre and Ptolemais, visits Philip the Evangelist in Caesarea (where Agabus prophesies his chains), and ascends to Jerusalem. Asian Jews falsely accuse him of bringing Trophimus the Ephesian past the limestone balustrade into the Inner Temple — the exact boundary marked by the excavated Greek Temple Warning Inscription threatening Gentiles with death!',
        granularity: 'verse',
        churchIds: ['tyre', 'ptolemais', 'caesarea-maritima', 'jerusalem', 'ephesus', 'tarsus'],
        discoveryIds: [
          'jerusalem-temple-warning-inscription',
          'caesarea-herodian-harbor-theatre',
          'tyre-roman-hippodrome-basilica',
          'tarsus-roman-road-pauls-well',
          'temple-trumpeting-place-inscription',
        ],
        keyPlaces: [
          {
            name: 'Patara (Lycia)',
            lat: 36.2614,
            lng: 29.3144,
            role: 'journey-stop',
            note: 'Lycian port where Paul transferred to an open-sea merchant ship bound for Phoenicia (Acts 21:1–2).',
          },
          {
            name: 'Tyre',
            lat: 33.2705,
            lng: 35.2038,
            role: 'journey-stop',
            note: 'Seven-day layover where local believers knelt with Paul on the beach (Acts 21:3–6).',
          },
          {
            name: 'Ptolemais (Acre / Akko)',
            lat: 32.9278,
            lng: 35.0764,
            role: 'journey-stop',
            note: 'Bay port just north of Mount Carmel where Paul greeted the local church for one day (Acts 21:7).',
          },
          {
            name: 'Caesarea Maritima',
            lat: 32.5,
            lng: 34.8906,
            role: 'journey-stop',
            note: 'Home of Philip the Evangelist and his four prophesying daughters (Acts 21:8–14).',
          },
          {
            name: 'Jerusalem (Temple Balustrade / Soreg)',
            lat: 31.7781,
            lng: 35.2354,
            role: 'setting',
            note: 'Site of the Temple riot sparked by the Gentile exclusion boundary confirmed by the Temple Warning Inscription (Acts 21:27–36).',
          },
        ],
      },
      22: {
        title: 'Paul’s Aramaic Defense on the Antonia Fortress Steps in Jerusalem',
        summary:
          'Rescued from the mob by the Roman tribune stationed in the Antonia Fortress overlooking the northwest corner of the Temple Mount, Paul addresses Jerusalem in Aramaic, recounting his Tarsus birth, Gamaliel education, Damascus Road call, and Roman citizenship.',
        granularity: 'chapter',
        churchIds: ['jerusalem', 'tarsus', 'damascus'],
        discoveryIds: [
          'jerusalem-temple-warning-inscription',
          'tarsus-roman-road-pauls-well',
          'damascus-straight-street-roman-arch',
        ],
        keyPlaces: [
          {
            name: 'Antonia Fortress Steps (Jerusalem)',
            lat: 31.7803,
            lng: 35.2347,
            role: 'setting',
            note: 'Roman garrison tower directly abutting the northwest Temple courtyard where Paul addressed the crowd (Acts 21:40–22:29).',
          },
        ],
      },
      23: {
        title: 'Sanhedrin Conspiracy & Night Escort via Antipatris to Caesarea',
        summary:
          'After a turbulent Sanhedrin hearing and a nighttime vision promising Paul will testify in Rome, Roman tribune Claudius Lysias foils a 40-man assassination plot by rushing Paul under 470-soldier guard down the Judean highway overnight to Antipatris (Tel Aphek) and onward to Governor Felix in Caesarea Maritima.',
        granularity: 'verse',
        churchIds: ['jerusalem', 'caesarea-maritima', 'rome'],
        discoveryIds: ['caesarea-herodian-harbor-theatre'],
        keyPlaces: [
          {
            name: 'Jerusalem (Antonia Barracks)',
            lat: 31.7803,
            lng: 35.2347,
            role: 'journey-stop',
            note: 'Where the Lord stood by Paul assuring him of witness in Rome (Acts 23:11).',
          },
          {
            name: 'Antipatris (Tel Aphek)',
            lat: 32.1058,
            lng: 34.9322,
            role: 'journey-stop',
            note: 'Herodian fortified relay station on the Via Maris ~60 km from Jerusalem where foot soldiers turned back (Acts 23:31–32).',
          },
          {
            name: 'Caesarea Maritima (Herod’s Praetorium)',
            lat: 32.495,
            lng: 34.8886,
            role: 'destination',
            note: 'Excavated Promontory Palace overlooking the Mediterranean where Paul was held for two years (Acts 23:33–35).',
          },
        ],
      },
      24: {
        title: 'Trial Before Roman Governor Antonius Felix in Caesarea Maritima',
        summary:
          'High Priest Ananias and orator Tertullus descend from Jerusalem to prosecute Paul before Procurator Felix in Herod’s coastal Promontory Palace at Caesarea. Paul remains in Caesarea custody for two years (AD 57–59), allowing constant access to friends — and likely giving Luke time to interview Palestinian eyewitnesses.',
        granularity: 'chapter',
        churchIds: ['caesarea-maritima', 'jerusalem'],
        discoveryIds: ['caesarea-herodian-harbor-theatre'],
        keyPlaces: [
          {
            name: 'Caesarea Maritima (Promontory Palace Praetorium)',
            lat: 32.495,
            lng: 34.8886,
            role: 'setting',
            note: 'Excavated Roman governor’s palace with central audience hall and holding cells where Paul reasoned with Felix and Drusilla (Acts 24:1–27).',
          },
        ],
      },
      25: {
        title: 'Governor Porcius Festus & Paul’s Appeal to Caesar',
        summary:
          'When new governor Festus (AD 59) takes office and suggests moving Paul’s trial back to Jerusalem, Paul exercises his legal right as a Roman citizen — "I appeal to Caesar!" — setting his inevitable course for Nero’s Rome.',
        granularity: 'chapter',
        churchIds: ['caesarea-maritima', 'jerusalem', 'rome'],
        discoveryIds: ['caesarea-herodian-harbor-theatre'],
        keyPlaces: [
          {
            name: 'Caesarea Maritima (Governor’s Tribunal)',
            lat: 32.495,
            lng: 34.8886,
            role: 'setting',
            note: 'Provincial courtroom where Paul formally invoked provocatio ad Caesarem (Acts 25:6–12).',
          },
        ],
      },
      26: {
        title: 'Paul’s Royal Defense Before King Agrippa II & Bernice in Caesarea',
        summary:
          'Inside the grand audience hall of Caesarea Maritima before military tribunes, civic elites, Festus, and Herodian King Agrippa II, Paul delivers his climactic apology — declaring that the resurrection "has not been done in a corner" before being cleared for Rome.',
        granularity: 'chapter',
        churchIds: ['caesarea-maritima', 'damascus', 'jerusalem', 'rome'],
        discoveryIds: ['caesarea-herodian-harbor-theatre'],
        keyPlaces: [
          {
            name: 'Caesarea Maritima (Audience Hall)',
            lat: 32.495,
            lng: 34.8886,
            role: 'setting',
            note: 'Royal reception hall at Caesarea’s harbor palace where Agrippa II heard Paul’s testimony (Acts 25:23–26:32).',
          },
        ],
      },
      27: {
        title: 'The Great Mediterranean Voyage & Shipwreck: Caesarea → Crete → Malta',
        summary:
          'One of antiquity’s most detailed maritime logs: boarding an Adramyttian ship at Caesarea, stopping at Sidon, transferring to an Alexandrian grain freighter at Myra, struggling past Cnidus to Fair Havens on southern Crete, and being driven 14 nights across the Adriatic/Central Mediterranean by the Northeaster (Euraquilo) to run aground on Malta.',
        granularity: 'verse',
        churchIds: ['caesarea-maritima', 'sidon', 'crete-gortyn', 'alexandria', 'rome'],
        discoveryIds: ['caesarea-herodian-harbor-theatre'],
        keyPlaces: [
          {
            name: 'Sidon',
            lat: 33.5631,
            lng: 35.3711,
            role: 'journey-stop',
            note: 'Phoenician harbor where Centurion Julius kindly let Paul visit local Christian friends (Acts 27:3).',
          },
          {
            name: 'Myra (Demre, Lycia)',
            lat: 36.2589,
            lng: 29.9853,
            role: 'journey-stop',
            note: 'Major imperial grain-fleet transshipment harbor where Paul boarded the Alexandrian wheat vessel (Acts 27:5–6).',
          },
          {
            name: 'Fair Havens (Southern Crete)',
            lat: 34.9297,
            lng: 24.8058,
            role: 'journey-stop',
            note: 'Exposed Cretan bay near Lasea where Paul warned against risking autumn open-sea sailing (Acts 27:8–12).',
          },
          {
            name: 'Malta (St. Paul’s Bay)',
            lat: 35.9486,
            lng: 14.3961,
            role: 'destination',
            note: 'Rocky bay with a submerged reef ("where two seas meet") matching Luke’s exact depth soundings and shipwreck narrative (Acts 27:39–44).',
          },
        ],
      },
      28: {
        title: 'Winter on Malta, Arrival at Puteoli & Two Years Preaching Unhindered in Rome',
        summary:
          'After three winter months on Malta (healing the father of Publius, the "chief man" — an exact Maltese civic title confirmed by inscriptions), Paul sails aboard the Alexandrian grain ship Twin Brothers via Syracuse and Rhegium to Italy’s premier harbor Puteoli — where a Christian brotherhood already awaits him! Roman believers walk 43 miles down the Via Appia to greet him at the Forum of Appius and Three Taverns, escorting him into Rome for two unhindered years of gospel proclamation.',
        granularity: 'verse',
        churchIds: ['puteoli', 'rome'],
        discoveryIds: ['rome-vatican-necropolis-catacombs', 'pompeii-sator-and-herculaneum-cross'],
        keyPlaces: [
          {
            name: 'Malta (Melite)',
            lat: 35.9486,
            lng: 14.3961,
            role: 'journey-stop',
            note: 'Island winter refuge where Paul survived a viper bite and healed the islanders (Acts 28:1–10).',
          },
          {
            name: 'Syracuse & Rhegium',
            lat: 37.0755,
            lng: 15.2866,
            role: 'journey-stop',
            note: 'Sicilian and Strait of Messina stepping stones on the spring sailing to Italy (Acts 28:12–13).',
          },
          {
            name: 'Puteoli (Pozzuoli)',
            lat: 40.8225,
            lng: 14.12,
            role: 'journey-stop',
            note: 'Bustling Bay of Naples grain port where Paul found an established Christian community (Acts 28:13–14).',
          },
          {
            name: 'Forum of Appius & Three Taverns (Via Appia)',
            lat: 41.5889,
            lng: 12.8317,
            role: 'journey-stop',
            note: 'Waystations along the Appian Way where Roman Christians walked out to welcome Paul (Acts 28:15).',
          },
          {
            name: 'Rome (Paul’s Rented Quarters)',
            lat: 41.9028,
            lng: 12.4964,
            role: 'destination',
            note: 'Imperial capital where Paul preached the kingdom of God "with all boldness and without hindrance" for two full years (Acts 28:16–31).',
          },
        ],
      },
    },
  },

  // =========================================================================
  // NEW TESTAMENT — PAULINE EPISTLES
  // =========================================================================
  romans: {
    bookId: 'romans',
    writtenDate: 'c. AD 57 (winter)',
    traditionalAuthor: 'Paul the Apostle (scribed by Tertius)',
    settingSummary:
      'Composed during Paul’s three-month winter stay in Corinth (Acts 20:2–3) and carried west across the sea by Deacon Phoebe of Cenchreae to the scattered Jewish-and-Gentile house churches of imperial Rome, preparing a missionary base for Spain.',
    provenance: {
      placeName: 'Corinth (House of Gaius)',
      lat: 37.9061,
      lng: 22.8803,
      churchId: 'corinth',
      note: 'Paul writes from Corinth alongside Gaius and city treasurer Erastus (Rom 16:23), commending Phoebe of Corinth’s eastern harbor Cenchreae (Rom 16:1).',
    },
    destination: {
      placeName: 'Rome (House Churches of the Capital)',
      lat: 41.9028,
      lng: 12.4964,
      churchId: 'rome',
      note: 'Addressed to multiple autonomous house assemblies across Rome (Trastevere, Aventine, Via Appia) reunited after Claudius’s AD 49 expulsion of Jews lapsed under Nero.',
    },
    primaryChurchIds: ['rome', 'corinth', 'cenchreae', 'jerusalem'],
    primaryDiscoveryIds: [
      'corinth-erastus-inscription',
      'cenchreae-harbor-basilica',
      'rome-vatican-necropolis-catacombs',
      'chester-beatty-pauline-papyri-p46',
      'dura-europos-house-church',
    ],
    primaryRegions: ['Italy (Rome)', 'Achaia (Corinth & Cenchreae)', 'Judea (Jerusalem)', 'Spain (Planned Mission)'],
    chapterContexts: {
      1: {
        title: 'From Corinth to Imperial Rome — Gospel Unashamed at the Center of Empire',
        summary:
          'Writing from Corinth to a church he did not plant, Paul frames his letter between Greek-and-barbarian Mediterranean culture and the capital of the Roman Empire, expressing his long-hindered longing to visit Rome and share mutual spiritual encouragement.',
        granularity: 'chapter',
        churchIds: ['rome', 'corinth'],
        discoveryIds: ['rome-vatican-necropolis-catacombs', 'chester-beatty-pauline-papyri-p46'],
        keyPlaces: [
          {
            name: 'Corinth',
            lat: 37.9061,
            lng: 22.8803,
            role: 'written-from',
            note: 'Paul’s winter quarters where he dictated Romans to Tertius (Rom 16:22–23).',
          },
          {
            name: 'Rome',
            lat: 41.9028,
            lng: 12.4964,
            role: 'destination',
            note: 'Capital whose believers’ faith was "proclaimed in all the world" (Rom 1:8).',
          },
        ],
      },
      15: {
        title: 'Missionary Arc from Jerusalem to Illyricum — Aiming for Rome & Spain',
        summary:
          'Paul summarizes a decade of Mediterranean church planting ("from Jerusalem and all the way around to Illyricum"), explains his imminent journey to Jerusalem bearing the relief gift of Macedonia and Achaia, and asks the Roman believers to launch him west toward Spain.',
        granularity: 'both',
        churchIds: ['jerusalem', 'corinth', 'philippi', 'thessalonica', 'rome'],
        discoveryIds: ['chester-beatty-pauline-papyri-p46', 'rome-vatican-necropolis-catacombs'],
        keyPlaces: [
          {
            name: 'Jerusalem',
            lat: 31.7767,
            lng: 35.2345,
            role: 'mentioned',
            note: 'Destination of Paul’s imminent relief collection from the Gentile churches (Rom 15:25–28).',
          },
          {
            name: 'Illyricum (Adriatic Frontier)',
            lat: 41.3275,
            lng: 19.8187,
            role: 'mentioned',
            note: 'Northwestern boundary of Paul’s eastern Mediterranean evangelism (Rom 15:19).',
          },
          {
            name: 'Rome',
            lat: 41.9028,
            lng: 12.4964,
            role: 'destination',
            note: 'Envisioned staging hub for Paul’s western mission to Spain (Rom 15:24, 28).',
          },
        ],
      },
      16: {
        title: 'Phoebe of Cenchreae, House Churches of Rome & Erastus of Corinth',
        summary:
          'One of antiquity’s richest social-geographical snapshots: Deacon Phoebe sails from Cenchreae (Corinth’s eastern harbor, later crowned by an early harbor basilica) carrying Romans to at least five distinct house-church clusters in Rome (Prisca & Aquila, Aristobulus, Narcissus, Asyncritus, Philologus), while Corinth’s city treasurer Erastus — corroborated by a Latin limestone pavement inscription beside Corinth’s theatre — sends greetings.',
        granularity: 'both',
        churchIds: ['cenchreae', 'rome', 'corinth', 'ephesus'],
        discoveryIds: [
          'corinth-erastus-inscription',
          'cenchreae-harbor-basilica',
          'rome-vatican-necropolis-catacombs',
          'dura-europos-house-church',
        ],
        keyPlaces: [
          {
            name: 'Cenchreae (Eastern Port of Corinth)',
            lat: 37.8831,
            lng: 22.9897,
            role: 'written-from',
            note: 'Home church of Phoebe, patroness and bearer of the Epistle to the Romans (Rom 16:1–2).',
          },
          {
            name: 'Corinth (Erastus Pavement Plaza)',
            lat: 37.9068,
            lng: 22.8788,
            role: 'written-from',
            note: 'Paved plaza near Corinth’s theatre inscribed "ERASTUS PRO AEDILITATE S P STRAVIT" — widely linked to Paul’s coworker Erastus (Rom 16:23).',
          },
          {
            name: 'Rome (Urban House Churches)',
            lat: 41.9028,
            lng: 12.4964,
            role: 'destination',
            note: 'Network of immigrant, freedperson, and imperial-household believers meeting in domestic spaces across Rome (Rom 16:3–16).',
          },
        ],
      },
    },
  },

  '1-corinthians': {
    bookId: '1-corinthians',
    writtenDate: 'c. AD 54–55 (spring)',
    traditionalAuthor: 'Paul the Apostle',
    settingSummary:
      'Written across the Aegean Sea from Ephesus during Paul’s three-year stay there (1 Cor 16:8), addressing factionalism, civic lawsuits, idol-temple banquets, and patron-client dining inside the booming Roman colony of Corinth.',
    provenance: {
      placeName: 'Ephesus',
      lat: 37.9411,
      lng: 27.3419,
      churchId: 'ephesus',
      note: 'Paul explicitly locates himself in Ephesus ("I will stay in Ephesus until Pentecost", 1 Cor 16:8) alongside Aquila and Prisca.',
    },
    destination: {
      placeName: 'Corinth (Roman Colony & Capital of Achaia)',
      lat: 37.9061,
      lng: 22.8803,
      churchId: 'corinth',
      note: 'Refounded by Julius Caesar in 44 BC; a hyper-competitive trade hub straddling two harbors (Lechaeum and Cenchreae) and famous for Isthmian Games and rhetoric.',
    },
    primaryChurchIds: ['corinth', 'ephesus', 'cenchreae'],
    primaryDiscoveryIds: [
      'corinth-erastus-inscription',
      'corinth-bema-judgment-seat',
      'corinth-synagogue-of-the-hebrews',
      'ephesus-great-theatre-artemis',
      'chester-beatty-pauline-papyri-p46',
      'alexamenos-graffito-palatine',
      'abercius-inscription-phrygia',
    ],
    primaryRegions: ['Achaia (Corinth)', 'Roman Asia (Ephesus)', 'Macedonia'],
    chapterContexts: {
      1: {
        title: 'Wisdom of the Cross in Status-Obsessed Roman Corinth',
        summary:
          'Corinth prized silver-tongued sophists, public benefactors, and competing patronage factions ("I follow Paul… Apollos… Cephas"). Paul writes from Ephesus to invert Corinthian civic status through the foolishness of a crucified Messiah.',
        granularity: 'chapter',
        churchIds: ['corinth', 'ephesus', 'alexandria'],
        discoveryIds: [
          'corinth-bema-judgment-seat',
          'corinth-erastus-inscription',
          'chester-beatty-pauline-papyri-p46',
          'alexamenos-graffito-palatine',
        ],
        keyPlaces: [
          {
            name: 'Corinth (Forum & Civic Center)',
            lat: 37.9061,
            lng: 22.8803,
            role: 'destination',
            note: 'Rhetorical and commercial crossroads where civic honor rivalries spilled straight into the young church (1 Cor 1:10–29).',
          },
          {
            name: 'Ephesus',
            lat: 37.9411,
            lng: 27.3419,
            role: 'written-from',
            note: 'Where Chloe’s household brought Paul troubling news of Corinthian divisions (1 Cor 1:11).',
          },
        ],
      },
      11: {
        title: 'Lord’s Supper Divisions in Corinthian Villa Dining Rooms',
        summary:
          'Excavated Roman villas around Corinth illuminate 1 Cor 11:17–34: an elite host’s dining room (triclinium) held only 9–12 guests reclining on couches with superior food and wine, while dozens of poorer artisans and slaves gathered outside in the atrium courtyard — exposing why Paul rebuked those "humiliating those who have nothing."',
        granularity: 'chapter',
        churchIds: ['corinth'],
        discoveryIds: [
          'corinth-erastus-inscription',
          'dura-europos-house-church',
          'megiddo-christian-prayer-hall',
          'abercius-inscription-phrygia',
        ],
        keyPlaces: [
          {
            name: 'Corinth (Residential Villa Quarter)',
            lat: 37.9055,
            lng: 22.879,
            role: 'destination',
            note: 'Domestic architecture of Roman Corinth explains the social-spatial split at the church’s common meal (1 Cor 11:20–22).',
          },
        ],
      },
      13: {
        title: 'The Way of Love — Against Corinthian Bronze, Mirrors & Status Rivalry',
        summary:
          'Best appreciated through its Corinthian cultural setting rather than verse-by-verse travel: Paul contrasts self-aggrandizing charisma with self-giving agape using unmistakable local images — resonant "Corinthian bronze" gongs and famous burnished Corinthian metal mirrors ("now we see in a mirror dimly", 1 Cor 13:1, 12).',
        granularity: 'chapter',
        churchIds: ['corinth', 'ephesus'],
        discoveryIds: ['corinth-bema-judgment-seat', 'chester-beatty-pauline-papyri-p46'],
        keyPlaces: [
          {
            name: 'Corinth',
            lat: 37.9061,
            lng: 22.8803,
            role: 'destination',
            note: 'Renowned across the Roman Empire for its bronze metallurgy and polished metal mirrors echoed in 1 Cor 13:1, 12.',
          },
          {
            name: 'Ephesus',
            lat: 37.9411,
            lng: 27.3419,
            role: 'written-from',
            note: 'City where Paul composed this classic hymn to Christian love during his third journey.',
          },
        ],
      },
      16: {
        title: 'Ephesus Until Pentecost, the Jerusalem Collection & Aegean Travel Links',
        summary:
          'Maps Paul’s active regional network across the Aegean: organizing weekly collections in Galatia and Corinth for the poor in Jerusalem, planning an overland route through Macedonia, remaining in Ephesus where "a wide door for effective work has opened," and relaying greetings from "the churches of Asia" and Aquila & Prisca’s Ephesian house church.',
        granularity: 'both',
        churchIds: ['ephesus', 'corinth', 'jerusalem', 'philippi', 'thessalonica'],
        discoveryIds: ['ephesus-great-theatre-artemis', 'corinth-bema-judgment-seat'],
        keyPlaces: [
          {
            name: 'Ephesus',
            lat: 37.9411,
            lng: 27.3419,
            role: 'written-from',
            note: 'Paul’s regional headquarters until Pentecost (1 Cor 16:8–9, 19).',
          },
          {
            name: 'Corinth',
            lat: 37.9061,
            lng: 22.8803,
            role: 'destination',
            note: 'Church visited by Timothy, Stephanas, Fortunatus, and Achaicus carrying letters across the Aegean (1 Cor 16:10–18).',
          },
        ],
      },
    },
  },

  '2-corinthians': {
    bookId: '2-corinthians',
    writtenDate: 'c. AD 55–56 (autumn)',
    traditionalAuthor: 'Paul the Apostle',
    settingSummary:
      'Composed in Macedonia (likely Philippi or Thessalonica) after Paul departed Ephesus in crisis, searched anxiously for Titus in Troas, and received relieving news from Corinth — preparing his third visit to Achaia.',
    provenance: {
      placeName: 'Macedonia (Philippi / Thessalonica)',
      lat: 41.0131,
      lng: 24.2867,
      churchId: 'philippi',
      note: 'Paul writes directly from Macedonia after reuniting with Titus (2 Cor 2:12–13; 7:5–6; 8:1; 9:2).',
    },
    destination: {
      placeName: 'Corinth & All Achaia',
      lat: 37.9061,
      lng: 22.8803,
      churchId: 'corinth',
      note: 'Addressed to "the church of God that is at Corinth, with all the saints who are in the whole of Achaia" (2 Cor 1:1).',
    },
    primaryChurchIds: ['corinth', 'philippi', 'thessalonica', 'ephesus', 'troas', 'damascus'],
    primaryDiscoveryIds: [
      'corinth-bema-judgment-seat',
      'philippi-octagonal-church-forum',
      'ephesus-great-theatre-artemis',
      'chester-beatty-pauline-papyri-p46',
      'damascus-straight-street-roman-arch',
    ],
    primaryRegions: ['Macedonia (Philippi & Thessalonica)', 'Achaia (Corinth)', 'Roman Asia (Ephesus & Troas)'],
    chapterContexts: {
      1: {
        title: 'Affliction in Asia & Altered Travel Plans Across the Aegean',
        summary:
          'Paul opens by recounting an overwhelming life-threatening ordeal in the province of Asia (Ephesus) and defending why he altered his travel itinerary between Ephesus, Corinth, Macedonia, and Judea — sparing Corinth another painful visit.',
        granularity: 'chapter',
        churchIds: ['ephesus', 'corinth', 'philippi'],
        discoveryIds: ['ephesus-great-theatre-artemis', 'corinth-bema-judgment-seat'],
        keyPlaces: [
          {
            name: 'Ephesus (Province of Asia)',
            lat: 37.9411,
            lng: 27.3419,
            role: 'mentioned',
            note: 'Scene of the severe crisis where Paul "despaired of life itself" (2 Cor 1:8).',
          },
          {
            name: 'Corinth (Achaia)',
            lat: 37.9061,
            lng: 22.8803,
            role: 'destination',
            note: 'Church awaiting Paul’s third visit en route to Jerusalem (2 Cor 1:15–16).',
          },
        ],
      },
      8: {
        title: 'Generosity of the Macedonian Churches for Jerusalem',
        summary:
          'Writing amid the economically strained Macedonian churches (Philippi, Thessalonica, Berea), Paul holds up their exuberant generosity toward the impoverished Jerusalem saints as a challenge to commercially prosperous Corinth.',
        granularity: 'chapter',
        churchIds: ['philippi', 'thessalonica', 'berea', 'corinth', 'jerusalem'],
        discoveryIds: ['philippi-octagonal-church-forum', 'thessalonica-politarch-inscription'],
        keyPlaces: [
          {
            name: 'Philippi & Macedonia',
            lat: 41.0131,
            lng: 24.2867,
            role: 'written-from',
            note: 'Macedonian congregations who begged for the privilege of contributing despite "extreme poverty" (2 Cor 8:1–5).',
          },
          {
            name: 'Corinth',
            lat: 37.9061,
            lng: 22.8803,
            role: 'destination',
            note: 'Wealthier Achaian trade hub urged to complete the relief gift begun a year earlier (2 Cor 8:10–11).',
          },
        ],
      },
      11: {
        title: 'Paul’s Geographic Catalog of Perils & Basket Escape from Damascus',
        summary:
          'Answering Corinthian "super-apostles," Paul recites his scars across the Roman Mediterranean — shipwrecks, flooded rivers, highway robbers, synagogue floggings — climaxing in his humbling night escape in a rope basket down the city wall of Damascus under Nabataean King Aretas IV’s governor (c. AD 37–39).',
        granularity: 'both',
        churchIds: ['corinth', 'damascus', 'philippi'],
        discoveryIds: ['chester-beatty-pauline-papyri-p46', 'damascus-straight-street-roman-arch'],
        keyPlaces: [
          {
            name: 'Damascus (City Walls)',
            lat: 33.5102,
            lng: 36.3064,
            role: 'mentioned',
            note: 'City guarded by the ethnarch of Nabataean King Aretas IV (ruled 9 BC–AD 40), anchoring early Pauline chronology (2 Cor 11:32–33).',
          },
          {
            name: 'Corinth',
            lat: 37.9061,
            lng: 22.8803,
            role: 'destination',
            note: 'Where Paul preached free of charge while supported by funds sent down from Macedonia (2 Cor 11:7–9).',
          },
        ],
      },
    },
  },

  galatians: {
    bookId: 'galatians',
    writtenDate: 'c. AD 48–49 (early South Galatian) or AD 53–55',
    traditionalAuthor: 'Paul the Apostle',
    settingSummary:
      'An urgent circular letter defending justification by faith alone to the "churches of Galatia" — widely identified with the southern Roman-Galatian cities of Pisidian Antioch, Iconium, Lystra, and Derbe planted in Acts 13–14 (or alternatively northern ethnic Galatia around Ancyra).',
    provenance: {
      placeName: 'Antioch of Syria (or Ephesus/Macedonia)',
      lat: 36.2021,
      lng: 36.1604,
      churchId: 'antioch-syria',
      note: 'On the early South Galatian view, composed in Syrian Antioch just before the AD 49 Jerusalem Council (Acts 15).',
    },
    destination: {
      placeName: 'Churches of Galatia (Pisidian Antioch, Iconium, Lystra, Derbe)',
      lat: 38.3056,
      lng: 31.1892,
      churchId: 'pisidian-antioch',
      note: 'Anatolian churches connected along the Via Sebaste in the Roman province of Galatia (also debated with North Galatia/Ancyra).',
    },
    primaryChurchIds: ['pisidian-antioch', 'iconium', 'lystra', 'derbe', 'galatia-ancyra', 'antioch-syria', 'jerusalem', 'damascus'],
    primaryDiscoveryIds: [
      'pisidian-antioch-st-paul-basilica',
      'lystra-zoldera-tell',
      'derbe-kerti-hoyuk-inscription',
      'antioch-church-st-peter',
      'chester-beatty-pauline-papyri-p46',
      'damascus-straight-street-roman-arch',
      'tarsus-roman-road-pauls-well',
    ],
    primaryRegions: ['Roman Galatia (Central Anatolia)', 'Syria & Cilicia (Antioch & Tarsus)', 'Judea (Jerusalem)', 'Arabia & Damascus'],
    chapterContexts: {
      1: {
        title: 'Paul’s Post-Conversion Itinerary: Damascus, Arabia, Jerusalem & Syria-Cilicia',
        summary:
          'To prove his gospel came directly from Christ rather than secondhand from Jerusalem, Paul lays out a precise geographical timeline: conversion near Damascus, immediate retreat into Nabataean Arabia, return to Damascus, a brief 15-day consultation in Jerusalem with Cephas and James, and years of ministry in Syria and Cilicia.',
        granularity: 'verse',
        churchIds: ['damascus', 'jerusalem', 'antioch-syria', 'tarsus', 'pisidian-antioch'],
        discoveryIds: [
          'pisidian-antioch-st-paul-basilica',
          'chester-beatty-pauline-papyri-p46',
          'damascus-straight-street-roman-arch',
          'tarsus-roman-road-pauls-well',
        ],
        keyPlaces: [
          {
            name: 'Damascus',
            lat: 33.5102,
            lng: 36.3064,
            role: 'journey-stop',
            note: 'Scene of Paul’s call and return base after Arabia (Gal 1:17).',
          },
          {
            name: 'Arabia (Nabataean Kingdom)',
            lat: 30.3285,
            lng: 35.4444,
            role: 'journey-stop',
            note: 'Nabataean region south/east of Damascus where Paul spent up to three years following his conversion (Gal 1:17–18).',
          },
          {
            name: 'Jerusalem',
            lat: 31.7767,
            lng: 35.2345,
            role: 'journey-stop',
            note: 'Fifteen-day visit seeing only Peter and James the Lord’s brother (Gal 1:18–19).',
          },
          {
            name: 'Syria & Cilicia (Tarsus & Antioch)',
            lat: 36.9165,
            lng: 34.8952,
            role: 'journey-stop',
            note: 'Paul’s silent decade of ministry before launching into Anatolia (Gal 1:21).',
          },
        ],
      },
      2: {
        title: 'The Jerusalem Agreement & the Antioch Table-Fellowship Crisis',
        summary:
          'Fourteen years later, Paul goes up to Jerusalem with Barnabas and uncircumcised Gentile Titus to secure the "right hand of fellowship" from James, Cephas, and John — before confronting Peter face-to-face in cosmopolitan Antioch of Syria when Jewish dietary pressure threatens Gentile table fellowship.',
        granularity: 'both',
        churchIds: ['jerusalem', 'antioch-syria', 'pisidian-antioch', 'iconium', 'lystra', 'derbe'],
        discoveryIds: ['antioch-church-st-peter', 'pisidian-antioch-st-paul-basilica'],
        keyPlaces: [
          {
            name: 'Jerusalem',
            lat: 31.7767,
            lng: 35.2345,
            role: 'journey-stop',
            note: 'Apostolic meeting recognizing Paul’s Gentile mission alongside Peter’s mission to the circumcised (Gal 2:1–10).',
          },
          {
            name: 'Antioch of Syria',
            lat: 36.2021,
            lng: 36.1604,
            role: 'setting',
            note: 'Multi-ethnic church where Paul publicly defended gospel equality at the shared table (Gal 2:11–14).',
          },
        ],
      },
    },
  },

  ephesians: {
    bookId: 'ephesians',
    writtenDate: 'c. AD 60–62',
    traditionalAuthor: 'Paul the Apostle',
    settingSummary:
      'A soaring circular Prison Epistle carried by Tychicus from Paul’s Roman detention to Ephesus and the daughter churches of Roman Asia — speaking directly into a metropolis famed for the Temple of Artemis, imperial cult shrines, and magical incantations.',
    provenance: {
      placeName: 'Rome (First Roman Imprisonment)',
      lat: 41.9028,
      lng: 12.4964,
      churchId: 'rome',
      note: 'Paul describes himself as "a prisoner for Christ Jesus" and "an ambassador in chains" (Eph 3:1; 4:1; 6:20).',
    },
    destination: {
      placeName: 'Ephesus & Churches of Roman Asia',
      lat: 37.9411,
      lng: 27.3419,
      churchId: 'ephesus',
      note: 'Because earliest manuscripts (P46, Sinaiticus) omit "in Ephesus" in 1:1, many scholars view it as an encyclical anchored in Ephesus and circulated through Asia Minor.',
    },
    primaryChurchIds: ['ephesus', 'rome', 'smyrna', 'pergamum', 'laodicea'],
    primaryDiscoveryIds: [
      'ephesus-great-theatre-artemis',
      'ephesus-basilica-st-john',
      'jerusalem-temple-warning-inscription',
      'chester-beatty-pauline-papyri-p46',
      'codex-sinaiticus-st-catherine',
    ],
    primaryRegions: ['Roman Province of Asia (Ephesus)', 'Italy (Rome — Provenance)'],
    chapterContexts: {
      1: {
        title: 'Christ Exalted Over Cosmic Powers — Echoes in Artemis’s Ephesus',
        summary:
          'Understood best at the book/city level: Ephesus was the Mediterranean capital of magical charms (Ephesia Grammata) and the colossal Temple of Artemis ("Queen of Heaven"). Paul opens by exalting Christ "far above all rule and authority and power and dominion" — liberating Ephesian converts from fear of spiritual and astrological forces.',
        granularity: 'chapter',
        churchIds: ['ephesus', 'rome'],
        discoveryIds: ['ephesus-great-theatre-artemis', 'chester-beatty-pauline-papyri-p46', 'codex-sinaiticus-st-catherine'],
        keyPlaces: [
          {
            name: 'Ephesus (Temple of Artemis & Civic Precinct)',
            lat: 37.9497,
            lng: 27.3639,
            role: 'destination',
            note: 'Religious hub of Roman Asia whose preoccupation with cosmic powers frames Paul’s soaring opening blessing (Eph 1:19–22).',
          },
          {
            name: 'Rome',
            lat: 41.9028,
            lng: 12.4964,
            role: 'written-from',
            note: 'Paul’s place of imprisonment during composition.',
          },
        ],
      },
      2: {
        title: 'Breaking Down the Dividing Wall & Building a Living Temple',
        summary:
          'Paul’s declaration that Christ "has broken down in his flesh the dividing wall of hostility" (Eph 2:14) carries extraordinary archaeological resonance: Paul was currently in Roman chains precisely because he was accused of bringing Trophimus the Ephesian past the Jerusalem Temple’s limestone warning wall barring Gentiles on pain of death — and now tells Ephesians that Jew and Gentile together are God’s new holy Temple, far surpassing Artemis’s shrine!',
        granularity: 'chapter',
        churchIds: ['ephesus', 'jerusalem'],
        discoveryIds: ['jerusalem-temple-warning-inscription', 'ephesus-great-theatre-artemis'],
        keyPlaces: [
          {
            name: 'Ephesus',
            lat: 37.9411,
            lng: 27.3419,
            role: 'destination',
            note: 'Hometown of Trophimus (Acts 21:29) and city famed for the marble Temple of Artemis — now reimagined as a living spiritual temple (Eph 2:19–22).',
          },
          {
            name: 'Jerusalem (Temple Soreg Balustrade)',
            lat: 31.7781,
            lng: 35.2354,
            role: 'mentioned',
            note: 'Physical limestone barrier inscribed with death warnings to Gentiles, vividly echoing Eph 2:14.',
          },
        ],
      },
      6: {
        title: 'Armor of the Roman Guard & Tychicus’s Courier Mission to Asia',
        summary:
          'Chained day and night to an imperial soldier in Rome ("an ambassador in chains", Eph 6:20), Paul repurposes Roman military equipment — belt, breastplate, hobnailed sandals, tall scutum shield, helmet, and gladius sword — as spiritual armor before dispatching Tychicus (a native of Asia, Acts 20:4) across the sea with the letter.',
        granularity: 'chapter',
        churchIds: ['rome', 'ephesus'],
        discoveryIds: ['rome-vatican-necropolis-catacombs', 'ephesus-great-theatre-artemis'],
        keyPlaces: [
          {
            name: 'Rome (Praetorian Custody)',
            lat: 41.9028,
            lng: 12.4964,
            role: 'written-from',
            note: 'Roman soldier imagery reflects Paul’s daily proximity to imperial guards (Eph 6:11–20).',
          },
          {
            name: 'Ephesus',
            lat: 37.9411,
            lng: 27.3419,
            role: 'destination',
            note: 'Primary destination of courier Tychicus (Eph 6:21–22).',
          },
        ],
      },
    },
  },

  philippians: {
    bookId: 'philippians',
    writtenDate: 'c. AD 61–62',
    traditionalAuthor: 'Paul the Apostle',
    settingSummary:
      'Paul’s warmest letter of joy and partnership, written from Roman custody (mentions the Praetorian Guard and Caesar’s household) to his beloved first European congregation in the proud Roman military colony of Philippi on the Via Egnatia.',
    provenance: {
      placeName: 'Rome (Imperial Guard Custody)',
      lat: 41.9028,
      lng: 12.4964,
      churchId: 'rome',
      note: 'References "the whole imperial guard [praetorium]" (Phil 1:13) and "those of Caesar’s household" (Phil 4:22); Ephesus and Caesarea are minority scholarly alternatives.',
    },
    destination: {
      placeName: 'Philippi (Colonia Augusta Julia Philippensis)',
      lat: 41.0131,
      lng: 24.2867,
      churchId: 'philippi',
      note: 'Elite Roman veteran colony enjoying Ius Italicum (Roman citizenship & tax privileges), making Paul’s call to "heavenly citizenship" (Phil 3:20) razor-sharp.',
    },
    primaryChurchIds: ['philippi', 'rome', 'thessalonica'],
    primaryDiscoveryIds: [
      'philippi-octagonal-church-forum',
      'rome-vatican-necropolis-catacombs',
      'chester-beatty-pauline-papyri-p46',
    ],
    primaryRegions: ['Macedonia (Philippi)', 'Italy (Rome — Provenance)'],
    chapterContexts: {
      1: {
        title: 'Chains in the Imperial Guard & Gospel Citizenship in Roman Philippi',
        summary:
          'Paul reassures Philippi that his chains have penetrated the Praetorian Guard in Rome, and exhorts the Philippians — fiercely proud of their Roman colonia status — to "live as citizens [politeuesthe] worthy of the gospel of Christ" (Phil 1:27) amid the same civic opposition Paul suffered in their forum (Acts 16).',
        granularity: 'chapter',
        churchIds: ['rome', 'philippi'],
        discoveryIds: ['philippi-octagonal-church-forum', 'rome-vatican-necropolis-catacombs'],
        keyPlaces: [
          {
            name: 'Rome (Praetorian Custody)',
            lat: 41.9028,
            lng: 12.4964,
            role: 'written-from',
            note: 'Where soldiers rotating guard duty heard the gospel through Paul’s imprisonment (Phil 1:12–14).',
          },
          {
            name: 'Philippi (Roman Colony Forum)',
            lat: 41.0131,
            lng: 24.2867,
            role: 'destination',
            note: 'Macedonian colony decorated with Latin civic inscriptions honoring emperors and Roman citizenship.',
          },
        ],
      },
      2: {
        title: 'The Christ Hymn (Carmen Christi) in a Status-Conscious Roman Colony',
        summary:
          'Read best through Philippi’s civic culture: Roman colonies obsessed over public honor ladders (cursus honorum) and emperor worship ("Lord and Savior"). Philippians 2:6–11 flips the empire upside down — the true Lord descended to a Roman slave’s death on a cross and was exalted above every name — while Paul prepares to send Timothy and returning courier Epaphroditus back along the Via Egnatia.',
        granularity: 'chapter',
        churchIds: ['philippi', 'rome'],
        discoveryIds: ['philippi-octagonal-church-forum', 'chester-beatty-pauline-papyri-p46'],
        keyPlaces: [
          {
            name: 'Philippi',
            lat: 41.0131,
            lng: 24.2867,
            role: 'destination',
            note: 'Veteran colony settled by Octavian (Augustus) after the 42 BC Battle of Philippi, steeped in imperial loyalty.',
          },
        ],
      },
      4: {
        title: 'Financial Partnership from Thessalonica to Rome & Caesar’s Household',
        summary:
          'Paul reconciles women coworkers Euodia and Syntyche (echoing Philippi’s founding leadership under Lydia), thanks the Philippians as the sole church that sent financial gifts repeatedly to Thessalonica and now to Rome via Epaphroditus, and closes with greetings from believers inside "Caesar’s household" — imperial civil servants and freedpeople in Rome.',
        granularity: 'chapter',
        churchIds: ['philippi', 'thessalonica', 'rome'],
        discoveryIds: ['philippi-octagonal-church-forum', 'rome-vatican-necropolis-catacombs'],
        keyPlaces: [
          {
            name: 'Philippi',
            lat: 41.0131,
            lng: 24.2867,
            role: 'destination',
            note: 'Generous sending partner from the very beginning of Paul’s European mission (Phil 4:15–16).',
          },
          {
            name: 'Rome (Imperial Household)',
            lat: 41.8892,
            lng: 12.4875,
            role: 'written-from',
            note: 'Palatine imperial bureaucracy where enslaved and freed administrative staff had already embraced Christ (Phil 4:22).',
          },
        ],
      },
    },
  },

  colossians: {
    bookId: 'colossians',
    writtenDate: 'c. AD 60–62',
    traditionalAuthor: 'Paul the Apostle (with Timothy)',
    settingSummary:
      'Sent from Roman custody alongside Philemon to Colossae — a small Phrygian wool-dyeing town in the earthquake-prone Lycus Valley of inland Asia Minor, evangelized by Paul’s convert Epaphras during Paul’s Ephesian ministry and clustered tightly with sister churches at Laodicea and Hierapolis.',
    provenance: {
      placeName: 'Rome (First Roman Imprisonment)',
      lat: 41.9028,
      lng: 12.4964,
      churchId: 'rome',
      note: 'Carried overland and by sea from Rome to the Lycus Valley by Tychicus and Onesimus (Col 4:7–9).',
    },
    destination: {
      placeName: 'Colossae (Lycus Valley, Phrygia / Roman Asia)',
      lat: 37.7858,
      lng: 29.2625,
      churchId: 'colossae',
      note: 'Tell of ancient Colossae remains largely unexcavated beneath Mount Honaz, just 16 km upstream from Laodicea.',
    },
    primaryChurchIds: ['colossae', 'laodicea', 'hierapolis', 'ephesus', 'rome'],
    primaryDiscoveryIds: [
      'colossae-unexcavated-tell',
      'laodicea-basilica-aqueducts',
      'hierapolis-philip-martyrium',
      'chester-beatty-pauline-papyri-p46',
    ],
    primaryRegions: ['Lycus Valley (Colossae, Laodicea & Hierapolis)', 'Roman Asia', 'Italy (Rome — Provenance)'],
    chapterContexts: {
      1: {
        title: 'Supremacy of Christ in the Phrygian Lycus Valley',
        summary:
          'Though Paul had never walked Colossae’s streets personally, Epaphras planted the church during Paul’s Ephesian campaign (Acts 19:10). Addressing a syncretistic Phrygian setting blending Jewish calendar observance, ascetic visions, and local spirit/angel veneration, Paul celebrates Christ as the supreme Creator and Head of the Church.',
        granularity: 'chapter',
        churchIds: ['colossae', 'laodicea', 'hierapolis'],
        discoveryIds: ['colossae-unexcavated-tell', 'chester-beatty-pauline-papyri-p46'],
        keyPlaces: [
          {
            name: 'Colossae (Unexcavated Tell, Honaz)',
            lat: 37.7858,
            lng: 29.2625,
            role: 'destination',
            note: 'Once-prominent Phrygian textile town eclipsed economically by nearby Laodicea and struck by a major earthquake c. AD 60–61 (Col 1:2, 7).',
          },
        ],
      },
      4: {
        title: 'The Lycus Valley Tri-City Network: Colossae, Laodicea & Hierapolis',
        summary:
          'Reveals how interconnected first-century regional churches operated: Epaphras labors in prayer for all three visible sister cities in the Lycus Valley — Colossae (cold mountain springs), Laodicea (banking capital 16 km west), and Hierapolis (hot mineral terraces 10 km across the valley) — while Paul instructs Colossae and Nympha’s house church in Laodicea to swap and publicly read each other’s letters!',
        granularity: 'both',
        churchIds: ['colossae', 'laodicea', 'hierapolis', 'rome'],
        discoveryIds: ['colossae-unexcavated-tell', 'laodicea-basilica-aqueducts', 'hierapolis-philip-martyrium'],
        keyPlaces: [
          {
            name: 'Colossae',
            lat: 37.7858,
            lng: 29.2625,
            role: 'destination',
            note: 'Hometown of Epaphras, Philemon, Archippus, and Onesimus (Col 4:9, 12, 17).',
          },
          {
            name: 'Laodicea on the Lycus',
            lat: 37.8358,
            lng: 29.1086,
            role: 'mentioned',
            note: 'Home of Nympha’s house church and recipient of a companion letter to be exchanged with Colossae (Col 4:13, 15–16).',
          },
          {
            name: 'Hierapolis (Pamukkale)',
            lat: 37.925,
            lng: 29.1264,
            role: 'mentioned',
            note: 'Thermal spa city across the valley floor later associated with the Apostle Philip’s tomb and Martyrium (Col 4:13).',
          },
        ],
      },
    },
  },

  '1-thessalonians': {
    bookId: '1-thessalonians',
    writtenDate: 'c. AD 50–51 (among the earliest NT books)',
    traditionalAuthor: 'Paul, Silvanus (Silas), and Timothy',
    settingSummary:
      'Written from Corinth shortly after Timothy returned from Macedonia with joyful news that the young, persecuted church in Thessalonica — capital of Macedonia on the Via Egnatia — was standing firm.',
    provenance: {
      placeName: 'Corinth',
      lat: 37.9061,
      lng: 22.8803,
      churchId: 'corinth',
      note: 'Composed shortly after Silas and Timothy rejoined Paul in Corinth (Acts 18:5; 1 Thess 3:1–6).',
    },
    destination: {
      placeName: 'Thessalonica (Capital of Roman Macedonia)',
      lat: 40.6401,
      lng: 22.9444,
      churchId: 'thessalonica',
      note: 'Bustling free city and Thermaic Gulf harbor directly astride the Via Egnatia highway.',
    },
    primaryChurchIds: ['thessalonica', 'corinth', 'philippi', 'athens'],
    primaryDiscoveryIds: [
      'thessalonica-politarch-inscription',
      'philippi-octagonal-church-forum',
      'athens-areopagus-mars-hill',
      'chester-beatty-pauline-papyri-p46',
    ],
    primaryRegions: ['Macedonia (Thessalonica & Philippi)', 'Achaia (Athens & Corinth)'],
    chapterContexts: {
      1: {
        title: 'Faith Ringing Out Along the Via Egnatia Across Macedonia & Achaia',
        summary:
          'Because Thessalonica sat at the nexus of the Via Egnatia land highway and Aegean shipping lanes, the conversion of local Gentile believers ("turned to God from idols") broadcast rapidly down the coast into Achaia and back to Paul in Corinth.',
        granularity: 'chapter',
        churchIds: ['thessalonica', 'corinth'],
        discoveryIds: ['thessalonica-politarch-inscription', 'chester-beatty-pauline-papyri-p46'],
        keyPlaces: [
          {
            name: 'Thessalonica (Via Egnatia Hub)',
            lat: 40.6401,
            lng: 22.9444,
            role: 'destination',
            note: 'Strategic crossroads whose vibrant converts became a regional example across Macedonia and Achaia (1 Thess 1:7–9).',
          },
          {
            name: 'Corinth',
            lat: 37.9061,
            lng: 22.8803,
            role: 'written-from',
            note: 'Where Paul wrote back within months of planting the Thessalonian church.',
          },
        ],
      },
      2: {
        title: 'From Philippi’s Bruises to a Workshop in Thessalonica',
        summary:
          'Recalls the exact Acts 16–17 itinerary: arriving in Thessalonica still sore from illegal flogging and imprisonment in Philippi, working night and day at his leatherworking trade so as not to burden Thessalonian artisans, and enduring sudden expulsion that left him yearning to return.',
        granularity: 'both',
        churchIds: ['philippi', 'thessalonica', 'jerusalem'],
        discoveryIds: ['philippi-octagonal-church-forum', 'thessalonica-politarch-inscription'],
        keyPlaces: [
          {
            name: 'Philippi',
            lat: 41.0131,
            lng: 24.2867,
            role: 'mentioned',
            note: 'Where Paul and Silas "suffered and were shamefully treated" immediately prior (1 Thess 2:2; Acts 16:22–24).',
          },
          {
            name: 'Thessalonica',
            lat: 40.6401,
            lng: 22.9444,
            role: 'destination',
            note: 'City where Paul labored with his hands while proclaiming the gospel amid opposition (1 Thess 2:9, 14–17).',
          },
        ],
      },
    },
  },

  '2-thessalonians': {
    bookId: '2-thessalonians',
    writtenDate: 'c. AD 51',
    traditionalAuthor: 'Paul, Silvanus (Silas), and Timothy',
    settingSummary:
      'Follow-up epistle sent from Corinth months after 1 Thessalonians to steady believers in Thessalonica who faced mounting civic hostility and false rumors that the Day of the Lord had already arrived.',
    provenance: {
      placeName: 'Corinth',
      lat: 37.9061,
      lng: 22.8803,
      churchId: 'corinth',
      note: 'Written while Paul, Silas, and Timothy were still ministering together in Corinth (Acts 18:5).',
    },
    destination: {
      placeName: 'Thessalonica',
      lat: 40.6401,
      lng: 22.9444,
      churchId: 'thessalonica',
      note: 'Macedonian capital where local imperial-cult loyalty intensified suspicion against Christians.',
    },
    primaryChurchIds: ['thessalonica', 'corinth'],
    primaryDiscoveryIds: ['thessalonica-politarch-inscription', 'chester-beatty-pauline-papyri-p46'],
    primaryRegions: ['Macedonia (Thessalonica)', 'Achaia (Corinth)'],
    chapterContexts: {
      1: {
        title: 'Steadfast Endurance Amid Civic Persecution in Thessalonica',
        summary:
          'Encourages the Thessalonians whose faith and mutual love are growing despite intensifying local afflictions from neighbors and civic officials.',
        granularity: 'chapter',
        churchIds: ['thessalonica', 'corinth'],
        discoveryIds: ['thessalonica-politarch-inscription'],
        keyPlaces: [
          {
            name: 'Thessalonica',
            lat: 40.6401,
            lng: 22.9444,
            role: 'destination',
            note: 'Church enduring ongoing harassment following the Acts 17 politarch uproar (2 Thess 1:4).',
          },
        ],
      },
      2: {
        title: 'Clarifying the Day of the Lord & Imperial-Temple Overtones',
        summary:
          'Steadies agitated believers against forged letters claiming the Day of the Lord had come, evoking memories of Emperor Caligula’s recent (AD 40) attempt to erect his statue inside the Jerusalem Temple.',
        granularity: 'chapter',
        churchIds: ['thessalonica'],
        discoveryIds: ['thessalonica-politarch-inscription', 'jerusalem-temple-warning-inscription'],
        keyPlaces: [
          {
            name: 'Thessalonica',
            lat: 40.6401,
            lng: 22.9444,
            role: 'destination',
            note: 'City where imperial cult devotion made Paul’s contrast with the true returning Lord vivid (2 Thess 2:1–8).',
          },
        ],
      },
    },
  },

  '1-timothy': {
    bookId: '1-timothy',
    writtenDate: 'c. AD 62–65',
    traditionalAuthor: 'Paul the Apostle',
    settingSummary:
      'Written from Macedonia to Paul’s young delegate Timothy left in charge of the flagship churches of Ephesus, ordering congregational worship, elder and deacon qualifications, and care for widows amid false teaching.',
    provenance: {
      placeName: 'Macedonia (likely Philippi)',
      lat: 41.0131,
      lng: 24.2867,
      churchId: 'philippi',
      note: 'Paul explicitly notes he wrote "when I was going to Macedonia" after urging Timothy to remain in Ephesus (1 Tim 1:3).',
    },
    destination: {
      placeName: 'Ephesus',
      lat: 37.9411,
      lng: 27.3419,
      churchId: 'ephesus',
      note: 'Metropolis of Roman Asia where multiple house congregations faced speculative myths and syncretism.',
    },
    primaryChurchIds: ['ephesus', 'philippi'],
    primaryDiscoveryIds: ['ephesus-great-theatre-artemis', 'ephesus-basilica-st-john', 'codex-sinaiticus-st-catherine'],
    primaryRegions: ['Roman Asia (Ephesus)', 'Macedonia'],
    chapterContexts: {
      1: {
        title: 'Charging Timothy to Guard the Gospel in Ephesus',
        summary:
          'Sets the exact geographical situation of the Pastoral Epistles: Paul has continued west into Macedonia while leaving Timothy behind in Ephesus to confront teachers infatuated with speculative genealogies and distorted Law-teaching.',
        granularity: 'chapter',
        churchIds: ['ephesus', 'philippi'],
        discoveryIds: ['ephesus-great-theatre-artemis'],
        keyPlaces: [
          {
            name: 'Ephesus',
            lat: 37.9411,
            lng: 27.3419,
            role: 'destination',
            note: 'Where Timothy remained to stabilize church leadership and sound doctrine (1 Tim 1:3).',
          },
          {
            name: 'Macedonia',
            lat: 41.0131,
            lng: 24.2867,
            role: 'written-from',
            note: 'Province toward which Paul traveled while dispatching these written instructions.',
          },
        ],
      },
    },
  },

  '2-timothy': {
    bookId: '2-timothy',
    writtenDate: 'c. AD 64–67',
    traditionalAuthor: 'Paul the Apostle',
    settingSummary:
      'Paul’s moving final testament written from harsh imprisonment in Nero’s Rome ("chained like a criminal", awaiting execution) to Timothy in Ephesus, urging him to come before winter via Troas.',
    provenance: {
      placeName: 'Rome (Second Roman Imprisonment / Mamertine Tradition)',
      lat: 41.9028,
      lng: 12.4964,
      churchId: 'rome',
      note: 'No longer in rented quarters (Acts 28); Onesiphorus had to search Rome diligently to locate Paul’s prison cell (2 Tim 1:16–17).',
    },
    destination: {
      placeName: 'Ephesus',
      lat: 37.9411,
      lng: 27.3419,
      churchId: 'ephesus',
      note: 'Timothy’s post in Roman Asia (greeting Prisca, Aquila, and Onesiphorus’s Ephesian household, 2 Tim 4:19).',
    },
    primaryChurchIds: ['rome', 'ephesus', 'troas', 'corinth', 'miletus', 'thessalonica', 'pisidian-antioch', 'iconium', 'lystra'],
    primaryDiscoveryIds: [
      'rome-vatican-necropolis-catacombs',
      'ephesus-great-theatre-artemis',
      'corinth-erastus-inscription',
      'lystra-zoldera-tell',
      'alexandria-troas-harbor-and-assos',
      'miletus-theatre-god-fearers-inscription',
    ],
    primaryRegions: ['Italy (Rome)', 'Roman Asia (Ephesus, Troas & Miletus)', 'Macedonia & Achaia', 'Galatia & Dalmatia'],
    chapterContexts: {
      4: {
        title: 'Paul’s Final Farewell — A Pan-Mediterranean Web of Coworkers',
        summary:
          'Brings Paul’s entire geographical world together in one poignant final chapter: alone in Rome with only Luke, Paul notes Demas departed for Thessalonica, Crescens for Galatia, Titus for Dalmatia, and Tychicus to Ephesus; he asks Timothy to fetch his winter cloak and parchment scrolls left at Carpus’s house in Troas, mentions Erastus remaining in Corinth and Trophimus left ill at Miletus, and greets Prisca and Aquila back in Ephesus.',
        granularity: 'verse',
        churchIds: ['rome', 'ephesus', 'troas', 'thessalonica', 'corinth', 'miletus', 'galatia-ancyra'],
        discoveryIds: [
          'rome-vatican-necropolis-catacombs',
          'corinth-erastus-inscription',
          'ephesus-great-theatre-artemis',
          'alexandria-troas-harbor-and-assos',
          'miletus-theatre-god-fearers-inscription',
        ],
        keyPlaces: [
          {
            name: 'Rome (Paul’s Final Imprisonment)',
            lat: 41.9028,
            lng: 12.4964,
            role: 'written-from',
            note: 'Where Paul faced his first imperial defense and expected imminent martyrdom along the Via Ostiensis (2 Tim 4:6–8, 16).',
          },
          {
            name: 'Alexandria Troas',
            lat: 39.7511,
            lng: 26.1536,
            role: 'mentioned',
            note: 'Where Paul hastily left his heavy cloak, papyrus books, and parchment notebooks with Carpus (2 Tim 4:13).',
          },
          {
            name: 'Corinth',
            lat: 37.9061,
            lng: 22.8803,
            role: 'mentioned',
            note: 'Hometown where Erastus remained (2 Tim 4:20).',
          },
          {
            name: 'Miletus',
            lat: 37.5308,
            lng: 27.2783,
            role: 'mentioned',
            note: 'Ionian harbor where Paul had to leave sick Trophimus behind (2 Tim 4:20).',
          },
          {
            name: 'Ephesus',
            lat: 37.9411,
            lng: 27.3419,
            role: 'destination',
            note: 'Post of Timothy, Prisca, Aquila, and Onesiphorus’s household (2 Tim 4:12, 19).',
          },
        ],
      },
    },
  },

  titus: {
    bookId: 'titus',
    writtenDate: 'c. AD 63–65',
    traditionalAuthor: 'Paul the Apostle',
    settingSummary:
      'Sent from Macedonia or Greece en route to Nicopolis in Epirus, guiding Titus as he organizes newly planted churches across the mountainous island cities of Crete (centered on Roman capital Gortyn).',
    provenance: {
      placeName: 'Macedonia / Western Greece (en route to Nicopolis)',
      lat: 39.0094,
      lng: 20.7336,
      churchId: 'nicopolis',
      note: 'Paul writes while planning to winter at Nicopolis on the Adriatic coast of Epirus (Titus 3:12).',
    },
    destination: {
      placeName: 'Crete (Roman Capital Gortyn & Island Towns)',
      lat: 35.0631,
      lng: 24.9469,
      churchId: 'crete-gortyn',
      note: 'Large Mediterranean island where Christian tradition honors Titus as the first bishop of Gortyn.',
    },
    primaryChurchIds: ['crete-gortyn', 'nicopolis', 'alexandria'],
    primaryDiscoveryIds: [
      'codex-sinaiticus-st-catherine',
      'gortyn-basilica-st-titus',
      'nicopolis-early-christian-basilicas',
    ],
    primaryRegions: ['Crete (Gortyn & Knossos)', 'Epirus (Nicopolis)'],
    chapterContexts: {
      1: {
        title: 'Appointing Elders in Every Town of Crete',
        summary:
          'Paul reminds Titus why he left him on Crete: to establish qualified local elders across the island’s many independent cities (historically called "hundred-citied Crete", with Gortyn as Roman provincial capital) and rebut local falsehood — even quoting Crete’s own famous poet Epimenides of Knossos (Titus 1:12).',
        granularity: 'chapter',
        churchIds: ['crete-gortyn'],
        discoveryIds: ['gortyn-basilica-st-titus'],
        keyPlaces: [
          {
            name: 'Gortyn (Roman Capital of Crete)',
            lat: 35.0631,
            lng: 24.9469,
            role: 'destination',
            note: 'Administrative hub of Crete and Cyrenaica, housing the ruins of the great early Basilica of St. Titus.',
          },
        ],
      },
      3: {
        title: 'Winter Rendezvous at Nicopolis on the Adriatic Coast',
        summary:
          'Paul summons Titus to leave Crete once Artemas or Tychicus arrives and meet him for winter at Nicopolis — the strategic port city founded by Augustus on the Actium peninsula in northwestern Greece — while provisioning Zenas the lawyer and Apollos of Alexandria for their sea voyage.',
        granularity: 'both',
        churchIds: ['nicopolis', 'crete-gortyn', 'alexandria'],
        discoveryIds: ['nicopolis-early-christian-basilicas', 'gortyn-basilica-st-titus'],
        keyPlaces: [
          {
            name: 'Nicopolis (Epirus, Western Greece)',
            lat: 39.0094,
            lng: 20.7336,
            role: 'mentioned',
            note: 'Augustus’s "Victory City" overlooking the Ionian Sea — an ideal winter base connecting Greece, Illyricum, and Italy (Titus 3:12).',
          },
          {
            name: 'Crete (Gortyn)',
            lat: 35.0631,
            lng: 24.9469,
            role: 'destination',
            note: 'Island posting from which Titus would depart once relieved (Titus 3:12–13).',
          },
        ],
      },
    },
  },

  philemon: {
    bookId: 'philemon',
    writtenDate: 'c. AD 60–62',
    traditionalAuthor: 'Paul the Apostle',
    settingSummary:
      'Paul’s shortest, most personal letter — dispatched from Roman imprisonment together with Colossians to the house church meeting in Philemon’s home in Colossae, pleading for Philemon to welcome his runaway slave Onesimus back "no longer as a bondservant, but… as a beloved brother."',
    provenance: {
      placeName: 'Rome (First Roman Imprisonment)',
      lat: 41.9028,
      lng: 12.4964,
      churchId: 'rome',
      note: 'Written alongside Colossians (sharing identical coworkers Epaphras, Mark, Aristarchus, Demas, Luke, and Onesimus); Ephesus is also proposed by some scholars.',
    },
    destination: {
      placeName: 'Colossae (House Church of Philemon)',
      lat: 37.7858,
      lng: 29.2625,
      churchId: 'colossae',
      note: 'Addressed not merely privately to Philemon, Apphia, and Archippus, but openly to "the church in your house" (Phlm 2).',
    },
    primaryChurchIds: ['colossae', 'rome', 'laodicea'],
    primaryDiscoveryIds: ['colossae-unexcavated-tell', 'dura-europos-house-church', 'chester-beatty-pauline-papyri-p46'],
    primaryRegions: ['Lycus Valley (Colossae)', 'Italy (Rome — Provenance)'],
    chapterContexts: {
      1: {
        title: 'From Rome Back to Philemon’s House Church in Colossae',
        summary:
          'Traces a remarkable 1,500 km human journey: fleeing Philemon’s estate in Colossae, Onesimus sought anonymity in the teeming streets of Rome (or Ephesus), encountered imprisoned Paul, became a believer, and now walks back through Philemon’s courtyard door holding Paul’s handwritten IOU — asking the entire house church to witness Christian reconciliation.',
        granularity: 'chapter',
        churchIds: ['colossae', 'rome'],
        discoveryIds: ['colossae-unexcavated-tell', 'dura-europos-house-church'],
        keyPlaces: [
          {
            name: 'Rome',
            lat: 41.9028,
            lng: 12.4964,
            role: 'written-from',
            note: 'Where aged prisoner Paul became Onesimus’s spiritual father (Phlm 9–10).',
          },
          {
            name: 'Colossae (Philemon’s House Church)',
            lat: 37.7858,
            lng: 29.2625,
            role: 'destination',
            note: 'Domestic assembly where Paul even requests a guest room prepared for his hoped-for visit (Phlm 2, 22).',
          },
        ],
      },
    },
  },

  // =========================================================================
  // NEW TESTAMENT — GENERAL EPISTLES
  // =========================================================================
  hebrews: {
    bookId: 'hebrews',
    writtenDate: 'c. AD 64–69 (prior to AD 70 Temple destruction)',
    traditionalAuthor: 'Unknown apostolic teacher (Paul, Barnabas, Apollos, or Priscilla proposed)',
    settingSummary:
      'A homiletical masterpiece contrasting the temporary earthly sanctuary and Levitical priesthood of Jerusalem with Christ’s eternal heavenly priesthood, likely addressed to wavering Jewish-Christian house churches in Rome ("Those who come from Italy send you greetings", Heb 13:24).',
    provenance: {
      placeName: 'Eastern Mediterranean (with Italian Believers)',
      lat: 37.9411,
      lng: 27.3419,
      note: 'Written with companions from Italy (Heb 13:24) after Timothy’s release from imprisonment (Heb 13:23).',
    },
    destination: {
      placeName: 'Rome (Jewish-Christian House Churches, most widely proposed)',
      lat: 41.9028,
      lng: 12.4964,
      churchId: 'rome',
      note: 'Earliest external quotation of Hebrews comes from Clement of Rome (c. AD 96), and Heb 10:32–34 fits earlier Roman confiscation under Claudius (AD 49).',
    },
    primaryChurchIds: ['rome', 'jerusalem'],
    primaryDiscoveryIds: [
      'chester-beatty-pauline-papyri-p46',
      'rome-vatican-necropolis-catacombs',
      'jerusalem-temple-warning-inscription',
      'qumran-dead-sea-scrolls',
    ],
    primaryRegions: ['Italy (Rome)', 'Judea (Jerusalem Temple Imagery)', 'Sinai & Wilderness'],
    chapterContexts: {
      1: {
        title: 'The Son Superior to Angels — Early Manuscript Witness (P46)',
        summary:
          'Best studied at the book/theological level: opens with exalted Christology echoing Second Temple wisdom and Dead Sea Scroll angelology. Remarkably, the c. AD 200 Chester Beatty Papyrus P46 places Hebrews immediately after Romans in the earliest surviving Pauline codex.',
        granularity: 'chapter',
        churchIds: ['rome'],
        discoveryIds: ['chester-beatty-pauline-papyri-p46', 'qumran-dead-sea-scrolls'],
        keyPlaces: [
          {
            name: 'Rome (Likely Destination)',
            lat: 41.9028,
            lng: 12.4964,
            role: 'destination',
            note: 'Community tempted to retreat under pressure from Roman civic and religious scrutiny.',
          },
        ],
      },
      11: {
        title: 'Hall of Faith — Sacred Pilgrimage from Ur and Egypt to the City of God',
        summary:
          'Sweeps across Old Testament sacred geography — Abraham leaving Mesopotamia as a nomad in tents, Moses forsaking Egypt’s treasures and crossing the Red Sea, and the walls of Jericho falling — reframing all earthly homelands as waystations toward "the city that has foundations, whose designer and builder is God."',
        granularity: 'chapter',
        churchIds: ['rome', 'jerusalem'],
        discoveryIds: ['ur-great-ziggurat', 'jericho-tell-es-sultan', 'chester-beatty-pauline-papyri-p46'],
        keyPlaces: [
          {
            name: 'Jericho (Tell es-Sultan)',
            lat: 31.8711,
            lng: 35.4444,
            role: 'mentioned',
            note: 'Recalled as a landmark victory of faith after seven days of encirclement (Heb 11:30).',
          },
          {
            name: 'Jerusalem (Heavenly Zion Foreshadowed)',
            lat: 31.7781,
            lng: 35.2354,
            role: 'mentioned',
            note: 'Contrasted with the enduring heavenly city sought by the patriarchs (Heb 11:10, 16).',
          },
        ],
      },
      13: {
        title: '"Outside the Gate" of Jerusalem & Greetings from Italy',
        summary:
          'Anchors the sermon in two concrete locations: Christ suffered "outside the gate" of Jerusalem (matching the extra-mural Golgotha quarry site), and the closing lines convey Timothy’s release and greetings from "those who come from Italy" — our prime geographical clue linking Hebrews to the Roman church.',
        granularity: 'chapter',
        churchIds: ['rome', 'jerusalem'],
        discoveryIds: ['jerusalem-holy-sepulchre-quarry', 'rome-vatican-necropolis-catacombs'],
        keyPlaces: [
          {
            name: 'Jerusalem (Outside the City Gate / Golgotha)',
            lat: 31.7785,
            lng: 35.2296,
            role: 'mentioned',
            note: 'Topographical witness to Jesus’s crucifixion outside the city wall (Heb 13:12).',
          },
          {
            name: 'Rome & Italy',
            lat: 41.9028,
            lng: 12.4964,
            role: 'destination',
            note: 'Region explicitly greeted in Heb 13:24.',
          },
        ],
      },
    },
  },

  james: {
    bookId: 'james',
    writtenDate: 'c. AD 45–50 (or AD 58–62 prior to James’s AD 62 martyrdom)',
    traditionalAuthor: 'James the Just (brother of Jesus, leader of Jerusalem church)',
    settingSummary:
      'Sent from the mother church of Jerusalem to Jewish-Christian assemblies ("the twelve tribes in the Dispersion") scattered across Judea, Syria, Phoenicia, and the wider Mediterranean after Stephen’s persecution.',
    provenance: {
      placeName: 'Jerusalem',
      lat: 31.7767,
      lng: 35.2345,
      churchId: 'jerusalem',
      note: 'James presided over the Jerusalem church until his martyrdom in AD 62 (recorded by Josephus, Antiquities 20.200).',
    },
    destination: {
      placeName: 'Jewish-Christian Diaspora (Syria, Phoenicia & Mediterranean)',
      lat: 36.2021,
      lng: 36.1604,
      churchId: 'antioch-syria',
      note: 'Reflects Levantine agrarian imagery (early and late rains, scorching sirocco wind, olive trees, figs, and salt/fresh springs).',
    },
    primaryChurchIds: ['jerusalem', 'antioch-syria', 'damascus'],
    primaryDiscoveryIds: [
      'jerusalem-caiaphas-ossuary',
      'codex-sinaiticus-st-catherine',
      'james-ossuary-inscription',
      'codex-alexandrinus-a02',
    ],
    primaryRegions: ['Judea (Jerusalem)', 'Syria & Eastern Diaspora'],
    chapterContexts: {
      1: {
        title: 'From Jerusalem to the Twelve Tribes in the Dispersion',
        summary:
          'Opens with vivid Judean agricultural geography — the scorching east wind (hamsin) withering spring wildflowers — as Jerusalem’s leader addresses economically pressured believers scattered across synagogue-style assemblies ("synagoge", Jas 2:2) in the Diaspora.',
        granularity: 'chapter',
        churchIds: ['jerusalem', 'antioch-syria'],
        discoveryIds: ['codex-sinaiticus-st-catherine', 'james-ossuary-inscription', 'codex-alexandrinus-a02'],
        keyPlaces: [
          {
            name: 'Jerusalem (Mother Church)',
            lat: 31.7767,
            lng: 35.2345,
            role: 'written-from',
            note: 'Seat of James’s leadership where the Jerusalem Council decree (Acts 15) shares striking Greek phrasing with this epistle.',
          },
        ],
      },
    },
  },

  '1-peter': {
    bookId: '1-peter',
    writtenDate: 'c. AD 62–64',
    traditionalAuthor: 'Peter the Apostle (via Silvanus / Silas)',
    settingSummary:
      'Sent from "Babylon" (early Christian cryptogram for imperial Rome) with Silvanus and John Mark, tracing an exact clockwise Roman courier loop across the five northern Anatolian provinces: Pontus, Galatia, Cappadocia, Asia, and Bithynia.',
    provenance: {
      placeName: 'Rome ("Babylon")',
      lat: 41.9028,
      lng: 12.4964,
      churchId: 'rome',
      note: 'Early church unanimous consensus (Papias, Eusebius) identifies "Babylon" in 1 Pet 5:13 with Rome, where Peter and Mark ministered (Babylon in Mesopotamia is a minor literal reading).',
    },
    destination: {
      placeName: 'Northern Asia Minor (Pontus, Galatia, Cappadocia, Asia, Bithynia)',
      lat: 40.7654,
      lng: 29.9408,
      churchId: 'bithynia-nicomedia',
      note: 'Five Anatolian provinces listed in the exact order a courier landing at the Black Sea port of Sinope would travel.',
    },
    primaryChurchIds: [
      'rome',
      'pontus-sinope',
      'galatia-ancyra',
      'cappadocia-caesarea',
      'ephesus',
      'bithynia-nicomedia',
      'babylon-diaspora',
    ],
    primaryDiscoveryIds: ['rome-vatican-necropolis-catacombs', 'codex-sinaiticus-st-catherine'],
    primaryRegions: ['Pontus & Bithynia', 'Galatia & Cappadocia', 'Roman Asia', 'Italy (Rome — "Babylon")'],
    chapterContexts: {
      1: {
        title: 'The Northern Anatolian Courier Loop: Pontus → Galatia → Cappadocia → Asia → Bithynia',
        summary:
          '1 Peter 1:1 lists five Roman provinces across Asia Minor in a remarkably precise geographic circuit: a messenger arriving by Black Sea ship at Sinope (Pontus) travels south to Ancyra (Galatia) and Caesarea Mazaca (Cappadocia), west along the main highway into Roman Asia (Ephesus/Smyrna), and north to Nicomedia (Bithynia) — the very region where Roman governor Pliny the Younger later wrote to Emperor Trajan (AD 112) marveling at how rapidly Christianity had filled both cities and villages.',
        granularity: 'both',
        churchIds: ['pontus-sinope', 'galatia-ancyra', 'cappadocia-caesarea', 'ephesus', 'bithynia-nicomedia'],
        discoveryIds: ['rome-vatican-necropolis-catacombs'],
        keyPlaces: [
          {
            name: 'Sinope (Pontus, Black Sea Coast)',
            lat: 42.0268,
            lng: 35.1511,
            role: 'destination',
            note: 'Primary Black Sea entry port opening the circular route of 1 Pet 1:1.',
          },
          {
            name: 'Ancyra (Galatia)',
            lat: 39.9422,
            lng: 32.8597,
            role: 'destination',
            note: 'Provincial capital of northern Galatia on the interior Anatolian highway.',
          },
          {
            name: 'Caesarea Mazaca (Cappadocia)',
            lat: 38.7205,
            lng: 35.4826,
            role: 'destination',
            note: 'Eastern highland crossroads beneath Mount Erciyes.',
          },
          {
            name: 'Nicomedia (Bithynia)',
            lat: 40.7654,
            lng: 29.9408,
            role: 'destination',
            note: 'Marmara capital concluding the courier’s northern Anatolian loop.',
          },
        ],
      },
      5: {
        title: 'Greetings from "Babylon" (Rome), Silvanus & Mark',
        summary:
          'Closes by naming courier Silvanus (Paul’s former teammate Silas, veteran of Anatolia), "my son Mark" (traditionally recording Peter’s Gospel in Rome), and "she who is at Babylon" — using Israel’s classic exile symbol to describe the church living as resident aliens inside imperial Rome just before Nero’s AD 64 persecution.',
        granularity: 'chapter',
        churchIds: ['rome', 'babylon-diaspora'],
        discoveryIds: ['rome-vatican-necropolis-catacombs'],
        keyPlaces: [
          {
            name: 'Rome (Vatican Necropolis & Early Roman Church)',
            lat: 41.9022,
            lng: 12.4539,
            role: 'written-from',
            note: 'Imperial center nicknamed "Babylon" (1 Pet 5:13); excavations beneath St. Peter’s Basilica revealed the 2nd-century Trophy of Gaius honoring Peter’s martyrdom on Vatican Hill.',
          },
        ],
      },
    },
  },

  '2-peter': {
    bookId: '2-peter',
    writtenDate: 'c. AD 64–68 (traditional)',
    traditionalAuthor: 'Simon Peter, Apostle',
    settingSummary:
      'Peter’s farewell testament written in expectation of imminent martyrdom in Rome ("the putting off of my body will be soon", 2 Pet 1:14), sent to the same Asia Minor churches addressed in 1 Peter and already familiar with a circulating collection of Paul’s letters (2 Pet 3:15–16).',
    provenance: {
      placeName: 'Rome',
      lat: 41.9028,
      lng: 12.4964,
      churchId: 'rome',
      note: 'Composed shortly before Peter’s execution in Rome during Nero’s persecution.',
    },
    destination: {
      placeName: 'Churches of Asia Minor (same network as 1 Peter)',
      lat: 39.9422,
      lng: 32.8597,
      churchId: 'galatia-ancyra',
      note: 'Explicitly refers to itself as "the second letter that I am writing to you" (2 Pet 3:1).',
    },
    primaryChurchIds: ['rome', 'pontus-sinope', 'galatia-ancyra', 'bithynia-nicomedia'],
    primaryDiscoveryIds: ['rome-vatican-necropolis-catacombs', 'codex-sinaiticus-st-catherine'],
    primaryRegions: ['Italy (Rome)', 'Asia Minor'],
    chapterContexts: {
      1: {
        title: 'Testament from Rome & Eyewitness Memory of the Holy Mountain',
        summary:
          'Facing imminent death in Rome, Peter appeals to eyewitness geography — standing beside Jesus on "the holy mountain" of Transfiguration (traditionally Mount Hermon or Mount Tabor in northern Galilee) — to anchor the churches of Asia Minor against speculative myths.',
        granularity: 'chapter',
        churchIds: ['rome'],
        discoveryIds: ['rome-vatican-necropolis-catacombs'],
        keyPlaces: [
          {
            name: 'Rome',
            lat: 41.9028,
            lng: 12.4964,
            role: 'written-from',
            note: 'Place of Peter’s final ministry and impending martyrdom (2 Pet 1:14).',
          },
          {
            name: 'Mount Hermon (Traditional Transfiguration Setting)',
            lat: 33.4161,
            lng: 35.8572,
            role: 'mentioned',
            note: 'High peak rising above Caesarea Philippi where Peter heard the voice from heaven (2 Pet 1:18).',
          },
        ],
      },
    },
  },

  '1-john': {
    bookId: '1-john',
    writtenDate: 'c. AD 85–95',
    traditionalAuthor: 'John the Apostle / the Elder',
    settingSummary:
      'A pastoral circular addressed to the Johannine house churches clustered around Ephesus in Roman Asia, countering early proto-Gnostic/Docetic secessionists who denied that Jesus Christ had truly come in the flesh.',
    provenance: {
      placeName: 'Ephesus (Roman Province of Asia)',
      lat: 37.9411,
      lng: 27.3419,
      churchId: 'ephesus',
      note: 'Directly parallels the theology and vocabulary of John’s Gospel, anchored by early tradition (Irenaeus, Polycarp) to John’s aged ministry in Ephesus.',
    },
    destination: {
      placeName: 'Ephesus & Daughter House Churches of Western Asia Minor',
      lat: 37.9411,
      lng: 27.3419,
      churchId: 'ephesus',
      note: 'Circulated among Asian congregations recovering from a painful doctrinal split (1 John 2:19).',
    },
    primaryChurchIds: ['ephesus', 'smyrna', 'pergamum'],
    primaryDiscoveryIds: [
      'ephesus-basilica-st-john',
      'ephesus-great-theatre-artemis',
      'codex-sinaiticus-st-catherine',
      'codex-vaticanus-b03',
      'codex-alexandrinus-a02',
    ],
    primaryRegions: ['Roman Province of Asia (Ephesus & Ionian Coast)'],
    chapterContexts: {
      1: {
        title: 'Eyewitness Fellowship from Ephesus Across the Asian House Churches',
        summary:
          'Understood at the book/regional level: writing from Ephesus near the end of the first century, the eyewitness elder affirms the physical, tangible reality of the incarnate Word ("which we have heard, which we have seen with our eyes… and have touched with our hands") to reassure believers across western Asia Minor.',
        granularity: 'chapter',
        churchIds: ['ephesus', 'smyrna'],
        discoveryIds: ['ephesus-basilica-st-john', 'codex-vaticanus-b03', 'codex-alexandrinus-a02'],
        keyPlaces: [
          {
            name: 'Ephesus (Ayasuluk Hill / Basilica of St. John)',
            lat: 37.9522,
            lng: 27.3678,
            role: 'written-from',
            note: 'Traditional residence and burial hill of John the Apostle overseeing the churches of Asia.',
          },
        ],
      },
    },
  },

  '2-john': {
    bookId: '2-john',
    writtenDate: 'c. AD 85–95',
    traditionalAuthor: 'John the Elder',
    settingSummary:
      'A single-sheet papyrus note from "the Elder" in Ephesus to a sister house church ("the elect lady and her children") somewhere in Roman Asia, warning against extending domestic hospitality to traveling Christological deceivers.',
    provenance: {
      placeName: 'Ephesus',
      lat: 37.9411,
      lng: 27.3419,
      churchId: 'ephesus',
      note: 'Written from a mother congregation ("your elect sister", 2 John 13) in Roman Asia.',
    },
    destination: {
      placeName: 'Sister House Church in Roman Asia',
      lat: 38.4192,
      lng: 27.1386,
      churchId: 'smyrna',
      note: 'One of the nearby Asian congregations connected by regular coastal road visits (2 John 12).',
    },
    primaryChurchIds: ['ephesus', 'smyrna'],
    primaryDiscoveryIds: ['ephesus-basilica-st-john', 'dura-europos-house-church'],
    primaryRegions: ['Roman Province of Asia'],
    chapterContexts: {
      1: {
        title: 'Guarding the Door of an Asian House Church',
        summary:
          'Illustrates the concrete logistics of first-century Christian hospitality: because churches met in private homes and traveling teachers depended on believers’ guest rooms, refusing entry to false teachers (2 John 10) meant withholding the church’s pulpit and lodging network.',
        granularity: 'chapter',
        churchIds: ['ephesus'],
        discoveryIds: ['ephesus-basilica-st-john', 'dura-europos-house-church'],
        keyPlaces: [
          {
            name: 'Ephesus',
            lat: 37.9411,
            lng: 27.3419,
            role: 'written-from',
            note: 'Hub from which the Elder hoped to travel in person and speak "face to face" (2 John 12).',
          },
        ],
      },
    },
  },

  '3-john': {
    bookId: '3-john',
    writtenDate: 'c. AD 85–95',
    traditionalAuthor: 'John the Elder',
    settingSummary:
      'The shortest book in the Bible — a crisp papyrus letter from the Elder in Ephesus to hospitable patron Gaius in a neighboring Asian town, commending traveling missionaries and confronting domineering local host Diotrephes.',
    provenance: {
      placeName: 'Ephesus',
      lat: 37.9411,
      lng: 27.3419,
      churchId: 'ephesus',
      note: 'Sent along the Roman Asia road network via Demetrius (3 John 12).',
    },
    destination: {
      placeName: 'Asian Provincial Church (House of Gaius)',
      lat: 37.9411,
      lng: 27.3419,
      churchId: 'ephesus',
      note: 'Illustrates how itinerant gospel heralds relied on local householders along Roman Asia’s highways.',
    },
    primaryChurchIds: ['ephesus', 'pergamum'],
    primaryDiscoveryIds: ['ephesus-basilica-st-john', 'dura-europos-house-church'],
    primaryRegions: ['Roman Province of Asia'],
    chapterContexts: {
      1: {
        title: 'Hospitality & Traveling Missionaries Along the Roads of Roman Asia',
        summary:
          'Whereas 2 John bars false teachers from the house church, 3 John urges Gaius to provision genuine itinerant missionaries who took nothing from Gentiles — exposing power struggles when a local patron like Diotrephes barred the Elder’s emissaries from the household assembly.',
        granularity: 'chapter',
        churchIds: ['ephesus'],
        discoveryIds: ['ephesus-basilica-st-john', 'dura-europos-house-church'],
        keyPlaces: [
          {
            name: 'Ephesus & Roman Asia Road Network',
            lat: 37.9411,
            lng: 27.3419,
            role: 'written-from',
            note: 'Regional mission corridor sustaining traveling Christian heralds in late 1st-century Asia Minor.',
          },
        ],
      },
    },
  },

  jude: {
    bookId: 'jude',
    writtenDate: 'c. AD 65–80',
    traditionalAuthor: 'Jude (Judas), brother of James and Jesus',
    settingSummary:
      'A fiery Jewish-Christian circular warning believers to contend for the faith delivered once for all, rich in Second Temple Palestinian traditions (1 Enoch, Assumption of Moses) well attested among the Dead Sea Scrolls at Qumran.',
    provenance: {
      placeName: 'Judea / Galilee / Syria',
      lat: 31.7767,
      lng: 35.2345,
      churchId: 'jerusalem',
      note: 'Jude (brother of James of Jerusalem) traveled as a married missionary alongside other relatives of Jesus (1 Cor 9:5).',
    },
    destination: {
      placeName: 'Jewish-Christian Churches of Palestine, Syria & Egypt',
      lat: 36.2021,
      lng: 36.1604,
      churchId: 'antioch-syria',
      note: 'Addressed to congregations well-versed in Old Testament geography (Egypt, Sodom & Gomorrah) and Second Temple Enochic writings.',
    },
    primaryChurchIds: ['jerusalem', 'antioch-syria', 'alexandria'],
    primaryDiscoveryIds: ['qumran-dead-sea-scrolls', 'codex-sinaiticus-st-catherine'],
    primaryRegions: ['Judea & Galilee', 'Syria'],
    chapterContexts: {
      1: {
        title: 'Contending for the Faith — Echoes of Qumran & Palestinian Judaism',
        summary:
          'Quotes directly from 1 Enoch 1:9 (extensively preserved in Aramaic manuscripts discovered at Qumran Cave 4) and recalls Exodus liberation and Sodom and Gomorrah to warn against antinomian infiltrators at church love-feasts.',
        granularity: 'chapter',
        churchIds: ['jerusalem', 'antioch-syria'],
        discoveryIds: ['qumran-dead-sea-scrolls'],
        keyPlaces: [
          {
            name: 'Jerusalem & Judean Wilderness (Qumran Context)',
            lat: 31.7767,
            lng: 35.2345,
            role: 'written-from',
            note: 'Cultural and textual milieu where Enochic traditions cited by Jude circulated widely.',
          },
        ],
      },
    },
  },

  // =========================================================================
  // NEW TESTAMENT — APOCALYPTIC (REVELATION)
  // =========================================================================
  revelation: {
    bookId: 'revelation',
    writtenDate: 'c. AD 95 (reign of Domitian; c. AD 68–69 alternative)',
    traditionalAuthor: 'John (exiled on Patmos)',
    settingSummary:
      'Received by John on the rocky Aegean island of Patmos and dispatched clockwise along the imperial Roman postal road of western Asia Minor to the Seven Churches — Ephesus, Smyrna, Pergamum, Thyatira, Sardis, Philadelphia, and Laodicea — culminating in the descent of the New Jerusalem.',
    provenance: {
      placeName: 'Island of Patmos (Aegean Sea)',
      lat: 37.3092,
      lng: 26.5472,
      churchId: 'patmos',
      note: 'Small volcanic island ~60 km southwest of Miletus/Ephesus where John was exiled "on account of the word of God" (Rev 1:9).',
    },
    destination: {
      placeName: 'The Seven Churches of Roman Asia',
      lat: 37.9411,
      lng: 27.3419,
      churchId: 'ephesus',
      note: 'Ordered along a natural clockwise mail-carrier circuit starting at the great harbor of Ephesus and swinging north, inland southeast, and down the Lycus Valley to Laodicea.',
    },
    primaryChurchIds: [
      'patmos',
      'ephesus',
      'smyrna',
      'pergamum',
      'thyatira',
      'sardis',
      'philadelphia',
      'laodicea',
    ],
    primaryDiscoveryIds: [
      'ephesus-great-theatre-artemis',
      'ephesus-basilica-st-john',
      'smyrna-roman-agora',
      'pergamum-altar-of-zeus',
      'thyatira-guild-inscriptions',
      'sardis-synagogue-church-m',
      'philadelphia-st-john-basilica',
      'laodicea-basilica-aqueducts',
      'codex-sinaiticus-st-catherine',
      'codex-alexandrinus-a02',
      'oxyrhynchus-new-testament-papyri',
    ],
    primaryRegions: ['Aegean Sea (Patmos)', 'Roman Province of Asia (Seven Churches Circuit)', 'New Jerusalem'],
    chapterContexts: {
      1: {
        title: 'Exile on Patmos & the Vision for the Seven Churches of Asia',
        summary:
          'On the Lord’s Day on rocky Patmos — an Aegean penal/exile island directly off the Ionian coast — John sees the glorified Christ standing amid seven golden lampstands and is commanded to write a single circular scroll addressed in exact geographical clockwise order along Roman Asia’s highway loop: Ephesus, Smyrna, Pergamum, Thyatira, Sardis, Philadelphia, and Laodicea.',
        granularity: 'both',
        churchIds: [
          'patmos',
          'ephesus',
          'smyrna',
          'pergamum',
          'thyatira',
          'sardis',
          'philadelphia',
          'laodicea',
        ],
        discoveryIds: [
          'ephesus-basilica-st-john',
          'codex-sinaiticus-st-catherine',
          'codex-alexandrinus-a02',
          'oxyrhynchus-new-testament-papyri',
        ],
        keyPlaces: [
          {
            name: 'Patmos (Cave of the Apocalypse)',
            lat: 37.3092,
            lng: 26.5472,
            role: 'written-from',
            note: 'Barren Dodecanese island where John received the vision "on account of the word of God and the testimony of Jesus" (Rev 1:9).',
          },
          {
            name: 'Ephesus (First Stop on the Postal Loop)',
            lat: 37.9411,
            lng: 27.3419,
            role: 'destination',
            note: 'Main Aegean port receiving ships from Patmos and launching the clockwise messenger route.',
          },
        ],
      },
      2: {
        title: 'The Seven Churches Part I: Ephesus, Smyrna, Pergamum & Thyatira',
        summary:
          'Every single line in Christ’s first four letters mirrors excavated local realities: Ephesus’s silting harbor ("remove your lampstand") and Artemis tree-shrine ("tree of life"); Smyrna’s hilltop civic "crown" of Mount Pagos and fidelity unto martyrdom (later embodied by Polycarp); Pergamum’s towering acropolis crowned by the Great Altar of Zeus and imperial temple ("where Satan’s throne is"); and Thyatira’s bronze-and-purple trade guilds whose obligatory pagan guild banquets tempted believers into compromise.',
        granularity: 'both',
        churchIds: ['ephesus', 'smyrna', 'pergamum', 'thyatira'],
        discoveryIds: [
          'ephesus-great-theatre-artemis',
          'ephesus-basilica-st-john',
          'smyrna-roman-agora',
          'pergamum-altar-of-zeus',
          'thyatira-guild-inscriptions',
        ],
        keyPlaces: [
          {
            name: 'Ephesus',
            lat: 37.9411,
            lng: 27.3419,
            role: 'destination',
            note: 'Premier Asian port commended for doctrinal vigilance yet warned for losing its first love (Rev 2:1–7).',
          },
          {
            name: 'Smyrna (İzmir)',
            lat: 38.4192,
            lng: 27.1386,
            role: 'destination',
            note: 'Reborn "dead-and-alive-again" coastal city promised the "crown of life" without a single word of rebuke (Rev 2:8–11).',
          },
          {
            name: 'Pergamum (Bergama)',
            lat: 39.1325,
            lng: 27.1842,
            role: 'destination',
            note: 'Acropolis capital of Roman Asia housing the monumental Altar of Zeus, Temple of Roma & Augustus, and Asclepion ("Satan’s throne", Rev 2:12–17).',
          },
          {
            name: 'Thyatira (Akhisar)',
            lat: 38.9208,
            lng: 27.8383,
            role: 'destination',
            note: 'Inland garrison and guild-manufacturing town (bronze, wool, purple dye) warned against "Jezebel"’s guild-feast compromise (Rev 2:18–29).',
          },
        ],
      },
      3: {
        title: 'The Seven Churches Part II: Sardis, Philadelphia & Laodicea',
        summary:
          'Completes the inland southeastern circuit with astonishing local precision: Sardis — whose supposedly unscalable citadel fell twice to night stealth — is warned "Wake up… I will come like a thief"; earthquake-scarred Philadelphia (forced repeatedly to evacuate outdoors after AD 17) is promised to be an unshakable "pillar in the temple… never to go out"; and wealthy banking-and-textile hub Laodicea — supplied by mineral-encrusted stone aqueducts delivering lukewarm, emetic water (unlike hot Hierapolis and cold Colossae!) — is rebuked as "lukewarm," poor despite its gold banks, naked despite its glossy black wool, and blind despite its famous Phrygian eye-salve!',
        granularity: 'both',
        churchIds: ['sardis', 'philadelphia', 'laodicea'],
        discoveryIds: ['sardis-synagogue-church-m', 'philadelphia-st-john-basilica', 'laodicea-basilica-aqueducts'],
        keyPlaces: [
          {
            name: 'Sardis (Sart)',
            lat: 38.4883,
            lng: 28.0403,
            role: 'destination',
            note: 'Former Lydian capital resting on faded fame; excavations uncovered its colossal synagogue and early Church M beside the Temple of Artemis (Rev 3:1–6).',
          },
          {
            name: 'Philadelphia (Alaşehir)',
            lat: 38.3508,
            lng: 28.5172,
            role: 'destination',
            note: 'Earthquake-prone gateway to Phrygia set before an "open door" and praised for keeping Christ’s word with little power (Rev 3:7–13).',
          },
          {
            name: 'Laodicea on the Lycus',
            lat: 37.8358,
            lng: 29.1086,
            role: 'destination',
            note: 'Wealthy commercial city whose calcified lukewarm aqueducts, black wool industry, and medical eye-salve directly frame Rev 3:14–22.',
          },
        ],
      },
      21: {
        title: 'The New Jerusalem Descending — Fulfillment of Sacred Geography',
        summary:
          'Brings the Bible’s entire geographic arc from Eden and Sinai to Mount Zion to consummation: a radiant cubic Holy-of-Holies city with twelve gates bearing Israel’s tribes and twelve foundations bearing the apostles — needing no physical Temple because God and the Lamb dwell directly with redeemed nations.',
        granularity: 'chapter',
        churchIds: ['jerusalem', 'patmos', 'ephesus'],
        discoveryIds: ['codex-sinaiticus-st-catherine', 'jerusalem-temple-warning-inscription'],
        keyPlaces: [
          {
            name: 'Jerusalem (Mount Zion — Earthly Archetype)',
            lat: 31.7781,
            lng: 35.2354,
            role: 'mentioned',
            note: 'Earthly Jerusalem whose Temple exclusion walls are completely abolished in the open-gated New Jerusalem (Rev 21:2, 22–26).',
          },
          {
            name: 'Patmos',
            lat: 37.3092,
            lng: 26.5472,
            role: 'written-from',
            note: 'Exile island where John beheld heaven and earth made new.',
          },
        ],
      },
      22: {
        title: 'River of the Water of Life & Final Benediction to the Churches',
        summary:
          'Reunites Genesis 2 and Ezekiel 47 inside the city of God — a crystal river flowing from the throne bordered by the Tree of Life for the healing of the nations — before returning directly to John’s pastoral epilogue addressed to the seven historical congregations of Roman Asia.',
        granularity: 'chapter',
        churchIds: ['patmos', 'ephesus', 'smyrna', 'pergamum', 'thyatira', 'sardis', 'philadelphia', 'laodicea'],
        discoveryIds: ['codex-sinaiticus-st-catherine', 'ephesus-basilica-st-john', 'codex-alexandrinus-a02'],
        keyPlaces: [
          {
            name: 'Patmos',
            lat: 37.3092,
            lng: 26.5472,
            role: 'written-from',
            note: 'Point of dispatch sending the completed scroll across the Icarian Sea to Ephesus and the Asian churches (Rev 22:16).',
          },
        ],
      },
    },
  },
};

/**
 * Resolves both book-level and chapter-specific geographical context for a given book & chapter.
 * When a chapter defines explicit `churchIds` or `discoveryIds`, those focused chapter items are
 * returned; otherwise it gracefully falls back to the book's primary churches and discoveries.
 */
export function getChapterGeoContext(bookId: string, chapter: number): ChapterGeoContextResult {
  const bookContext = BOOK_GEO_CONTEXTS[bookId] ?? null;
  const chapterContext = bookContext?.chapterContexts?.[chapter] ?? null;

  const churchIds = chapterContext?.churchIds ?? bookContext?.primaryChurchIds ?? [];
  const discoveryIds = chapterContext?.discoveryIds ?? bookContext?.primaryDiscoveryIds ?? [];
  const granularity = chapterContext?.granularity ?? 'chapter';

  return {
    bookContext,
    chapterContext,
    churchIds,
    discoveryIds,
    granularity,
  };
}

/**
 * 14 curated high-impact study passages that showcase the intersection of Scripture,
 * Mediterranean/Near Eastern geography, early Christian churches, and verified archaeology.
 */
export const FEATURED_STUDY_PASSAGES: FeaturedStudyPassage[] = [
  {
    id: 'revelation-2-seven-churches-1',
    bookId: 'revelation',
    chapter: 2,
    verse: 1,
    title: 'Seven Churches Part I: Ephesus to Thyatira',
    subtitle: 'Artemis, Smyrna’s Crown, Satan’s Throne at Pergamum & Trade Guilds',
    reference: 'Revelation 2',
    category: 'seven-churches',
    highlight: 'Follow the first half of the Roman postal road where every metaphor matches excavated temples, altars, and guild stones.',
    churchIds: ['ephesus', 'smyrna', 'pergamum', 'thyatira'],
    discoveryIds: [
      'ephesus-great-theatre-artemis',
      'smyrna-roman-agora',
      'pergamum-altar-of-zeus',
      'thyatira-guild-inscriptions',
    ],
  },
  {
    id: 'revelation-3-seven-churches-2',
    bookId: 'revelation',
    chapter: 3,
    verse: 1,
    title: 'Seven Churches Part II: Sardis, Philadelphia & Laodicea',
    subtitle: 'Unwatched Citadel, Earthquake Pillars & Lukewarm Aqueducts',
    reference: 'Revelation 3',
    category: 'seven-churches',
    highlight: 'See why Laodicea’s calcified limestone water pipes make Christ’s "lukewarm" critique unmistakably geographical.',
    churchIds: ['sardis', 'philadelphia', 'laodicea'],
    discoveryIds: ['sardis-synagogue-church-m', 'philadelphia-st-john-basilica', 'laodicea-basilica-aqueducts'],
  },
  {
    id: 'acts-16-philippi-europe',
    bookId: 'acts',
    chapter: 16,
    verse: 11,
    title: 'First Church in Europe at Philippi',
    subtitle: 'Troas Vision, Lydia of Thyatira & the Roman Colony Jail',
    reference: 'Acts 16',
    category: 'acts-journeys',
    highlight: 'Trace Paul crossing from Asia into Macedonia along the Via Egnatia to the Roman forum and Octagonal Church of Philippi.',
    churchIds: ['troas', 'philippi', 'thyatira'],
    discoveryIds: ['philippi-octagonal-church-forum', 'thyatira-guild-inscriptions', 'alexandria-troas-harbor-and-assos'],
  },
  {
    id: 'acts-17-thessalonica-athens',
    bookId: 'acts',
    chapter: 17,
    verse: 1,
    title: 'Thessalonica & Athens Areopagus',
    subtitle: 'Politarchs on the Via Egnatia & the "Unknown God" on Mars Hill',
    reference: 'Acts 17',
    category: 'acts-journeys',
    highlight: 'Luke’s rare term "politarchs" is confirmed in stone at Thessalonica before Paul confronts Stoics and Epicureans on the Areopagus.',
    churchIds: ['thessalonica', 'berea', 'athens'],
    discoveryIds: ['thessalonica-politarch-inscription', 'athens-areopagus-mars-hill'],
  },
  {
    id: 'acts-18-corinth-gallio-erastus',
    bookId: 'acts',
    chapter: 18,
    verse: 1,
    title: 'Corinth, Gallio’s Bema & Erastus',
    subtitle: 'The Chronological Anchor of New Testament History (AD 51–52)',
    reference: 'Acts 18',
    category: 'acts-journeys',
    highlight: 'Explore the excavated marble Bema where Paul stood before Proconsul Gallio — dated precisely by the Delphi Gallio Inscription.',
    churchIds: ['corinth', 'cenchreae', 'ephesus'],
    discoveryIds: [
      'delphi-gallio-inscription',
      'corinth-bema-judgment-seat',
      'corinth-synagogue-of-the-hebrews',
      'corinth-erastus-inscription',
    ],
  },
  {
    id: 'acts-19-ephesus-theatre-artemis',
    bookId: 'acts',
    chapter: 19,
    verse: 23,
    title: 'Ephesus Theatre & Temple of Artemis',
    subtitle: 'Three Years in Asia & Demetrius’s Silversmith Riot',
    reference: 'Acts 19',
    category: 'acts-journeys',
    highlight: 'Step inside the 24,000-seat Great Theatre of Ephesus where crowds roared "Great is Artemis of the Ephesians!" for two hours.',
    churchIds: ['ephesus'],
    discoveryIds: ['ephesus-great-theatre-artemis', 'ephesus-basilica-st-john'],
  },
  {
    id: 'acts-11-antioch-christians',
    bookId: 'acts',
    chapter: 11,
    verse: 19,
    title: 'Antioch — First Called Christians',
    subtitle: 'Gentile Breakthrough on the Orontes & Sending Hub of Mission',
    reference: 'Acts 11',
    category: 'acts-journeys',
    highlight: 'Visit Rome’s third-largest city where Barnabas and Saul taught a multi-ethnic church that launched the missionary journeys.',
    churchIds: ['antioch-syria', 'tarsus', 'jerusalem'],
    discoveryIds: ['antioch-church-st-peter'],
  },
  {
    id: 'romans-16-rome-cenchreae',
    bookId: 'romans',
    chapter: 16,
    verse: 1,
    title: 'House Churches of Rome & Cenchreae',
    subtitle: 'Phoebe the Courier, Roman House Assemblies & Erastus’s Pavement',
    reference: 'Romans 16',
    category: 'epistles',
    highlight: 'Connect Cenchreae’s harbor basilica and Corinth’s Erastus inscription directly to the earliest house churches of imperial Rome.',
    churchIds: ['cenchreae', 'corinth', 'rome'],
    discoveryIds: [
      'corinth-erastus-inscription',
      'cenchreae-harbor-basilica',
      'rome-vatican-necropolis-catacombs',
      'dura-europos-house-church',
    ],
  },
  {
    id: 'colossians-4-lycus-valley',
    bookId: 'colossians',
    chapter: 4,
    verse: 12,
    title: 'Lycus Valley Churches',
    subtitle: 'Colossae, Laodicea & Hierapolis — Epaphras’s Sister-City Network',
    reference: 'Colossians 4',
    category: 'epistles',
    highlight: 'Discover three neighboring Phrygian churches within 20 km exchanging apostolic letters across the Lycus Valley.',
    churchIds: ['colossae', 'laodicea', 'hierapolis'],
    discoveryIds: ['colossae-unexcavated-tell', 'laodicea-basilica-aqueducts', 'hierapolis-philip-martyrium'],
  },
  {
    id: 'john-9-pool-of-siloam',
    bookId: 'john',
    chapter: 9,
    verse: 7,
    title: 'Pool of Siloam in Jerusalem',
    subtitle: 'The Stepped Second Temple Pool Discovered in 2004',
    reference: 'John 9',
    category: 'gospels',
    highlight: 'Walk down to the massive 1st-century stepped Pool of Siloam fed by Hezekiah’s Tunnel where Jesus healed the man born blind.',
    churchIds: ['jerusalem'],
    discoveryIds: ['jerusalem-pool-of-siloam', 'hezekiahs-tunnel-siloam-inscription', 'jerusalem-pilgrimage-stepped-street'],
  },
  {
    id: 'john-4-jacobs-well-gerizim',
    bookId: 'john',
    chapter: 4,
    verse: 5,
    title: 'Jacob’s Well & Mount Gerizim',
    subtitle: 'Living Water at Sychar Beneath the Samaritan Temple Ruins',
    reference: 'John 4',
    category: 'gospels',
    highlight: 'Stand at the 35-meter limestone shaft of Jacob’s Well looking straight up at Mount Gerizim ("worshiped on this mountain").',
    churchIds: ['samaria-sebaste'],
    discoveryIds: ['sychar-jacobs-well-gerizim'],
  },
  {
    id: '2-kings-20-hezekiahs-tunnel',
    bookId: '2-kings',
    chapter: 20,
    verse: 20,
    title: 'Hezekiah’s Tunnel & Siloam Inscription',
    subtitle: '533 Meters of Solid Bedrock Carved Ahead of Assyria’s Siege',
    reference: '2 Kings 20',
    category: 'old-testament',
    highlight: 'Explore the 701 BC rock-cut water conduit still flowing beneath Jerusalem’s City of David and its Hebrew engineering inscription.',
    churchIds: [],
    discoveryIds: [
      'hezekiahs-tunnel-siloam-inscription',
      'lachish-reliefs-and-letters',
      'sennacherib-taylor-prism',
      'king-hezekiah-royal-bulla',
    ],
  },
  {
    id: 'ezra-1-cyrus-decree',
    bookId: 'ezra',
    chapter: 1,
    verse: 1,
    title: 'Cyrus’s Decree of Return (538 BC)',
    subtitle: 'From Babylon to Jerusalem — Corroborated by the Cyrus Cylinder',
    reference: 'Ezra 1',
    category: 'old-testament',
    highlight: 'Compare Ezra’s royal proclamation with the Akkadian Cyrus Cylinder unearthed in Babylon affirming Persian repatriation policy.',
    churchIds: [],
    discoveryIds: ['cyrus-cylinder-babylon', 'babylon-ishtar-gate'],
  },
  {
    id: 'genesis-11-12-ur-to-canaan',
    bookId: 'genesis',
    chapter: 12,
    verse: 1,
    title: 'From Ur of the Chaldees to Canaan',
    subtitle: 'The Great Ziggurat of Ur, Haran & Abram’s First Altars',
    reference: 'Gen 11:31–12:9',
    category: 'old-testament',
    highlight: 'Trace the 1,600 km Fertile Crescent arc from Sumerian Ur’s towering ziggurat via Haran down Canaan’s central ridge.',
    churchIds: [],
    discoveryIds: ['ur-great-ziggurat', 'sychar-jacobs-well-gerizim'],
  },
];
