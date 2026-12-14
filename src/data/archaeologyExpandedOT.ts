import type { ArchaeologicalDiscovery, EntityEnrichment } from '../types/atlas';

/**
 * 28 major Old Testament & Ancient Near Eastern archaeological artifacts,
 * inscriptions, manuscripts, and excavations expanding the Old Testament atlas layer.
 */
export const EXPANDED_OT_DISCOVERIES: ArchaeologicalDiscovery[] = [
  // =========================================================================
  // 1. MERNEPTAH STELE (ISRAEL STELE)
  // =========================================================================
  {
    id: 'merneptah-israel-stele',
    title: 'Merneptah Stele (The Israel Stele)',
    siteName: 'Mortuary Temple of Merneptah, Western Thebes',
    modernLocation: 'West Bank of Luxor, Egypt',
    country: 'Egypt',
    lat: 25.7206,
    lng: 32.6103,
    category: 'inscription',
    era: 'old-testament',
    dateCreated: 'c. 1208 BC (Year 5 of Pharaoh Merneptah)',
    yearSort: -1208,
    discoveryYear: '1896',
    discoverer: 'Sir William Matthew Flinders Petrie',
    currentLocation: 'Egyptian Museum, Cairo (JE 31408 / CG 34025)',
    summary:
      'A towering 3.18-meter black granite victory slab erected by New Kingdom Pharaoh Merneptah containing the oldest surviving extra-biblical reference to "Israel" anywhere in the ancient world.',
    biblicalSignificance:
      'Establishes a firm archaeological terminus ante quem of c. 1208 BC for Israel’s recognized presence in Canaan—directly anchoring the transitional horizon of the Exodus, Conquest, and Period of the Judges (Exod 12–15; Josh 1–12; Judg 1–5).',
    keyFindings: [
      'Carved on the reverse of a reused granite stele of Amenhotep III, the 28-line hieroglyphic hymn celebrates Merneptah’s Year 5 triumph over Libyan invaders before closing with a poetic coda listing Levantine foes: Ashkelon, Gezer, Yanoam, and Israel.',
      'Line 27 reads: "Israel is laid waste; its seed is no more"—using the Egyptian hieroglyphic determinative sign for a foreign people/ethnic group (throw-stick plus seated man and woman) rather than the city-state determinative used for Ashkelon, Gezer, and Yanoam.',
      'Flinders Petrie famously recognized the epoch-making reading immediately upon uncovering the monument in Thebes in February 1896, remarking that "this stele will be better known in the world than anything else I have found."',
      'Corroborates the decentralized, tribal portrait of early Israel in Joshua and Judges: by the late 13th century BC, Israel was already a distinct, militarily formidable highland people in Canaan, not yet an urban city-state kingdom.',
    ],
    scholarlyNote:
      'While the reading "Israel" (ysrỉꜣr) enjoys virtually unanimous consensus among Egyptologists and biblical historians, scholars debate whether Merneptah’s boast reflects an actual Egyptian military clash in Canaan (cf. the Karnak Cour de la Cachette reliefs) or formulaic royal rhetoric, and how the c. 1208 BC anchor relates to early (15th-century BC) versus late (13th-century BC) Exodus chronologies.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: 'exodus',
        chapter: 12,
        verseStart: 40,
        verseEnd: 42,
        label: 'Exod 12:40–42',
        note: 'Israel’s departure from Egypt, framing the historical background prior to Merneptah’s Year 5 stele.',
      },
      {
        bookId: 'joshua',
        chapter: 10,
        verseStart: 33,
        label: 'Josh 10:33',
        note: 'Gezer—one of the Canaanite city-states named alongside Israel on Merneptah’s monument.',
      },
      {
        bookId: 'judges',
        chapter: 1,
        verseStart: 18,
        verseEnd: 19,
        label: 'Judg 1:18–19',
        note: 'Tribal Israel dwelling in the central hill country alongside coastal Philistine/Canaanite centers such as Ashkelon.',
      },
      {
        bookId: 'judges',
        chapter: 5,
        verseStart: 2,
        verseEnd: 11,
        label: 'Judg 5:2–11',
        note: 'The archaic Song of Deborah portraying pre-monarchic Israel as a confederation of highland tribes.',
      },
    ],
    geoAliases: ['Thebes', 'No-Amon', 'Luxor', 'Canaan', 'Gezer', 'Ashkelon'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 2. BLACK OBELISK OF SHALMANESER III (JEHU RELIEF)
  // =========================================================================
  {
    id: 'black-obelisk-shalmaneser-jehu',
    title: 'Black Obelisk of Shalmaneser III (Tribute of King Jehu)',
    siteName: 'Central Citadel of Kalhu (Nimrud)',
    modernLocation: 'Nimrud, Nineveh Governorate, Northern Iraq',
    country: 'Iraq',
    lat: 36.0981,
    lng: 43.3289,
    category: 'artifact',
    era: 'old-testament',
    dateCreated: 'c. 825 BC (Reign of Shalmaneser III, 858–824 BC)',
    yearSort: -825,
    discoveryYear: '1846',
    discoverer: 'Sir Austen Henry Layard',
    currentLocation: 'British Museum, London (ME 118885 / Reg. 1848,1104.1)',
    summary:
      'A 1.98-meter sculpted black limestone Neo-Assyrian victory obelisk from Nimrud featuring twenty carved relief panels—including the only surviving contemporary visual depiction of a biblical Israelite king.',
    biblicalSignificance:
      'Independently confirms King Jehu’s reign in 841 BC (2 Kgs 9–10) and illustrates the geopolitical price of his bloody coup against the Omride dynasty: politically isolated from Phoenicia and Judah, Jehu immediately submitted as a tribute-paying vassal to Assyria.',
    keyFindings: [
      'The second register from the top depicts a bearded monarch wearing a fringed cloak and soft cap kneeling prostrate before Assyrian King Shalmaneser III under winged solar and stellar emblems, followed by thirteen Israelite porters bearing silver, gold, vessels, and lead.',
      'The cuneiform epigraph directly above the scene reads: "Tribute of Jehu, son of Omri [Ia-ú-a mār Hu-um-ri-i]: I received from him silver, gold, a golden bowl, a golden vase with pointed bottom, golden tumblers, golden buckets, tin, a staff for a king, and spears."',
      'Although Jehu actually annihilated the House of Omri (2 Kgs 9–10), Assyrian chanceries continued calling the Northern Kingdom Bīt-Humri ("House of Omri") for over a century—making "son of Omri" a standard diplomatic title for any king of Samaria.',
      'Other registers portray tribute from Gilzanu, Musri (with Bactrian camels, a rhinoceros, and apes), Suhu, and Patina, anchoring absolute biblical chronology to the exact Assyrian eponym year 841 BC.',
    ],
    scholarlyNote:
      'Scholars note a minor interpretive nuance regarding the kneeling figure: most identify him directly as King Jehu himself performing ritual submission at Baal-Rosh (Mount Carmel), while a minority suggest he could represent Jehu’s royal envoy acting in the king’s stead—either way, the relief uniquely preserves 9th-century BC Israelite royal attire.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: '2-kings',
        chapter: 9,
        verseStart: 1,
        verseEnd: 26,
        label: '2 Kgs 9:1–26',
        note: 'Jehu is anointed king of Israel and overthrows the Omride dynasty of Ahab and Joram.',
      },
      {
        bookId: '2-kings',
        chapter: 10,
        verseStart: 30,
        verseEnd: 36,
        label: '2 Kgs 10:30–36',
        note: 'Summary of Jehu’s 28-year reign over Israel during intense Aramean and Assyrian pressure.',
      },
      {
        bookId: '1-kings',
        chapter: 16,
        verseStart: 23,
        verseEnd: 24,
        label: '1 Kgs 16:23–24',
        note: 'King Omri founds Samaria, explaining why Assyrian records long styled Israel the "House of Omri."',
      },
    ],
    geoAliases: ['Nimrud', 'Kalhu', 'Calah', 'Samaria', 'Assyria'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 3. SENNACHERIB'S TAYLOR PRISM
  // =========================================================================
  {
    id: 'sennacherib-taylor-prism',
    title: 'The Taylor Prism (Annals of Sennacherib)',
    siteName: 'Nebi Yunus / Kuyunjik (Ancient Nineveh)',
    modernLocation: 'Mosul, Nineveh Governorate, Iraq',
    country: 'Iraq',
    lat: 36.3602,
    lng: 43.1536,
    category: 'artifact',
    era: 'old-testament',
    dateCreated: '691 BC (Final edition of Sennacherib’s eight campaigns)',
    yearSort: -691,
    discoveryYear: '1830',
    discoverer: 'Colonel Robert Taylor (British Consul-General at Baghdad)',
    currentLocation:
      'British Museum, London (BM 91032 / Reg. 1855,1003.1); parallel editions in UChicago ISAC & Israel Museum',
    summary:
      'A 38.5-centimeter hexagonal baked-clay foundation prism inscribed with 487 lines of Neo-Assyrian Akkadian cuneiform recording King Sennacherib’s 701 BC invasion of Judah and blockade of Jerusalem.',
    biblicalSignificance:
      'Provides the most celebrated Assyrian parallel to an Old Testament narrative (2 Kgs 18–19; Isa 36–37; 2 Chr 32)—confirming Sennacherib’s capture of 46 Judean cities, Hezekiah’s silver and gold tribute, and, most dramatically, Assyria’s conspicuous silence about ever conquering Jerusalem.',
    keyFindings: [
      'Column III famously declares: "As for Hezekiah the Judahite [Ha-za-qi-a-ú KUR Ia-ú-da-a-a], who did not submit to my yoke, 46 of his strong walled cities and innumerable small towns in their vicinity I besieged and conquered... Himself I shut up like a bird in a cage inside Jerusalem, his royal city."',
      'Boasts that Hezekiah paid 30 talents of gold and 800 talents of silver—matching the exact 30 talents of gold recorded in 2 Kings 18:14 (while differing in silver weight standards, 300 heavy vs. 800 light talents).',
      'Mentions King Padi of Ekron, whom pro-Egyptian Judean rebels had bound in chains and delivered to Hezekiah in Jerusalem before Sennacherib restored him to Ekron’s throne.',
      'Unlike every conquered city in Sennacherib’s annals, the prism never claims to have breached Jerusalem’s walls or deposed Hezekiah—independently aligning with Scripture’s report that Jerusalem survived the 701 BC crisis intact.',
    ],
    scholarlyNote:
      'Three near-identical hexagonal clay prisms preserve this final edition of Sennacherib’s annals: the Taylor Prism (British Museum, 691 BC), the Oriental Institute / ISAC Prism (University of Chicago, 689 BC), and the Jerusalem Prism (Israel Museum). Comparing the Assyrian boast with 2 Kings 18–19 offers a textbook case in how ancient royal historiography and biblical theology interpret the same 701 BC geopolitical stalemate from opposite perspectives.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: '2-kings',
        chapter: 18,
        verseStart: 13,
        verseEnd: 16,
        label: '2 Kgs 18:13–16',
        note: 'Sennacherib captures Judah’s fortified cities and receives 30 talents of gold and 300 talents of silver from Hezekiah.',
      },
      {
        bookId: '2-kings',
        chapter: 19,
        verseStart: 32,
        verseEnd: 36,
        label: '2 Kgs 19:32–36',
        note: 'Jerusalem is spared from Assyrian capture and Sennacherib withdraws to Nineveh.',
      },
      {
        bookId: 'isaiah',
        chapter: 36,
        verseStart: 1,
        verseEnd: 2,
        label: 'Isa 36:1–2',
        note: 'Isaiah’s parallel account of Sennacherib’s 701 BC campaign in Hezekiah’s fourteenth year.',
      },
      {
        bookId: '2-chronicles',
        chapter: 32,
        verseStart: 1,
        verseEnd: 8,
        label: '2 Chr 32:1–8',
        note: 'Hezekiah fortifies Jerusalem and blocks its springs ahead of Sennacherib’s blockade.',
      },
    ],
    geoAliases: ['Nineveh', 'Jerusalem', 'Ekron', 'Judah', 'Lachish'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 4. KURKH MONOLITH OF SHALMANESER III (KING AHAB AT QARQAR)
  // =========================================================================
  {
    id: 'kurkh-monolith-ahab',
    title: 'Kurkh Monolith of Shalmaneser III (Battle of Qarqar & King Ahab)',
    siteName: 'Üçtepe Höyük (Ancient Tushhan / Kurkh)',
    modernLocation: 'Bismil District, Diyarbakır Province, Southeastern Turkey',
    country: 'Turkey',
    lat: 37.825,
    lng: 40.54,
    category: 'inscription',
    era: 'old-testament',
    dateCreated: 'c. 852 BC (recording the 853 BC Battle of Qarqar)',
    yearSort: -853,
    discoveryYear: '1861',
    discoverer: 'John George Taylor (British Vice-Consul at Diyarbakır)',
    currentLocation: 'British Museum, London (ME 118884 / Reg. 1863,0619.1)',
    summary:
      'A 2.2-meter round-topped limestone Assyrian victory stele bearing a relief of Shalmaneser III and 102 lines of cuneiform recording the 853 BC Battle of Qarqar—containing the earliest extra-biblical mention of an Israelite king by name.',
    biblicalSignificance:
      'Reveals the astonishing military scale of King Ahab’s Northern Kingdom (1 Kgs 16–22): Ahab fielded the largest chariot force in an international 12-king Levantine coalition against Assyria, explaining the monumental Omride fortifications and stables excavated at Samaria, Megiddo, and Hazor.',
    keyFindings: [
      'Lines 91–92 on the reverse list the coalition forces opposing Shalmaneser III on the Orontes River at Qarqar (853 BC), naming "2,000 chariots and 10,000 foot soldiers of Ahab the Israelite [A-ha-ab-bu KUR Sir-i-la-a-a]."',
      'Ahab’s 2,000 chariots dwarfed every other ally—exceeding even Hadadezer (Ben-Hadad II) of Damascus (1,200 chariots) and Irhuleni of Hamath (700 chariots)—proving 9th-century BC Israel was a premier regional superpower.',
      'Provides the crucial chronological linchpin of the Divided Monarchy: because Ahab fought at Qarqar in 853 BC and Jehu paid tribute to Shalmaneser in 841 BC, historians can fix the reigns of Israel’s and Judah’s kings to the exact year.',
      'Also contains the earliest historical attestation of "Arabs" (Gindibu the Arab with 1,000 camels) fighting alongside Israel, Damascus, and Phoenician states to halt Assyrian westward expansion.',
    ],
    scholarlyNote:
      'Because 1 Kings focuses on Ahab’s prophetic conflict with Elijah and his subsequent battles against Aram-Damascus, the Battle of Qarqar is not explicitly narrated in Scripture—though 1 Kings 22:1 notes "three years without war between Syria and Israel," precisely the temporary alliance window when Ahab and Damascus united at Qarqar. Some scholars suspect the hastily carved scribe’s figure of 2,000 chariots may represent an inflated royal tally or a combined Israelite–Judahite/vassal chariot corps.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: '1-kings',
        chapter: 16,
        verseStart: 29,
        verseEnd: 33,
        label: '1 Kgs 16:29–33',
        note: 'Accession of King Ahab son of Omri over Israel in Samaria for twenty-two years.',
      },
      {
        bookId: '1-kings',
        chapter: 20,
        verseStart: 34,
        label: '1 Kgs 20:34',
        note: 'Ahab concludes a brief treaty with Ben-Hadad of Damascus, setting the stage for their joint stand against Assyria.',
      },
      {
        bookId: '1-kings',
        chapter: 22,
        verseStart: 1,
        verseEnd: 4,
        label: '1 Kgs 22:1–4',
        note: 'Three-year peace between Israel and Aram breaks down shortly after Qarqar, leading to Ahab’s death at Ramoth-gilead.',
      },
    ],
    geoAliases: ['Kurkh', 'Tushhan', 'Qarqar', 'Samaria', 'Damascus'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 5. DEIR ALLA BALAAM INSCRIPTION
  // =========================================================================
  {
    id: 'deir-alla-balaam-inscription',
    title: 'Deir Alla Plaster Inscription ("Balaam, Son of Beor")',
    siteName: 'Tell Deir Alla (Biblical Succoth)',
    modernLocation: 'Balqa Governorate, Jordan Valley, Jordan',
    country: 'Jordan',
    lat: 32.1889,
    lng: 35.6031,
    category: 'inscription',
    era: 'old-testament',
    dateCreated: 'c. 840–760 BC (Iron Age IIB)',
    yearSort: -800,
    discoveryYear: '1967',
    discoverer: 'Henk J. Franken (Leiden University Expedition)',
    currentLocation: 'Jordan Archaeological Museum, Citadel Hill, Amman',
    summary:
      'Over 119 shattered lime-plaster wall fragments inscribed in black and red ink from a Transjordanian sanctuary, preserving an extra-biblical prophetic oracle explicitly attributed to "Balaam, son of Beor, seer of the gods."',
    biblicalSignificance:
      'Dramatically corroborates that the biblical non-Israelite prophet Balaam son of Beor (Num 22–24; Deut 23:4; Mic 6:5) was a celebrated, real regional prophetic figure remembered in Transjordanian literary tradition centuries after the Late Bronze horizon—and represents the earliest surviving prophetic "book" on wall plaster in the Levant.',
    keyFindings: [
      'Combination I opens with a red-ink rubric: "Warnings of the Book of Balaam, son of Beor [blʿm br bʿr], a seer of the gods [ḥzh ʾlhn] was he. The gods came to him at night..."—mirroring Numbers 22:8–9’s depiction of God coming to Balaam by night.',
      'Records Balaam rising in the morning weeping and fasting before delivering a chilling divine council vision of cosmic darkness and judgment decreed by the Shaddayin deities and El—paralleling the divine titles El and Shaddai spoken by Balaam in Numbers 24:4, 16!',
      'Written in an unusual regional Northwest Semitic dialect blending Aramaic and Canaanite traits (KAI 312) using cursive Aramaic script with red rubrication for section headings, proving that literary prophetic scrolls were publicly displayed on plastered sanctuary walls.',
      'Recovered from the earthquake-collapsed rubble of Phase IX at Tell Deir Alla (widely identified with biblical Succoth east of the Jordan, Gen 33:17; Judg 8:5), dated by radiocarbon and paleography to c. 800 BC.',
    ],
    scholarlyNote:
      'The Deir Alla text does not retell Numbers 22–24’s Moabite episode or mention Israel or YHWH directly; rather, it preserves an independent Transjordanian prophetic tradition about the same renowned seer Balaam son of Beor, proving that biblical writers drew on authentic regional memory of a famed non-Israelite diviner.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: 'numbers',
        chapter: 22,
        verseStart: 5,
        verseEnd: 12,
        label: 'Num 22:5–12',
        note: 'King Balak of Moab summons Balaam son of Beor, to whom God speaks by night.',
      },
      {
        bookId: 'numbers',
        chapter: 24,
        verseStart: 3,
        verseEnd: 4,
        label: 'Num 24:3–4',
        note: 'Balaam’s oracle invoking the divine names El and Shaddai ("the Almighty"), echoed in the Deir Alla council of gods.',
      },
      {
        bookId: 'joshua',
        chapter: 13,
        verseStart: 22,
        label: 'Josh 13:22',
        note: 'Balaam son of Beor remembered as "the diviner" in Transjordan.',
      },
      {
        bookId: 'micah',
        chapter: 6,
        verseStart: 5,
        label: 'Mic 6:5',
        note: 'Prophetic remembrance of Balak’s plot and Balaam son of Beor’s answer in the Jordan Valley.',
      },
    ],
    geoAliases: ['Deir Alla', 'Succoth', 'Gilead', 'Moab', 'Jordan Valley'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 6. KHIRBET QEIYAFA FORTRESS & OSTRACON
  // =========================================================================
  {
    id: 'khirbet-qeiyafa-ostracon',
    title: 'Khirbet Qeiyafa Fortified City & Proto-Hebrew Ostracon',
    siteName: 'Khirbet Qeiyafa (Elah Fortress)',
    modernLocation: 'Overlooking the Valley of Elah, near Beit Shemesh, Israel',
    country: 'Israel',
    lat: 31.6964,
    lng: 34.9572,
    category: 'inscription',
    era: 'old-testament',
    dateCreated: 'c. 1020–980 BC (Early Iron Age IIA)',
    yearSort: -1000,
    discoveryYear: '2008',
    discoverer: 'Yosef Garfinkel, Saar Ganor & Michael G. Hasel',
    currentLocation: 'Israel Museum, Jerusalem (ostracon & shrines); fortress in situ',
    summary:
      'A short-lived, heavily fortified Judahite border town overlooking the Valley of Elah (scene of David and Goliath) that yielded a five-line ink-on-pottery Proto-Canaanite/early Hebrew inscription dated by olive-pit radiocarbon squarely to King David’s lifetime.',
    biblicalSignificance:
      'Challenges claims that 10th-century BC Judah lacked centralized urbanization and scribal literacy during David’s reign: radiocarbon-dated c. 1000 BC, the double-gated casemate fortress stood right along the Philistine–Judahite frontier of 1 Samuel 17 and preserved social-justice vocabulary closely echoing biblical law.',
    keyFindings: [
      'Excavated in 2008 from Building II near the western gate, the 15 × 16.5 cm trapezoid pottery sherd preserves five lines of carbon ink in archaic Proto-Canaanite alphabetic script—one of the longest early Iron Age inscriptions ever discovered in Judah.',
      'Accelerator mass spectrometry (AMS) radiocarbon dating of burnt olive pits sealed in the single Iron Age stratum fixes the fortified city’s occupation firmly to c. 1020–980 BC—the exact era of Saul and David.',
      'Epigrapher Gershon Galil and Yosef Garfinkel read distinctively Hebrew root words including ʾl tʿś ("do not do"), ʿbd ("serve/slave"), špṭ ("judge"), ʾlmn ("widow"), gr ("stranger"), and mlk ("king")—urging care for the vulnerable in terms resonating with Exodus 22 and Isaiah 1.',
      'The town’s unique urban layout features a massive cyclopean casemate wall with TWO monumental four-chambered gates (leading Garfinkel to identify it with biblical Shaaraim, "Two Gates," 1 Sam 17:52), zero pig bones (unlike nearby Philistine Ekron and Gath), and aniconic limestone cultic shrine models.',
    ],
    scholarlyNote:
      'While the c. 1000 BC radiocarbon date and monumental casemate fortifications are firmly established, epigraphers vigorously debate both the exact translation and linguistic classification of the ostracon: Haggai Misgav, Christopher Rollston, and Aaron Demsky emphasize its damaged letters and early Canaanite script, cautioning against overly complete reconstructions, while Israel Finkelstein has questioned whether the fortress belonged to David’s Judah or a northern Saulide/Canaanite polity.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: '1-samuel',
        chapter: 17,
        verseStart: 1,
        verseEnd: 2,
        label: '1 Sam 17:1–2',
        note: 'Philistines and Israelites encamp on opposite ridges of the Valley of Elah between Socoh and Azekah.',
      },
      {
        bookId: '1-samuel',
        chapter: 17,
        verseStart: 52,
        label: '1 Sam 17:52',
        note: 'Israel pursues the Philistines along "the road to Shaaraim" ("Two Gates") toward Gath and Ekron.',
      },
      {
        bookId: 'joshua',
        chapter: 15,
        verseStart: 35,
        verseEnd: 36,
        label: 'Josh 15:35–36',
        note: 'Shaaraim listed alongside Socoh and Azekah in the Shephelah towns of Judah.',
      },
    ],
    geoAliases: ['Khirbet Qeiyafa', 'Shaaraim', 'Valley of Elah', 'Azekah', 'Socoh'],
    confidence: 'strong-consensus',
  },

  // =========================================================================
  // 7. TELL ES-SAFI (GATH) "GOLIATH" OSTRACON
  // =========================================================================
  {
    id: 'tell-es-safi-goliath-ostracon',
    title: 'Tell es-Safi (Philistine Gath) "Goliath" Ostracon',
    siteName: 'Tell es-Safi / Tel Zafit (Ancient Gath)',
    modernLocation: 'Judean Foothills (Shephelah), Southern Israel',
    country: 'Israel',
    lat: 31.6997,
    lng: 34.8469,
    category: 'inscription',
    era: 'old-testament',
    dateCreated: 'c. 950 BC (Early Iron Age IIA)',
    yearSort: -950,
    discoveryYear: '2005',
    discoverer: 'Aren M. Maeir (Bar-Ilan University Expedition)',
    currentLocation: 'Israel Antiquities Authority / Bar-Ilan University Collection (on display at Israel Museum)',
    summary:
      'An incised Iron Age IIA Philistine pottery sherd excavated from the destruction horizon of ancient Gath bearing two non-Semitic personal names—ALWT and WLT—etymologically cognate with the biblical name "Goliath."',
    biblicalSignificance:
      'Authenticates the historical and linguistic realism of 1 Samuel 17 and 21: far from being a late fictional invention, names sharing the exact Indo-European/Anatolian root of "Goliath" were actively worn by residents of Philistine Gath right at the peak of Gath’s 10th–9th century BC supremacy.',
    keyFindings: [
      'Recovered in 2005 from a securely stratified Iron Age IIA context (c. 950 BC) in the lower city of Tell es-Safi—unanimously identified as Gath of the Philistines, the largest city in the southern Levant during the 10th–9th centuries BC.',
      'Incised in archaic Proto-Canaanite alphabetic script from right to left, the sherd displays two closely related non-Semitic names: ʾlwt (Alwat) and wlt (Wulat)—linguistically cognate with Lydian Alyattes and the biblical Philistine name Golyat (Goliath).',
      'Demonstrates both the Aegean/Anatolian Indo-European heritage of the Philistines and their rapid adoption of the local Canaanite linear alphabet by the 10th century BC.',
      'Subsequent excavations at Tell es-Safi also exposed a massive siege trench and destruction layer dated c. 830 BC—vividly confirming King Hazael of Aram’s capture of Gath recorded in 2 Kings 12:17 (after which Gath ceased to dominate the Pentapolis, explaining its absence from later prophetic lists like Amos 6:2).',
    ],
    scholarlyNote:
      'Excavator Aren Maeir carefully emphasizes that the sherd does NOT refer to the individual biblical giant slain by David (it dates roughly a generation later and served as an ownership inscription on a ceramic bowl). Its true historical weight is onomastic: it proves that "Goliath"-type names were genuine, authentic Philistine names in Gath during the early Iron Age.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: '1-samuel',
        chapter: 17,
        verseStart: 4,
        verseEnd: 7,
        label: '1 Sam 17:4–7',
        note: 'Goliath of Gath emerges as the Philistine champion in the Valley of Elah.',
      },
      {
        bookId: '1-samuel',
        chapter: 21,
        verseStart: 10,
        verseEnd: 15,
        label: '1 Sam 21:10–15',
        note: 'David flees from Saul to King Achish of Gath.',
      },
      {
        bookId: '2-kings',
        chapter: 12,
        verseStart: 17,
        label: '2 Kgs 12:17',
        note: 'King Hazael of Aram besieges and captures Gath, corroborated by Tell es-Safi’s c. 830 BC siege trench.',
      },
    ],
    geoAliases: ['Gath', 'Tell es-Safi', 'Tel Zafit', 'Philistia'],
    confidence: 'strong-consensus',
  },

  // =========================================================================
  // 8. GEZER CALENDAR TABLET
  // =========================================================================
  {
    id: 'gezer-calendar-tablet',
    title: 'The Gezer Calendar Limestone Tablet',
    siteName: 'Tel Gezer',
    modernLocation: 'Ayalon Valley Foothills, Central Israel',
    country: 'Israel',
    lat: 31.8594,
    lng: 34.9192,
    category: 'artifact',
    era: 'old-testament',
    dateCreated: '10th century BC (c. 950–925 BC)',
    yearSort: -950,
    discoveryYear: '1908',
    discoverer: 'Robert Alexander Stewart Macalister (Palestine Exploration Fund)',
    currentLocation: 'Istanbul Archaeology Museums, Turkey (Inv. 2089 T)',
    summary:
      'A pocket-sized 11.1 × 7.2 cm soft limestone plaque incised with seven lines of rhythmic early Hebrew/Canaanite script enumerating the twelve agricultural months of the year—one of the oldest surviving inscriptions from ancient Israel.',
    biblicalSignificance:
      'Illuminates both everyday agrarian life behind Israel’s festival calendar (Exod 23:14–16; Lev 23) and 10th-century BC literacy at Tel Gezer, the strategic royal fortress ceded by an Egyptian pharaoh to King Solomon and rebuilt with a monumental six-chambered gate (1 Kgs 9:15–17).',
    keyFindings: [
      'Lists a complete 12-month farming cycle structured in paired and single months: "Two months of ingathering [olives], two months of sowing, two months of late planting, a month of hoeing flax, a month of barley harvest, a month of harvest and measuring [wheat], two months of vine pruning, a month of summer fruit [figs/grapes]."',
      'Signed vertically along the lower left margin with the scribal name "Abijah" (ʾby)—a classic Yahwistic Hebrew name ("YHWH is my father," cf. 1 Kgs 14:1; 15:1).',
      'A square peg hole cut near the bottom suggests it may have been mounted on a wooden handle as a schoolboy’s memorization slate, a tax-collector’s seasonal chart, or a folk agricultural song.',
      'Re-used limestone surface bearing faint traces of erased earlier writing shows that scribes routinely scraped and recycled soft chalk plaques for practice in 10th-century BC Gezer.',
    ],
    scholarlyNote:
      'Because Macalister’s 1908 excavation did not record fine ceramic stratigraphy, the tablet is dated paleographically to the late 10th century BC. Semitists remain divided over whether its dialect and script are best classified as early Paleo-Hebrew (Aaron Koller, W. F. Albright) or coastal Phoenician/Canaanite (Dennis Pardee), reflecting how closely related those scripts were in the 10th century BC.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: '1-kings',
        chapter: 9,
        verseStart: 15,
        verseEnd: 17,
        label: '1 Kgs 9:15–17',
        note: 'Pharaoh captures Gezer as a wedding dowry for Solomon’s daughter, and Solomon rebuilds the fortress.',
      },
      {
        bookId: 'exodus',
        chapter: 23,
        verseStart: 16,
        label: 'Exod 23:16',
        note: 'Israel’s harvest and ingathering festivals anchored to the exact agricultural seasons listed on the tablet.',
      },
      {
        bookId: 'joshua',
        chapter: 16,
        verseStart: 10,
        label: 'Josh 16:10',
        note: 'Gezer’s strategic Canaanite enclave overlooking the coastal highway to Jerusalem.',
      },
    ],
    geoAliases: ['Gezer', 'Tel Gezer', 'Ayalon'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 9. KING HEZEKIAH ROYAL BULLA
  // =========================================================================
  {
    id: 'king-hezekiah-royal-bulla',
    title: 'Royal Clay Bulla of King Hezekiah of Judah',
    siteName: 'The Ophel Excavations (South of Temple Mount)',
    modernLocation: 'Old City / Ophel Archaeological Park, Jerusalem',
    country: 'Israel',
    lat: 31.7753,
    lng: 35.2362,
    category: 'artifact',
    era: 'old-testament',
    dateCreated: 'c. 715–687 BC (Reign of King Hezekiah)',
    yearSort: -700,
    discoveryYear: '2009 (excavated); 2015 (deciphered & published)',
    discoverer: 'Eilat Mazar (Hebrew University of Jerusalem)',
    currentLocation: 'Israel Museum, Jerusalem',
    summary:
      'An oval 12 × 13 mm fired clay seal impression bearing the Paleo-Hebrew royal inscription "Belonging to Hezekiah, [son of] Ahaz, king of Judah"—the first seal impression of a Judean or Israelite monarch ever recovered in a controlled scientific excavation.',
    biblicalSignificance:
      'Directly links a physical royal administrative document from Jerusalem’s royal quarter to the very hand (or signet ring) of King Hezekiah (2 Kgs 18–20; Prov 25:1), while its distinctive royal iconography vividly illustrates Hezekiah’s shifting religious reforms and geopolitical ties with Egypt.',
    keyFindings: [
      'Recovered through wet-sifting of Iron Age refuse dumped beside the Ophel royal building just 10 meters south of the Temple Mount, alongside 33 other clay bullae bearing impressions of papyrus fibers and string on their reverses.',
      'The crisp two-register Paleo-Hebrew legend reads: lḥzqyhw [bn] ʾḥz mlk yhwdh ("Belonging to Hezekiah [son of] Ahaz, king of Judah").',
      'Its central emblem depicts a two-winged sun disk with downward-pointing wings flanked on each side by an Egyptian ankh (hieroglyph of life)—departing from the four-winged scarab seen on earlier Hezekiah-era seals.',
      'Scholars note that Hezekiah’s shift from a pagan beetle scarab to a protective winged sun disk with life symbols (cf. Mal 4:2’s "sun of righteousness with healing in its wings") may reflect either his religious centralization (2 Kgs 18:4) or his gratitude after recovering from a near-fatal illness (2 Kgs 20:1–11).',
    ],
    scholarlyNote:
      'Several unprovenanced antiquities-market bullae bearing Hezekiah’s name surfaced earlier in the 1990s–2000s, raising perennial authenticity questions. Eilat Mazar’s 2009 Ophel excavation find ended all doubt by establishing an indisputable archaeological provenance for King Hezekiah’s royal signet in situ in Jerusalem.',
    churchIds: ['jerusalem'],
    scriptureRefs: [
      {
        bookId: '2-kings',
        chapter: 18,
        verseStart: 1,
        verseEnd: 5,
        label: '2 Kgs 18:1–5',
        note: 'Accession of Hezekiah son of Ahaz, king of Judah, and his sweeping religious reforms.',
      },
      {
        bookId: '2-kings',
        chapter: 20,
        verseStart: 1,
        verseEnd: 7,
        label: '2 Kgs 20:1–7',
        note: 'Hezekiah’s miraculous healing, often linked to the protective life-symbol iconography on his later royal seal.',
      },
      {
        bookId: 'proverbs',
        chapter: 25,
        verseStart: 1,
        label: 'Prov 25:1',
        note: 'Scribal guild ("the men of Hezekiah king of Judah") actively copying royal literature in Jerusalem.',
      },
    ],
    geoAliases: ['Jerusalem', 'Ophel', 'City of David', 'Zion'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 10. ISAIAH "PROPHET" BULLA (OPHEL)
  // =========================================================================
  {
    id: 'isaiah-prophet-bulla',
    title: 'The Ophel "Isaiah" Clay Bulla',
    siteName: 'The Ophel Excavations (Royal Bakery / Administrative Quarter)',
    modernLocation: 'Ophel Archaeological Park, Jerusalem',
    country: 'Israel',
    lat: 31.775,
    lng: 35.2365,
    category: 'artifact',
    era: 'old-testament',
    dateCreated: 'c. 725–687 BC (Late 8th century BC)',
    yearSort: -700,
    discoveryYear: '2009 (excavated); 2018 (published)',
    discoverer: 'Eilat Mazar (Hebrew University of Jerusalem)',
    currentLocation: 'Hebrew University / Israel Antiquities Authority Collection, Jerusalem',
    summary:
      'A fragmentary 1.1-centimeter Paleo-Hebrew clay seal impression unearthed only three meters from King Hezekiah’s royal bulla in Jerusalem’s Ophel, reading "Belonging to Isaiah [Yesha‘yahu]" above the tantalizing damaged word "nvy[?]."',
    biblicalSignificance:
      'Potentially preserves the first direct archaeological signature of a classical biblical writing prophet—unearthed literally yards away from the seal of King Hezekiah, Isaiah’s closest royal interlocutor throughout 2 Kings 19–20 and Isaiah 36–39.',
    keyFindings: [
      'Excavated from the exact same 8th-century BC Iron Age royal refuse dump in Jerusalem’s Ophel as King Hezekiah’s bulla—lying barely 3 meters (10 feet) away.',
      'The middle register preserves the Paleo-Hebrew personal name lyšʿyh[w] ("Belonging to Yesha‘yahu / Isaiah"), topped by an upper register showing the hind leg of a grazing doe (a classic Judahite blessing motif).',
      'The bottom register clearly reads the three Hebrew letters n-b-y (nun-bet-yod), immediately followed by a broken left edge where one missing letter originally stood.',
      'If the broken edge held the letter aleph (ʾ), the line read nbyʾ ("prophet")—yielding the sensational title "Belonging to Isaiah, prophet"; if no aleph stood there, nby ("Noby") could represent a patronymic surname or hometown (Nob).',
    ],
    scholarlyNote:
      'The identification remains genuinely debated among top Northwest Semitic epigraphers. Eilat Mazar argued that the spatial proximity to Hezekiah’s bulla strongly favors "Isaiah [the] prophet," while epigraphers such as Christopher Rollston and Robert Deutsch point out three cautious caveats: (1) the crucial final aleph is broken off; (2) Hebrew titles on seals normally take the definite article ("the prophet," hnbyʾ), which is absent unless crowded on the previous line; and (3) Yesha‘yahu was a fairly common Judean name, while nby could be a father’s name ("son of Noby") or gentilic ("from Nob").',
    churchIds: ['jerusalem'],
    scriptureRefs: [
      {
        bookId: 'isaiah',
        chapter: 1,
        verseStart: 1,
        label: 'Isa 1:1',
        note: 'Superscription placing Isaiah son of Amoz in Jerusalem under Uzziah, Jotham, Ahaz, and Hezekiah.',
      },
      {
        bookId: 'isaiah',
        chapter: 37,
        verseStart: 1,
        verseEnd: 7,
        label: 'Isa 37:1–7',
        note: 'King Hezekiah consults Isaiah the prophet during Sennacherib’s 701 BC blockade of Jerusalem.',
      },
      {
        bookId: '2-kings',
        chapter: 19,
        verseStart: 2,
        verseEnd: 6,
        label: '2 Kgs 19:2–6',
        note: 'Royal officials dispatched from Hezekiah’s court directly to Isaiah the prophet.',
      },
    ],
    geoAliases: ['Jerusalem', 'Ophel', 'Zion'],
    confidence: 'debated',
  },

  // =========================================================================
  // 11. CITY OF DAVID JEREMIAH-ERA ROYAL BULLAE
  // =========================================================================
  {
    id: 'city-of-david-jeremiah-bullae',
    title: 'City of David Royal Bullae of Jeremiah’s Contemporaries',
    siteName: 'City of David (Area G "House of the Bullae" & Large Stone Structure)',
    modernLocation: 'Silwan / City of David National Park, Jerusalem',
    country: 'Israel',
    lat: 31.7736,
    lng: 35.2358,
    category: 'artifact',
    era: 'old-testament',
    dateCreated: 'c. 605–586 BC (Eve of the Babylonian Destruction)',
    yearSort: -590,
    discoveryYear: '1982 (Gemariah); 2005 (Jehucal); 2008 (Gedaliah)',
    discoverer: 'Yigal Shiloh (1982) & Eilat Mazar (2005, 2008)',
    currentLocation: 'Israel Museum & Israel Antiquities Authority, Jerusalem',
    summary:
      'Three indisputably authentic, scientifically excavated Paleo-Hebrew clay seal impressions from First Temple Jerusalem naming the exact royal officials who stood on opposite sides of the Prophet Jeremiah: Gemariah son of Shaphan, Jehucal son of Shelemiah, and Gedaliah son of Pashhur.',
    biblicalSignificance:
      'Anchors the dramatic courtroom and dungeon chapters of Jeremiah 36–38 in hard Jerusalem bedrock: the very Babylonian fire of 586 BC that destroyed the papyrus scrolls baked these tiny clay seals into permanent ceramic witnesses naming the exact ministers recorded in Jeremiah.',
    keyFindings: [
      'In 1982, Yigal Shiloh excavated 51 charred clay bullae from the burned 586 BC "House of the Bullae" (Area G, City of David), including Bulla #2 reading: "Belonging to Gemaryahu, [son of] Shaphan"—the very scribe whose chamber hosted Baruch’s public reading of Jeremiah’s scroll (Jer 36:10–12)!',
      'In 2005, Eilat Mazar unearthed a crisp clay bulla in the Large Stone Structure reading: "Belonging to Yehukal, son of Shelemyahu, son of Shovi"—the royal emissary sent by King Zedekiah to Jeremiah and later one of Jeremiah’s chief accusers (Jer 37:3; 38:1).',
      'In 2008, just meters away from Jehucal’s bulla in the very same City of David administrative dump, Mazar discovered a second bulla reading: "Belonging to Gedalyahu, son of Pashhur"—the exact colleague named alongside Jehucal in Jeremiah 38:1 who had Jeremiah lowered into the muddy cistern (Jer 38:4–6)!',
      'Together with the provenanced bulla of Azariah son of Hilkiah (priestly family of 1 Chr 6:13), these seals prove that the biographical narratives of Jeremiah preserve authentic First Temple administrative records rather than later fiction.',
    ],
    scholarlyNote:
      'Unlike the famous unprovenanced antiquities-market bullae of "Baruch son of Neriah" and "Jerahmeel the king’s son" (whose authenticity remains contested by some specialists), the three City of David bullae of Gemariah, Jehucal, and Gedaliah came from rigorously controlled Hebrew University excavations in sealed 586 BC strata—leaving zero scholarly doubt about their authenticity.',
    churchIds: ['jerusalem'],
    scriptureRefs: [
      {
        bookId: 'jeremiah',
        chapter: 36,
        verseStart: 10,
        verseEnd: 12,
        label: 'Jer 36:10–12',
        note: 'Baruch reads Jeremiah’s scroll from the chamber of Gemariah son of Shaphan the secretary.',
      },
      {
        bookId: 'jeremiah',
        chapter: 37,
        verseStart: 3,
        label: 'Jer 37:3',
        note: 'King Zedekiah dispatches Jehucal son of Shelemiah to ask Jeremiah to pray for besieged Jerusalem.',
      },
      {
        bookId: 'jeremiah',
        chapter: 38,
        verseStart: 1,
        verseEnd: 6,
        label: 'Jer 38:1–6',
        note: 'Jehucal son of Shelemiah and Gedaliah son of Pashhur accuse Jeremiah and cast him into a cistern.',
      },
    ],
    geoAliases: ['Jerusalem', 'City of David', 'Zion'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 12. TEL ARAD SANCTUARY & "HOUSE OF YHWH" OSTRACON 18
  // =========================================================================
  {
    id: 'tel-arad-house-of-yhwh',
    title: 'Tel Arad Fortress Sanctuary & "House of YHWH" Ostracon 18',
    siteName: 'Tel Arad (Royal Judean Border Citadel)',
    modernLocation: 'Eastern Negev Desert, Southern Israel',
    country: 'Israel',
    lat: 31.2808,
    lng: 35.125,
    category: 'inscription',
    era: 'old-testament',
    dateCreated: 'c. 900–600 BC (Sanctuary Strata XI–VIII; Ostracon 18 c. 600 BC)',
    yearSort: -600,
    discoveryYear: '1962–1967',
    discoverer: 'Yohanan Aharoni (Hebrew University & Tel Aviv University)',
    currentLocation:
      'Israel Museum, Jerusalem (reconstructed Holy of Holies & Ostracon 18); fortress in situ at Tel Arad National Park',
    summary:
      'An Iron Age royal Judean desert fortress preserving the only scientifically excavated Yahwistic temple from the Kingdom of Judah—alongside over 100 Hebrew military ostraca including Ostracon 18’s explicit mention of "the House of YHWH."',
    biblicalSignificance:
      'Offers both the sole unambiguous First Temple-period extra-biblical reference to the Jerusalem Temple ("the House of YHWH") and tangible architectural evidence of the decentralized provincial shrines dismantled during the cultic reforms of Kings Hezekiah and Josiah (2 Kgs 18:4; 23:8).',
    keyFindings: [
      'Arad Ostracon 18—a Paleo-Hebrew ink-on-pottery letter addressed c. 600 BC to garrison commander Eliashib—opens with the blessing "May YHWH ask for your peace" and concludes: "As for the matter you commanded me, it is well; he is staying in the House of YHWH [byt yhwh]" (most widely identified with the Jerusalem Temple).',
      'Inside the northwest corner of the citadel stood an active Judahite sanctuary oriented east–west with an unhewn-stone courtyard altar (matching Exod 20:25’s dimensions of 5 × 5 cubits), a main hall, and a raised Holy of Holies holding two limestone incense altars and standing stones (masseboth).',
      'In the late 8th century BC (Stratum VIII–VII), the temple’s courtyard altar was deliberately covered over and its incense altars and standing stones were reverently laid on their sides and buried under clean earth—a dramatic physical correlate to Hezekiah’s (and/or Josiah’s) centralization of sacrificial worship in Jerusalem.',
      'Chemical residue analysis published in 2020 detected frankincense (imported from Arabia) on the larger Holy of Holies altar and traces of cannabis mixed with animal dung on the smaller altar, illuminating Iron Age cultic incense practices; military ostraca also document wine and bread rations issued to Greek "Kittim" mercenaries and alerts against Edomite raids.',
    ],
    scholarlyNote:
      'While Yohanan Aharoni originally dated the temple’s decommissioning across two stages (Hezekiah removing the altar, Josiah abolishing the whole shrine), later stratigraphic reassessment by Ze’ev Herzog concluded that the entire sanctuary was intentionally buried in a single act at the end of the 8th century BC—strongly favoring King Hezekiah’s reform (2 Kgs 18:4, 22).',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: '1-kings',
        chapter: 8,
        verseStart: 10,
        verseEnd: 13,
        label: '1 Kgs 8:10–13',
        note: 'Dedication of Solomon’s "House of YHWH" in Jerusalem, the title echoed on Arad Ostracon 18.',
      },
      {
        bookId: '2-kings',
        chapter: 18,
        verseStart: 4,
        label: '2 Kgs 18:4',
        note: 'King Hezekiah removes provincial high places and standing stones across Judah.',
      },
      {
        bookId: '2-kings',
        chapter: 23,
        verseStart: 8,
        label: '2 Kgs 23:8',
        note: 'King Josiah centralizes worship in Jerusalem, dismantling shrines from Geba to Beersheba.',
      },
      {
        bookId: 'numbers',
        chapter: 21,
        verseStart: 1,
        label: 'Num 21:1',
        note: 'Arad named as the strategic Negev stronghold guarding Judah’s southern desert frontier.',
      },
    ],
    geoAliases: ['Arad', 'Tel Arad', 'Negev'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 13. SAMARIA IVORY PLAQUES ("AHAB'S IVORY HOUSE")
  // =========================================================================
  {
    id: 'samaria-ivory-plaques',
    title: 'Samaria Carved Ivory Plaques ("The Ivory House")',
    siteName: 'Acropolis Palace of Ancient Samaria (Sebaste)',
    modernLocation: 'Sebastia, Nablus Governorate, West Bank',
    country: 'Palestine / West Bank',
    lat: 32.2764,
    lng: 35.195,
    category: 'artifact',
    era: 'old-testament',
    dateCreated: '9th–8th century BC (Omride & Jehuite Dynasties)',
    yearSort: -850,
    discoveryYear: '1908–1910 & 1931–1935',
    discoverer:
      'George A. Reisner & Clarence S. Fisher (Harvard); J. W. Crowfoot, Kathleen Kenyon & Eleazar Sukenik (Joint Expedition)',
    currentLocation:
      'Rockefeller Archaeological Museum & Israel Museum, Jerusalem; Harvard Museum of the Ancient Near East, Cambridge',
    summary:
      'Over 500 exquisitely carved Phoenician-style elephant- and hippopotamus-ivory furniture inlays inlaid with gold leaf, lapis lazuli, and colored glass unearthed on the royal acropolis of Israel’s northern capital, Samaria.',
    biblicalSignificance:
      'Brings directly to life both 1 Kings 22:39’s record of "the ivory house that Ahab built" and the blazing social-justice indictments of the Prophet Amos against Samaria’s wealthy elites lounging on "beds of ivory" and dwelling in "houses of ivory" (Amos 3:15; 6:4).',
    keyFindings: [
      'Excavated inside the Omride–Jehuite royal acropolis enclosure of Samaria (including the Ostraca House and northern palace debris), the carved plaques originally decorated cedar wall panels, thrones, banquet couches, and cosmetic boxes—just as described in 1 Kings 22:39 and Amos 6:4.',
      'Crafted in lavish Egyptianizing Phoenician royal style—reflecting Ahab’s marriage alliance with Jezebel of Sidon/Tyre (1 Kgs 16:31)—the motifs include winged sphinxes, palmettes, lotus blossoms, crouching lions, the "Woman at the Window," and the infant Egyptian god Horus emerging from a lotus.',
      'Many plaques bear incised Phoenician/Hebrew fitter’s marks (aleph, bet, gimel, dalet) on their backs to guide royal cabinetmakers assembling inlaid furniture panels.',
      'Discovered alongside the famous Samaria Ostraca (63 administrative tax receipts recording deliveries of aged wine and fine olive oil to the royal court), painting a vivid archaeological portrait of the opulent 8th-century BC capital condemned by Amos and Hosea before Assyria’s 722 BC conquest.',
    ],
    scholarlyNote:
      'Because the Samaria ivories were found mainly in secondary fills disturbed by later Hellenistic and Herodian building, archaeologists debate whether most pieces date to Ahab’s 9th-century BC palace (1 Kgs 22:39) or to the booming 8th-century BC reign of Jeroboam II (when Amos preached c. 760 BC)—likely reflecting a multi-generational royal luxury tradition spanning both eras.',
    churchIds: ['samaria-sebaste'],
    scriptureRefs: [
      {
        bookId: '1-kings',
        chapter: 22,
        verseStart: 39,
        label: '1 Kgs 22:39',
        note: 'Royal chronicle summarizing "the ivory house that [Ahab] built" in Samaria.',
      },
      {
        bookId: 'amos',
        chapter: 3,
        verseStart: 15,
        label: 'Amos 3:15',
        note: 'Amos pronounces judgment: "the houses of ivory shall perish" in Samaria.',
      },
      {
        bookId: 'amos',
        chapter: 6,
        verseStart: 4,
        verseEnd: 6,
        label: 'Amos 6:4–6',
        note: 'Prophetic rebuke of Samaria’s elite reclining upon "beds of ivory" while ignoring Israel’s ruin.',
      },
      {
        bookId: 'psalms',
        chapter: 45,
        verseStart: 8,
        label: 'Ps 45:8',
        note: 'Royal wedding psalm celebrating music "from ivory palaces."',
      },
    ],
    geoAliases: ['Samaria', 'Sebaste', 'Sebastia', 'Shomron'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 14. KUNTILLET AJRUD INSCRIPTIONS
  // =========================================================================
  {
    id: 'kuntillet-ajrud-inscriptions',
    title: 'Kuntillet Ajrud Pithos & Plaster Inscriptions ("YHWH of Samaria & Teman")',
    siteName: 'Kuntillet Ajrud (Horvat Teman)',
    modernLocation: 'Northeastern Sinai Desert, Egypt',
    country: 'Egypt',
    lat: 30.1864,
    lng: 34.4281,
    category: 'inscription',
    era: 'old-testament',
    dateCreated: 'c. 830–770 BC (Iron Age IIB)',
    yearSort: -800,
    discoveryYear: '1975–1976',
    discoverer: 'Ze’ev Meshel (Tel Aviv University)',
    currentLocation: 'Israel Museum, Jerusalem (on loan/curation with IAA; Egypt antiquities repatriation accords)',
    summary:
      'A remote Iron Age desert waystation and religious caravanserai on the Sinai trade route that yielded ink inscriptions on giant storage jars (pithoi) and wall plaster invoking blessings "by YHWH of Samaria" and "by YHWH of Teman and his asherah."',
    biblicalSignificance:
      'Provides an unfiltered, astonishing window into popular Iron Age Israelite religion—demonstrating why the Hebrew prophets (Hosea, Amos, Elijah, Isaiah) waged such a relentless battle against regional syncretism and Asherah cult symbols (1 Kgs 16:33; 2 Kgs 23:4–7; Hos 2).',
    keyFindings: [
      'Located 50 km south of Kadesh-barnea along the desert road from Gaza to the Gulf of Aqaba, the fortified hilltop complex (Building A) served Northern Kingdom Israelite merchants and travelers during the early 8th century BC.',
      'Pithos A bears a Hebrew blessing inscription in red ink: "I have blessed you by YHWH of Samaria [lyhwh šmrn] and by his asherah [wlʾšrth]," written above painted drawings of a cow suckling a calf, a lyre player, and two Egyptian-style Bes figures.',
      'Pithos B and wall plaster fragments preserve matching blessings invoking "YHWH of Teman [southern desert] and his asherah" alongside a dramatic theophany poem describing mountains melting when El/YHWH shines forth—closely echoing Habakkuk 3:3 ("God came from Teman") and Judges 5:4–5!',
      'Demonstrates widespread literacy among Iron Age caravan officials and scribes, combining Phoenician script on wall plaster with Paleo-Hebrew script on pottery jars.',
    ],
    scholarlyNote:
      'Few discoveries in biblical archaeology have sparked livelier debate than the phrase "wlʾšrth" ("and his asherah"). Because standard biblical Hebrew grammar does not attach possessive suffixes ("his") to personal proper names, many leading scholars (Ziony Zevit, John Day, Mark S. Smith, William Dever) debate whether "his asherah" designates a sacred wooden cult object/stylized tree symbolizing YHWH’s presence (Deut 16:21) or reflects popular Israelite syncretism venerating the Canaanite goddess Asherah as YHWH’s consort—precisely the unorthodox practice repeatedly denounced by the biblical prophets.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: '1-kings',
        chapter: 16,
        verseStart: 32,
        verseEnd: 33,
        label: '1 Kgs 16:32–33',
        note: 'Erection of an Asherah cult symbol in Samaria, highlighting the syncretistic backdrop of the Northern Kingdom.',
      },
      {
        bookId: 'habakkuk',
        chapter: 3,
        verseStart: 3,
        verseEnd: 6,
        label: 'Hab 3:3–6',
        note: 'Ancient poetic theophany declaring "God came from Teman," closely mirrored in Kuntillet Ajrud’s plaster poem.',
      },
      {
        bookId: 'deuteronomy',
        chapter: 16,
        verseStart: 21,
        label: 'Deut 16:21',
        note: 'Biblical prohibition against planting any wooden Asherah beside the altar of YHWH.',
      },
      {
        bookId: 'hosea',
        chapter: 2,
        verseStart: 8,
        verseEnd: 13,
        label: 'Hos 2:8–13',
        note: 'Hosea’s 8th-century BC polemic against Israel’s syncretistic devotion in Samaria.',
      },
    ],
    geoAliases: ['Kuntillet Ajrud', 'Teman', 'Sinai', 'Kadesh-barnea', 'Samaria'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 15. JEHOIACHIN'S RATIONS TABLETS (BABYLON)
  // =========================================================================
  {
    id: 'jehoiachin-rations-tablets',
    title: 'Jehoiachin’s Rations Tablets (Neo-Babylonian Royal Archives)',
    siteName: 'Vaulted Storerooms near the Ishtar Gate, Ancient Babylon',
    modernLocation: 'Hillah, Babil Governorate, Iraq',
    country: 'Iraq',
    lat: 32.5439,
    lng: 44.4232,
    category: 'artifact',
    era: 'old-testament',
    dateCreated: '592 BC (Year 13 of Nebuchadnezzar II; corpus c. 595–570 BC)',
    yearSort: -592,
    discoveryYear: '1899–1917 (excavated); 1939 (published by Ernst Weidner)',
    discoverer: 'Robert Koldewey (Deutsche Orient-Gesellschaft); deciphered by Ernst F. Weidner',
    currentLocation: 'Vorderasiatisches Museum, Pergamonmuseum, Berlin (VAT 16283 / 16378; Babylon 28122, 28178, 28186, 28232)',
    summary:
      'Four Neo-Babylonian Akkadian cuneiform administrative tablets excavated from Nebuchadnezzar II’s palace storerooms in Babylon explicitly recording regular sesame-oil rations issued to "Yaukin, king of the land of Judah" and his five sons.',
    biblicalSignificance:
      'Provides astonishing bureaucratic corroboration of the closing scene of 2 Kings 25:27–30 and Jeremiah 52:31–34—proving that Babylon’s royal chancery continued recognizing captive King Jehoiachin as "king of Judah" in exile while sustaining his household directly from the imperial commissary.',
    keyFindings: [
      'Found among nearly 300 administrative ration tablets in subterranean vaulted rooms adjacent to Babylon’s Ishtar Gate (once misidentified by Koldewey as the foundations of the Hanging Gardens).',
      'Tablet Babylon 28178 (dated to Nebuchadnezzar’s 13th year, 592/591 BC) explicitly allocates "10 sila [~10 liters] of sesame oil to Ia-ʾ-ú-kin, king of the land of Ia-a-hu-du [Judah], 2½ sila to the five sons of the king of Judah, and 4 sila to eight Judean men."',
      'Other tablets in the Weidner group name the royal caretaker Qana’ama (Kenaiah) tending Jehoiachin’s five young princes alongside exiled royal hostages and skilled artisans from Tyre, Byblos, Ashkelon, Egypt, Lydia, Elam, and Media.',
      'Confirms why Ezekiel dates every prophecy by "the year of King Jehoiachin’s exile" (Ezek 1:2): even while Zedekiah ruled as Babylonian vassal in Jerusalem, both exiled Judeans and Nebuchadnezzar’s own palace bureaucrats still called Jehoiachin "king of Judah."',
    ],
    scholarlyNote:
      'The dated tablets come from Nebuchadnezzar II’s reign (592 BC), thirty years before Nebuchadnezzar’s successor Amel-Marduk (biblical Evil-Merodach) further elevated Jehoiachin’s status in 561 BC (2 Kgs 25:27)—demonstrating that Jehoiachin’s royal pension in Babylon began early in his captivity and was later enhanced with a seat at the king’s table.',
    churchIds: ['babylon-diaspora'],
    scriptureRefs: [
      {
        bookId: '2-kings',
        chapter: 25,
        verseStart: 27,
        verseEnd: 30,
        label: '2 Kgs 25:27–30',
        note: 'Exiled King Jehoiachin receives a regular royal allowance in Babylon for all the days of his life.',
      },
      {
        bookId: 'jeremiah',
        chapter: 52,
        verseStart: 31,
        verseEnd: 34,
        label: 'Jer 52:31–34',
        note: 'Parallel report of Jehoiachin’s dignified upkeep at the Babylonian royal court.',
      },
      {
        bookId: '1-chronicles',
        chapter: 3,
        verseStart: 17,
        verseEnd: 18,
        label: '1 Chr 3:17–18',
        note: 'Genealogy listing the sons of captive King Jeconiah (Jehoiachin) in Babylon.',
      },
      {
        bookId: 'ezekiel',
        chapter: 1,
        verseStart: 2,
        label: 'Ezek 1:2',
        note: 'Ezekiel anchors exilic chronology to the deportation year of King Jehoiachin.',
      },
    ],
    geoAliases: ['Babylon', 'Hillah', 'Ishtar Gate', 'Judah'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 16. BABYLONIAN CHRONICLE (NEBUCHADNEZZAR'S 597 BC CAPTURE OF JERUSALEM)
  // =========================================================================
  {
    id: 'babylonian-chronicle-jerusalem-597',
    title: 'Babylonian Chronicle (Nebuchadnezzar’s 597 BC Capture of Jerusalem)',
    siteName: 'Ancient Babylon (Babylonian Royal Chronicle Series, ABC 5)',
    modernLocation: 'Hillah, Babil Governorate, Iraq',
    country: 'Iraq',
    lat: 32.5418,
    lng: 44.4206,
    category: 'artifact',
    era: 'old-testament',
    dateCreated: 'c. 595–550 BC (recording events of 605–595 BC)',
    yearSort: -597,
    discoveryYear: '1896 (acquired by British Museum); 1956 (published by D. J. Wiseman)',
    discoverer: 'British Museum acquisition; edited & translated by Donald J. Wiseman',
    currentLocation: 'British Museum, London (BM 21946 / Reg. 1896,0409.51)',
    summary:
      'An 8.2 × 6.2 cm Neo-Babylonian cuneiform clay chronicle tablet recording the exact calendar date—2 Adar, Year 7 of Nebuchadnezzar II (March 16, 597 BC)—when Babylon captured Jerusalem, deposed King Jehoiachin, and installed Zedekiah.',
    biblicalSignificance:
      'Supplies the single most precise exact day-date in all of Old Testament history (March 16, 597 BC), independently corroborating 2 Kings 24:10–17, the Battle of Carchemish (Jer 46:2), and the exact deportation that carried Ezekiel and the Jerusalem elite into Babylonia.',
    keyFindings: [
      'Reverse lines 11–13 state with matter-of-fact archival precision: "In the seventh year, in the month of Kislev, the king of Akkad mustered his army and marched to Hattu [Syria-Palestine]. He encamped against the city of Judah [āl Ia-a-hu-du, Jerusalem] and on the second day of the month of Adar he captured the city and seized its king."',
      'Continues: "A king of his own choice he appointed in the city, and taking its heavy tribute he brought it back to Babylon"—matching 2 Kings 24:13–17’s deposition of Jehoiachin, plundering of Temple treasures, and appointment of Mattaniah/Zedekiah.',
      'The obverse also records Nebuchadnezzar’s decisive defeat of Pharaoh Neco II’s Egyptian army at the Battle of Carchemish in May/June 605 BC—directly synchronizing with Jeremiah 46:2 and Daniel 1:1.',
      'Because Babylonian astronomical calendars convert precisely into the Julian calendar, 2 Adar in Nebuchadnezzar’s 7th regnal year fixes Jerusalem’s first surrender to March 15/16, 597 BC, anchoring the entire final decade before Jerusalem’s 586 BC destruction.',
    ],
    scholarlyNote:
      'Notice the tiny one-year apparent difference between BM 21946 ("7th year of Nebuchadnezzar") and 2 Kings 24:12 ("8th year"): Jeremiah 52:28 agrees verbatim with the Babylonian tablet’s "7th year," and chronologists (Edwin Thiele, D. J. Wiseman) explain the difference seamlessly by Judah’s autumn Tishri calendar and non-accession-year counting versus Babylon’s spring Nisan accession-year system.',
    churchIds: ['babylon-diaspora'],
    scriptureRefs: [
      {
        bookId: '2-kings',
        chapter: 24,
        verseStart: 10,
        verseEnd: 17,
        label: '2 Kgs 24:10–17',
        note: 'Nebuchadnezzar besieges Jerusalem, takes King Jehoiachin and tribute to Babylon, and installs Zedekiah.',
      },
      {
        bookId: 'jeremiah',
        chapter: 46,
        verseStart: 2,
        label: 'Jer 46:2',
        note: 'Nebuchadnezzar’s decisive victory over Pharaoh Neco at Carchemish in 605 BC, recorded on the obverse of BM 21946.',
      },
      {
        bookId: 'jeremiah',
        chapter: 52,
        verseStart: 28,
        label: 'Jer 52:28',
        note: 'Dates the deportation to Nebuchadnezzar’s "seventh year," matching the Babylonian Chronicle’s exact regnal year.',
      },
      {
        bookId: 'ezekiel',
        chapter: 1,
        verseStart: 1,
        verseEnd: 3,
        label: 'Ezek 1:1–3',
        note: 'Ezekiel’s ministry among the exiles deported from Jerusalem in 597 BC.',
      },
    ],
    geoAliases: ['Babylon', 'Jerusalem', 'Carchemish', 'Judah'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 17. NABONIDUS CYLINDER FROM UR (BELSHAZZAR)
  // =========================================================================
  {
    id: 'nabonidus-cylinder-belshazzar',
    title: 'Nabonidus Foundation Cylinder from Ur (Prayer for Belshazzar)',
    siteName: 'Great Ziggurat of Ur (E-lugal-galga-sisa)',
    modernLocation: 'Tell el-Muqayyar, near Nasiriyah, Southern Iraq',
    country: 'Iraq',
    lat: 30.9622,
    lng: 46.1044,
    category: 'artifact',
    era: 'old-testament',
    dateCreated: 'c. 543–540 BC (Late Reign of King Nabonidus)',
    yearSort: -540,
    discoveryYear: '1854',
    discoverer: 'John George Taylor (British Vice-Consul at Basra)',
    currentLocation: 'British Museum, London (BM 91125–91128 / WA 91128 / K.1692)',
    summary:
      'Four near-identical baked-clay foundation cylinders buried in the four corners of Ur’s restored ziggurat by Babylon’s last king, Nabonidus, concluding with an Akkadian prayer for his eldest son and co-regent, Belshazzar.',
    biblicalSignificance:
      'Dramatically resolved one of 19th-century biblical criticism’s sharpest historical mysteries: classical Greek historians knew only King Nabonidus, dismissing Daniel 5’s "King Belshazzar" as a legend—until Taylor’s 1854 cylinders proved Belshazzar was Nabonidus’s actual eldest son and Babylonian co-ruler.',
    keyFindings: [
      'Excavated by J. G. Taylor in 1854 from the four upper corner foundation chambers of the Ziggurat of the moon-god Sin at Ur, identifying the mound once and for all as ancient Ur.',
      'Column II concludes with Nabonidus’s heartfelt invocation: "And as for Belshazzar [Bēl-šarra-uṣur], the eldest son—my own offspring—place reverence for your great godhead in his heart; may he not commit cultic sin, and may he be sated with fullness of life."',
      'Combined with the Verse Account of Nabonidus and the Nabonidus Chronicle, cuneiform records explain why Nabonidus resided ten years in the Arabian desert oasis of Tayma while "entrusting the kingship" of Babylon to Crown Prince Belshazzar.',
      'Brilliantly illuminates an otherwise enigmatic detail in Daniel 5:7, 16, 29: Belshazzar promises Daniel the rank of "THIRD ruler in the kingdom"—not second—because Nabonidus remained first king in title while Belshazzar himself held second place!',
    ],
    scholarlyNote:
      'Historians also note genuine historical tensions between cuneiform texts and Daniel 5: officially Belshazzar held the title "crown prince" (mār šarri) rather than full king (though legal oaths were sworn jointly by Nabonidus and Belshazzar), and he was the son of Nabonidus rather than literally the biological son of Nebuchadnezzar (Aramaic bar/"son" in Dan 5:2, 11 is commonly explained as royal "successor/predecessor" or maternal descent through a daughter of Nebuchadnezzar).',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: 'daniel',
        chapter: 5,
        verseStart: 1,
        verseEnd: 7,
        label: 'Dan 5:1–7',
        note: 'Belshazzar hosts his final banquet in Babylon and offers Daniel the position of "third ruler in the kingdom."',
      },
      {
        bookId: 'daniel',
        chapter: 5,
        verseStart: 29,
        verseEnd: 30,
        label: 'Dan 5:29–30',
        note: 'Daniel is proclaimed third ruler on the very night Babylon falls and Belshazzar is slain.',
      },
      {
        bookId: 'daniel',
        chapter: 8,
        verseStart: 1,
        label: 'Dan 8:1',
        note: 'Daniel dates a prophetic vision to "the third year of the reign of King Belshazzar."',
      },
    ],
    geoAliases: ['Ur', 'Tell el-Muqayyar', 'Babylon', 'Tayma'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 18. ELEPHANTINE ARAMAIC PAPYRI (SANBALLAT & PASSOVER)
  // =========================================================================
  {
    id: 'elephantine-papyri-sanballat',
    title: 'Elephantine Aramaic Papyri (Sanballat, Passover & Jewish Garrison Temple)',
    siteName: 'Elephantine Island (Yeb Fortress)',
    modernLocation: 'Aswan, Upper Egypt',
    country: 'Egypt',
    lat: 24.085,
    lng: 32.8861,
    category: 'manuscript',
    era: 'old-testament',
    dateCreated: '495–399 BC (Petition to Jerusalem & Samaria dated 407 BC)',
    yearSort: -407,
    discoveryYear: '1893 (Wilbour); 1906–1908 (Rubensohn & Zucker)',
    discoverer: 'Charles Edwin Wilbour; Otto Rubensohn & Friedrich Zucker (German Papyrus Expedition)',
    currentLocation:
      'Ägyptisches Museum (Neues Museum), Berlin (P. 13495); Brooklyn Museum, New York; Bodleian Library, Oxford; Egyptian Museum, Cairo',
    summary:
      'Hundreds of remarkably preserved 5th-century BC Imperial Aramaic papyri and ostraca from a Jewish military garrison on Egypt’s southern Nile border—naming Persian governor Bagohi of Judah, High Priest Johanan of Jerusalem, and the sons of Sanballat, governor of Samaria.',
    biblicalSignificance:
      'Independently confirms the exact historical world, Imperial Aramaic chancery language, and named political leadership of Ezra and Nehemiah (Neh 2:10; 12:22; 13:28), while revealing a fascinating diaspora Jewish community that worshipped YHW in its own Nile island temple and kept Passover.',
    keyFindings: [
      'The famous 407 BC Petition to Bagohi (TAD A4.7 / Berlin P. 13495) begs the Persian governor of Judah for permission to rebuild Elephantine’s Temple of YHW after Egyptian priests of Khnum destroyed it in 410 BC.',
      'Explicitly mentions writing earlier to "Jehohanan the High Priest and his colleagues the priests in Jerusalem" (cf. Neh 12:22–23) and concurrently sending a parallel petition to "Delaiah and Shelemiah, sons of Sanballat, governor of Samaria"—directly confirming Nehemiah’s famous rival Sanballat (Neh 2:10; 4:1; 13:28)!',
      'The "Passover Papyrus" of 419 BC (TAD A4.1) relays an official Persian-authorized directive from Hananiah instructing the Jewish garrison to observe the Festival of Unleavened Bread from the 15th to the 21st of Nisan, abstaining from leaven and fermented drink (cf. Exod 12:15–20).',
      'Written in the exact official Imperial Aramaic script and diplomatic formula used in the Aramaic decrees of Ezra 4–7—demonstrating the authentic 5th-century BC chancery pedigree of Ezra’s Persian letters.',
    ],
    scholarlyNote:
      'The Elephantine archive also reveals striking religious diversity in the early Persian diaspora: despite corresponding respectfully with Jerusalem’s High Priest, the Elephantine Jews maintained their own sacrificial temple outside Jerusalem (apparently founded before Cambyses’ 525 BC invasion) and even recorded oaths or temple-fund donations mentioning minor associate deities alongside YHW, prompting Jerusalem’s leaders to reply cautiously permitting meal and incense offerings only—not animal sacrifices.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: 'nehemiah',
        chapter: 2,
        verseStart: 10,
        label: 'Neh 2:10',
        note: 'Sanballat the Horonite opposes Nehemiah’s rebuilding of Jerusalem’s walls.',
      },
      {
        bookId: 'nehemiah',
        chapter: 12,
        verseStart: 22,
        label: 'Neh 12:22',
        note: 'High Priest Johanan (Jehohanan) in Jerusalem, named verbatim in the 407 BC Elephantine petition.',
      },
      {
        bookId: 'nehemiah',
        chapter: 13,
        verseStart: 28,
        label: 'Neh 13:28',
        note: 'Marriage alliance linking the Jerusalem high-priestly family with Sanballat, governor of Samaria.',
      },
      {
        bookId: 'ezra',
        chapter: 7,
        verseStart: 12,
        verseEnd: 26,
        label: 'Ezra 7:12–26',
        note: 'Imperial Aramaic Persian royal rescript mirroring the diplomatic style of the Elephantine correspondence.',
      },
    ],
    geoAliases: ['Elephantine', 'Syene', 'Aswan', 'Samaria', 'Jerusalem'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 19. ROYAL PALACE OF DARIUS I & XERXES AT SUSA
  // =========================================================================
  {
    id: 'susa-palace-darius-xerxes',
    title: 'Achaemenid Royal Palace & Apadana of Darius I and Xerxes at Susa',
    siteName: 'Apadana Mound, Ancient Susa (Shushan)',
    modernLocation: 'Shush, Khuzestan Province, Southwestern Iran',
    country: 'Iran',
    lat: 32.1922,
    lng: 48.2489,
    category: 'excavation',
    era: 'old-testament',
    dateCreated: '522–465 BC (Darius I & Xerxes I / Ahasuerus)',
    yearSort: -515,
    discoveryYear: '1851 (Loftus); 1884–1886 (Dieulafoy); 1897–1979 (French Archaeological Delegation)',
    discoverer: 'William Kennett Loftus; Marcel & Jane Dieulafoy; Jacques de Morgan; Jean Perrot',
    currentLocation:
      'In situ, Susa UNESCO World Heritage Site, Iran; Frieze of Archers & Bull Capitals in Musée du Louvre, Paris',
    summary:
      'The glittering Persian winter citadel, 36-columned Apadana audience hall, monumental gatehouse, and multi-courtyard residential palace built by Darius I and completed by Xerxes I—the exact architectural stage of the Book of Esther and Nehemiah 1:1.',
    biblicalSignificance:
      'Confirms the extraordinary architectural accuracy of Esther 1–8: French excavations exposed the exact progression of outer court, inner court, royal gatehouse, paved marble-and-porphyry garden court, and private residential halls described in Esther’s royal banquet and court-protocol scenes.',
    keyFindings: [
      'Darius I’s famous multilingual Foundation Charter (DSf) boasts of bringing Lebanese cedar via Babylon, Ionian and Sardian stonecutters, Babylonian brickmakers, and Egyptian goldsmiths to construct his raised 12-hectare palace terrace—matching the cosmopolitan empire of "127 provinces from India to Cush" (Esth 1:1).',
      'Excavators uncovered the immense 109 × 109 m Apadana throne hall supported by 36 towering stone columns topped with double-bull capitals, alongside the famous polychrome glazed-brick "Frieze of Archers" (the Persian Immortals) now displayed in the Louvre.',
      'Jean Perrot’s excavations exposed the precise layout named in Esther: the monumental "King’s Gate" (Esth 2:19; 4:2) controlling access to the acropolis, the outer courtyard (Esth 6:4), the inner courtyard directly facing the king’s throne room (Esth 5:1), and the paved courtyard garden (Esth 1:5–6).',
      'Susa also served as the winter capital where Nehemiah served as royal cupbearer to Artaxerxes I (Neh 1:1) and the setting of Daniel’s vision beside the Ulai canal (Dan 8:2), while the Acropolis mound yielded the world-famous Code of Hammurabi stele (brought as Elamite war booty).',
    ],
    scholarlyNote:
      'While historians widely recognize Esther as a literary masterpiece containing heightened court satire and do not find a Persian queen named Esther/Hadassah in surviving Greek histories (Herodotus names Xerxes’ queen Amestris), archaeologists universally remark on the author’s intimate firsthand knowledge of Achaemenid Susa’s physical layout, Persian loanwords, and royal protocol.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: 'esther',
        chapter: 1,
        verseStart: 2,
        verseEnd: 6,
        label: 'Esth 1:2–6',
        note: 'King Ahasuerus (Xerxes I) holds a lavish banquet in the garden court of the citadel of Susa.',
      },
      {
        bookId: 'esther',
        chapter: 5,
        verseStart: 1,
        verseEnd: 2,
        label: 'Esth 5:1–2',
        note: 'Esther stands in the inner court directly opposite the king’s throne hall inside the Susa palace.',
      },
      {
        bookId: 'nehemiah',
        chapter: 1,
        verseStart: 1,
        label: 'Neh 1:1',
        note: 'Nehemiah receives news of Jerusalem’s ruined walls while serving in "Susa the citadel."',
      },
      {
        bookId: 'daniel',
        chapter: 8,
        verseStart: 2,
        label: 'Dan 8:2',
        note: 'Daniel’s vision set in "Susa the citadel, which is in the province of Elam," beside the Ulai canal.',
      },
    ],
    geoAliases: ['Susa', 'Shushan', 'Elam', 'Shush'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 20. TEL SHILOH (PRE-MONARCHIC SANCTUARY EXCAVATIONS)
  // =========================================================================
  {
    id: 'shiloh-tabernacle-excavations',
    title: 'Tel Shiloh (Israel’s Pre-Monarchic Central Sanctuary)',
    siteName: 'Tel Shiloh (Khirbet Seilun)',
    modernLocation: 'Central Ephraim Highlands, ~30 km north of Jerusalem, West Bank',
    country: 'Palestine / West Bank',
    lat: 32.0557,
    lng: 35.2895,
    category: 'excavation',
    era: 'old-testament',
    dateCreated: 'Middle Bronze Age (c. 1650 BC) – Iron Age I (c. 1200–1050 BC)',
    yearSort: -1150,
    discoveryYear: '1922–1932 (Danish); 1981–1984 (Finkelstein); 2017–present (ABR)',
    discoverer: 'Hans Kjær & Aage Schmidt; Israel Finkelstein (Bar-Ilan Univ.); Scott Stripling (ABR)',
    currentLocation: 'In situ, Ancient Shiloh Archaeological Park; finds in Israel Museum & IAA',
    summary:
      'Israel’s central highland tribal sanctuary where the Tabernacle and Ark of the Covenant stood throughout the Judges era—excavated to reveal massive Iron Age I public storage complexes, sacrificial bone favissae, and a violent c. 1050 BC fiery destruction.',
    biblicalSignificance:
      'Dramatically converges with Joshua 18:1, 1 Samuel 1–4, Psalm 78:60, and Jeremiah 7:12: Shiloh was NOT an ordinary domestic farming village, but a major regional cultic pilgrimage center destroyed in a sudden mid-11th century BC conflagration matching the aftermath of the Philistine victory at Aphek/Ebenezer.',
    keyFindings: [
      'Israel Finkelstein’s 1981–1984 excavations exposed Area C’s monumental two-story pillared public storehouses packed with dozens of huge Iron Age I collared-rim storage pithoi—far exceeding domestic needs and best explained as tithe and offering storerooms serving a central sanctuary.',
      'Deep favissae (sacred disposal pits) yielded massive deposits of cultic pottery bowls and animal bones overwhelmingly belonging to biblical sacrificial species (sheep, goats, cattle)—with zero pig bones and recent bone-deposit analyses documenting a striking predominance of right-side forelimbs (cf. Lev 7:32, the priest’s portion!).',
      'A fierce, site-wide destruction layer of charred beams, melted mudbrick, and smashed storage jars ended Iron Age I Shiloh around 1050 BC, leaving the site largely abandoned for centuries—directly echoing Jeremiah’s chilling warning: "Go now to my place that was in Shiloh... and see what I did to it" (Jer 7:12).',
      'Four-horned stone altar fragments, ceramic pomegranates, and Egyptian scarabs further attest Shiloh’s long cultic continuity from the Middle Bronze Age rampart sanctuary into early Israel’s tribal center.',
    ],
    scholarlyNote:
      'Because the biblical Tabernacle was a portable tent structure and Shiloh’s summit was heavily eroded down to bedrock by Byzantine churches and later terracing, archaeologists cannot identify a surviving Tabernacle foundation footprint with certainty. Excavators debate whether the sanctuary stood on the eroded summit (Finkelstein) or on the flat northern plateau (where ABR excavations since 2017 have investigated a monumental east–west wall structure).',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: 'joshua',
        chapter: 18,
        verseStart: 1,
        label: 'Josh 18:1',
        note: 'The whole congregation of Israel assembles at Shiloh and sets up the Tent of Meeting there.',
      },
      {
        bookId: 'judges',
        chapter: 21,
        verseStart: 19,
        label: 'Judg 21:19',
        note: 'Precise geographic directions placing Shiloh north of Bethel and east of the highway to Shechem.',
      },
      {
        bookId: '1-samuel',
        chapter: 1,
        verseStart: 3,
        verseEnd: 9,
        label: '1 Sam 1:3–9',
        note: 'Elkanah and Hannah make annual sacrificial pilgrimage to the house of YHWH at Shiloh under Eli.',
      },
      {
        bookId: 'jeremiah',
        chapter: 7,
        verseStart: 12,
        verseEnd: 14,
        label: 'Jer 7:12–14',
        note: 'Jeremiah points to ruined Shiloh as proof that even God’s chosen sanctuary is not immune to judgment.',
      },
    ],
    geoAliases: ['Shiloh', 'Tel Shiloh', 'Khirbet Seilun', 'Ephraim'],
    confidence: 'strong-consensus',
  },

  // =========================================================================
  // 21. SERABIT EL-KHADIM PROTO-SINAITIC INSCRIPTIONS
  // =========================================================================
  {
    id: 'serabit-el-khadim-proto-sinaitic',
    title: 'Serabit el-Khadim Proto-Sinaitic Inscriptions (Birth of the Alphabet)',
    siteName: 'Temple of Hathor & Turquoise Mines, Serabit el-Khadim',
    modernLocation: 'Southwestern Sinai Peninsula, Egypt',
    country: 'Egypt',
    lat: 29.0367,
    lng: 33.4594,
    category: 'inscription',
    era: 'old-testament',
    dateCreated: 'c. 1850–1500 BC (Middle to Early Late Bronze Age)',
    yearSort: -1650,
    discoveryYear: '1904–1905',
    discoverer: 'Sir William Matthew Flinders Petrie & Hilda Petrie',
    currentLocation:
      'In situ rock faces in Sinai; inscribed sandstone sphinx (EA 41748) in British Museum; statues & plaques in Egyptian Museum, Cairo & Harvard Museum of the Ancient Near East',
    summary:
      'Roughly forty sandstone rock carvings and votive inscriptions left by Semitic turquoise miners in Egypt’s Sinai plateau—preserving the world’s earliest known alphabetic script, ancestral to Paleo-Hebrew, Phoenician, Greek, and Latin.',
    biblicalSignificance:
      'Demonstrates that West Semitic speakers working inside Egypt and the Sinai Peninsula already possessed a compact, easy-to-learn consonantal alphabet centuries before the Exodus—illuminating the exact linguistic matrix in which early Hebrew Scripture could be written down without Egyptian royal scribes.',
    keyFindings: [
      'In 1905, Hilda and Flinders Petrie noticed enigmatic pictographic signs—far too few to be Egyptian hieroglyphs—scratched inside turquoise mine galleries and on a small red-sandstone sphinx dedicated at the Sinai Temple of Hathor ("Lady of Turquoise").',
      'In 1916, Egyptologist Sir Alan Gardiner cracked the script using the acrophonic principle: Semitic workers adapted Egyptian hieroglyphic pictures to represent the FIRST consonant of the Semitic word for each object—an ox-head (ʾalpu) became Aleph (A), a house (baytu) became Bet (B), water (maymu) became Mem (M), and an eye (ʿaynu) became Ayin (O).',
      'Gardiner identified the recurring four-letter cluster l-b-ʿ-l-t ("to the Lady / Ba‘alat"), matching the bilingual Egyptian dedication "beloved of Hathor" on the British Museum sphinx (Sinai 345), proving the inscriptions were written in an early Canaanite/Northwest Semitic tongue.',
      'Along with the even earlier Wadi el-Hol graffiti in Upper Egypt (c. 1850 BC), Serabit el-Khadim proves the alphabet was invented by Semitic speakers interacting with Egyptian culture in the Middle Bronze Age—the very horizon of Joseph and Israel’s sojourn in Egypt.',
    ],
    scholarlyNote:
      'Scholars remain divided on the exact dating of the Serabit el-Khadim corpus: Orly Goldwasser and Gordon Hamilton place the invention of the Proto-Sinaitic alphabet in the Middle Kingdom (12th Dynasty, c. 1850–1800 BC), whereas William F. Albright and Benjamin Sass favor the early New Kingdom (18th Dynasty, c. 1550–1500 BC). Note also that sensational popular claims claiming to read "Moses" directly in Sinai inscriptions are rejected by mainstream Semitic epigraphers.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: 'exodus',
        chapter: 17,
        verseStart: 14,
        label: 'Exod 17:14',
        note: 'Earliest biblical command to Moses in the Sinai wilderness: "Write this as a memorial in a book."',
      },
      {
        bookId: 'exodus',
        chapter: 24,
        verseStart: 4,
        label: 'Exod 24:4',
        note: 'Moses writes down all the words of the LORD in the Sinai desert.',
      },
      {
        bookId: 'numbers',
        chapter: 33,
        verseStart: 2,
        label: 'Num 33:2',
        note: 'Written itinerary of Israel’s encampments across the Sinai Peninsula.',
      },
    ],
    geoAliases: ['Serabit el-Khadim', 'Sinai', 'Dophkah', 'Wilderness of Sin'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 22. AMARNA LETTERS (LATE BRONZE AGE CANAAN & JERUSALEM)
  // =========================================================================
  {
    id: 'amarna-letters-canaan',
    title: 'The Amarna Letters (Canaanite Diplomatic Archive & Jerusalem’s Abdi-Heba)',
    siteName: 'Tell el-Amarna (Ancient Akhetaten)',
    modernLocation: 'Minya Governorate, Middle Egypt',
    country: 'Egypt',
    lat: 27.6617,
    lng: 30.9056,
    category: 'manuscript',
    era: 'old-testament',
    dateCreated: 'c. 1360–1332 BC (Reigns of Amenhotep III & Akhenaten)',
    yearSort: -1350,
    discoveryYear: '1887 (local discovery); 1891–1892 (Petrie)',
    discoverer: 'Local villagers of Amarna; Flinders Petrie; Deutsche Orient-Gesellschaft',
    currentLocation:
      'Vorderasiatisches Museum, Berlin (203 tablets); British Museum, London (95 tablets); Egyptian Museum, Cairo (49 tablets); Musée du Louvre, Paris (7 tablets)',
    summary:
      'An international royal archive of 382 cuneiform clay tablets—mostly diplomatic letters written in Babylonian Akkadian from Canaanite vassal kings of Jerusalem, Shechem, Gezer, Megiddo, Hazor, and Lachish to Pharaoh Akhenaten—pleading for Egyptian aid against warring rivals and the turbulent Habiru.',
    biblicalSignificance:
      'Delivers an extraordinary first-hand snapshot of Late Bronze Age Canaan just prior to (or intersecting with) Israel’s emergence: every major Canaanite city-state of Joshua 10–12 (Jerusalem, Lachish, Gezer, Megiddo, Hazor, Shechem) appears as a real, politically fractured Egyptian vassal kingdom.',
    keyFindings: [
      'Six dramatic clay letters (EA 285–290) were written by Abdi-Heba, ruler of Urusalim (Jerusalem)—the oldest surviving letters ever sent from Jerusalem—imploring Pharaoh: "The Habiru are plundering all the lands of the king... if there are no archers this year, all the lands of the king my lord will be lost!"',
      'Letters from Labayu of Shechem, Milkilu of Gezer, Biridiya of Megiddo, Abdi-Tirshi of Hazor, and Zimreddi of Lachish paint a vivid picture of rival Canaanite city-state coalitions attacking one another across the central hill country—strikingly resembling the fragmented geopolitics of Joshua 10–11 and Judges 1.',
      'Written in "Canaano-Akkadian"—Babylonian diplomatic cuneiform heavily infused with local Canaanite words and West Semitic grammatical glosses—providing priceless linguistic evidence for the ancestor of Biblical Hebrew.',
      'EA 256 even names a ruler of Pella alongside towns in Bashan (Ashtaroth, Golan), while EA 288 notes that Jerusalem had already acquired a sacred standing as "the city of the land of Jerusalem, whose name is Bit-Shulmani."',
    ],
    scholarlyNote:
      'The relationship between the Amarna Habiru (or ʿApiru) and biblical "Hebrews" (ʿIbrim) is one of ancient history’s classic nuanced questions: virtually all scholars agree the two words are linguistically related, yet cuneiform texts across Mesopotamia, Anatolia, and Egypt show that ʿApiru was a broad sociological term for displaced outlaws, landless migrants, and mercenaries—not a single ethnic nation. Still, early Israelite tribes in Canaan may well have been perceived by Egyptian-aligned Canaanite princes as part of the disruptive Habiru phenomenon.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: 'joshua',
        chapter: 10,
        verseStart: 1,
        verseEnd: 5,
        label: 'Josh 10:1–5',
        note: 'The king of Jerusalem leads a Canaanite coalition with Hebron, Jarmuth, Lachish, and Eglon.',
      },
      {
        bookId: 'joshua',
        chapter: 11,
        verseStart: 1,
        verseEnd: 10,
        label: 'Josh 11:1–10',
        note: 'King of Hazor heads the northern Canaanite confederation—matching Hazor’s unique royal title ("king") in the Amarna Letters.',
      },
      {
        bookId: 'judges',
        chapter: 1,
        verseStart: 27,
        verseEnd: 29,
        label: 'Judg 1:27–29',
        note: 'Fortified Canaanite enclaves of Megiddo, Gezer, and Jerusalem—all prominent senders in the Amarna archive.',
      },
    ],
    geoAliases: ['Amarna', 'Akhetaten', 'Jerusalem', 'Shechem', 'Gezer', 'Megiddo', 'Hazor', 'Lachish'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 23. MARI & NUZI CUNEIFORM ARCHIVES (PATRIARCHAL SOCIAL WORLD)
  // =========================================================================
  {
    id: 'nuzi-and-mari-tablets',
    title: 'Mari & Nuzi Cuneiform Archives (Ancient Near Eastern Patriarchal World)',
    siteName: 'Palace of Zimri-Lim at Mari (Tell Hariri) & Ancient Nuzi (Yorghan Tepe)',
    modernLocation: 'Deir ez-Zor Governorate, Eastern Syria (Mari) & Kirkuk, Iraq (Nuzi)',
    country: 'Syria',
    lat: 34.5494,
    lng: 40.89,
    category: 'manuscript',
    era: 'old-testament',
    dateCreated: 'c. 1810–1760 BC (Mari) & c. 1450–1350 BC (Nuzi)',
    yearSort: -1770,
    discoveryYear: '1933–present (Mari); 1925–1931 (Nuzi)',
    discoverer: 'André Parrot & Jean-Claude Margueron (Mari); Edward Chiera & Richard Starr (Nuzi)',
    currentLocation:
      'Musée du Louvre, Paris & National Museum of Damascus (Mari); Harvard Museum of the Ancient Near East, Penn Museum & Iraq Museum (Nuzi)',
    summary:
      'Over 25,000 Middle Bronze cuneiform royal tablets from Mari on the Euphrates and ~5,000 Late Bronze legal tablets from Hurrian Nuzi, illuminating the ancient Near Eastern social customs, tribal names, covenant rituals, and family law reflected across Genesis 12–31.',
    biblicalSignificance:
      'Grounds the ancestral narratives of Abraham, Isaac, and Jacob in real 2nd-millennium BC Mesopotamian cultural memory—revealing authentic parallels to concubine surrogacy, adoption of household heirs, oral deathbed blessings, West Semitic Amorite personal names, and early Near Eastern prophecy.',
    keyFindings: [
      'Mari’s 25,000 Akkadian tablets from the colossal 300-room Palace of Zimri-Lim (destroyed by Hammurabi c. 1760 BC) mention Amorite personal names matching biblical patriarchal patterns (Abam-ram, Yaqub-el, Nahur/Nahor, Haran), semi-nomadic Benjaminite tribes (Binu-Yamina), and Canaanite Hazor and Laish (Dan) as active trade partners.',
      'Mari letters preserve over fifty early Near Eastern prophetic oracles delivered by ecstatic prophets (muhhûm / āpilum) declaring "Thus says the god Dagan/Adad"—alongside covenant-making rituals sealed by "killing a donkey foal" (cf. Gen 15’s cutting of covenant animals).',
      'Nuzi’s Hurrian-Akkadian family contracts (15th century BC) document widespread ancient Near Eastern customs closely paralleling Genesis: a barren wife providing her handmaid to bear children for her husband (cf. Sarah/Hagar, Gen 16:2; Rachel/Bilhah, Gen 30:3), childless couples adopting a trusted servant as heir (cf. Eliezer of Damascus, Gen 15:2–3), and legally binding oral deathbed blessings (cf. Gen 27).',
      'Together with the Louvre’s famous "Investiture of Zimri-Lim" fresco from Mari’s Courtyard 106, these archives open the richest surviving window into the Bronze Age Upper Euphrates corridor traversed by Terah, Abraham, and Jacob between Ur, Haran, and Canaan.',
    ],
    scholarlyNote:
      'Mid-20th-century scholars (E. A. Speiser, Cyrus Gordon) initially argued that Nuzi legal customs uniquely proved a strict 2nd-millennium BC date for Genesis. Subsequent research (Thomas L. Thompson, John Van Seters, Barry Eichler) showed that several parallels—such as surrogate childbearing and adoption—persisted across the 1st millennium BC as well, and that Nuzi household gods (ilāni) were not strictly automatic "title deeds" to property (Gen 31:19). Today scholars view Mari and Nuzi as vital comparative illumination of long-lived ancient Near Eastern social culture rather than narrow chronological proof.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: 'genesis',
        chapter: 15,
        verseStart: 2,
        verseEnd: 4,
        label: 'Gen 15:2–4',
        note: 'Childless Abram expects his household servant Eliezer to serve as his adopted heir, paralleling ANE adoption contracts.',
      },
      {
        bookId: 'genesis',
        chapter: 16,
        verseStart: 1,
        verseEnd: 4,
        label: 'Gen 16:1–4',
        note: 'Sarai gives her maidservant Hagar to Abram to obtain an heir, a practice attested in Nuzi and Old Babylonian marriage contracts.',
      },
      {
        bookId: 'genesis',
        chapter: 24,
        verseStart: 10,
        label: 'Gen 24:10',
        note: 'The "city of Nahor" in Aram-Naharaim (Upper Mesopotamia), explicitly attested as Nahur in the Mari royal archives.',
      },
      {
        bookId: 'genesis',
        chapter: 31,
        verseStart: 19,
        verseEnd: 35,
        label: 'Gen 31:19–35',
        note: 'Rachel takes Laban’s household gods (teraphim), often compared with the domestic ilāni of Nuzi inheritance texts.',
      },
    ],
    geoAliases: ['Mari', 'Tell Hariri', 'Nuzi', 'Nahor', 'Haran', 'Padan-aram'],
    confidence: 'strong-consensus',
  },

  // =========================================================================
  // 24. EKRON ROYAL DEDICATORY INSCRIPTION
  // =========================================================================
  {
    id: 'ekron-royal-dedicatory-inscription',
    title: 'Ekron Royal Dedicatory Inscription (King Achish / Ikausu)',
    siteName: 'Temple Complex 650, Tel Miqne (Ancient Ekron)',
    modernLocation: 'Kibbutz Revadim, Judean Foothills (Shephelah), Israel',
    country: 'Israel',
    lat: 31.7789,
    lng: 34.8511,
    category: 'inscription',
    era: 'old-testament',
    dateCreated: 'c. 680–660 BC (First half of the 7th century BC)',
    yearSort: -680,
    discoveryYear: '1996',
    discoverer: 'Seymour Gitin (Albright Institute) & Trude Dothan (Hebrew University)',
    currentLocation: 'Israel Museum, Jerusalem (IAA 1997-2912)',
    summary:
      'A complete five-line, 71-letter carved limestone temple dedication discovered in situ in the sanctuary cella of Tel Miqne, naming the city "Ekron" and recording an unbroken five-generation Philistine royal dynasty culminating in King Ikausu (biblical Achish).',
    biblicalSignificance:
      'Decisively confirms Tel Miqne as biblical Ekron—one of the five capitals of the Philistine Pentapolis (Josh 13:3; 1 Sam 5:10)—and verifies the authentic non-Semitic Philistine royal name "Achish" (Greek/Aegean Achaean, cf. 1 Sam 21:10; 27:2) while synchronizing seamlessly with Assyrian annals.',
    keyFindings: [
      'Incised on a 39 × 60 × 26 cm rectangular limestone block set inside the destroyed sanctuary of monumental Temple Complex 650 (burned by Nebuchadnezzar II in 604 BC).',
      'Reads in full (KAI 286): "The temple which he built, ʾkyš [Ikausu/Achish], son of Padi, son of Ysd, son of Ada, son of Ya’ir, ruler of Ekron [śr ʿqrn], for Ptgyh his lady. May she bless him, and protect him, and prolong his days, and bless his land."',
      'Both King Padi and his son King Ikausu (Achish) appear independently in Neo-Assyrian royal annals of Sennacherib, Esarhaddon, and Ashurbanipal—supplying an extraordinary three-way bridge linking Philistine epigraphy, Assyrian archives, and Hebrew Scripture.',
      'The non-Semitic royal name ʾkyš (Achish, cognate with "Achaean" Greek) and the Aegean-derived goddess name Ptgyh (linked to Mycenaean Potnia / Gaia) prove that Ekron’s elite preserved their Aegean memory even as they adopted Phoenician-Canaanite script and operated the largest olive-oil industrial center in the ancient Near East (115+ rock-cut oil presses!).',
    ],
    scholarlyNote:
      'Ekron’s 7th-century BC King Ikausu/Achish is NOT the same individual as King Achish of Gath from David’s era three centuries earlier (1 Sam 21:10); rather, the inscription proves that "Achish" was a genuine, recurring dynastic Philistine royal name—and notably uses the distinctive biblical title śr ("ruler/lord," cf. seren/sar) for the Philistine ruler.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: 'joshua',
        chapter: 13,
        verseStart: 3,
        label: 'Josh 13:3',
        note: 'Ekron listed among the five lords of the Philistines alongside Gaza, Ashdod, Ashkelon, and Gath.',
      },
      {
        bookId: '1-samuel',
        chapter: 5,
        verseStart: 10,
        verseEnd: 12,
        label: '1 Sam 5:10–12',
        note: 'The captured Ark of the Covenant is brought to Ekron before being returned to Israel.',
      },
      {
        bookId: '1-samuel',
        chapter: 21,
        verseStart: 10,
        label: '1 Sam 21:10',
        note: 'King Achish—the exact Philistine royal name preserved on Ekron’s dedicatory inscription.',
      },
      {
        bookId: '2-kings',
        chapter: 1,
        verseStart: 2,
        label: '2 Kgs 1:2',
        note: 'King Ahaziah of Israel sends messengers to inquire of Baal-zebub, god of Ekron.',
      },
    ],
    geoAliases: ['Ekron', 'Tel Miqne', 'Philistia'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 25. KARNAK BUBASTITE PORTAL (SHISHAK / SHOSHENQ I RELIEF)
  // =========================================================================
  {
    id: 'karnak-shishak-relief',
    title: 'Bubastite Portal Victory Relief of Pharaoh Shoshenq I (Biblical Shishak)',
    siteName: 'Precinct of Amun-Re, Karnak Temple Complex',
    modernLocation: 'Luxor, Upper Egypt',
    country: 'Egypt',
    lat: 25.7185,
    lng: 32.6574,
    category: 'inscription',
    era: 'old-testament',
    dateCreated: 'c. 925 BC (22nd Dynasty, Reign of Shoshenq I)',
    yearSort: -925,
    discoveryYear: '1828 (deciphered by Jean-François Champollion)',
    discoverer: 'Jean-François Champollion (epigraphic identification); University of Chicago Epigraphic Survey (1954)',
    currentLocation: 'In situ, South Exterior Wall of the Great Hypostyle Hall, Karnak Temple, Luxor',
    summary:
      'A colossal monumental Egyptian temple relief at Karnak depicting Pharaoh Shoshenq I (biblical Shishak) smiting Levantine captives while the god Amun presents over 150 bound town name-rings spanning Judah, Israel, and the Negev.',
    biblicalSignificance:
      'Provides the earliest firm synchronism between Egyptian imperial monuments and the Divided Monarchy in 1 Kings 14:25–26 and 2 Chronicles 12:2–9—independently confirming Shishak’s devastating c. 925 BC campaign during the fifth year of King Rehoboam.',
    keyFindings: [
      'In 1828—only six years after deciphering hieroglyphs—Jean-François Champollion inspected the Bubastite Portal wall at Karnak and stunned the scholarly world by recognizing the campaign of biblical Shishak (Egyptian Shoshenq I, founder of the 22nd Dynasty).',
      'More than 150 crenellated "fortress name-rings" topped by bound Semitic prisoners preserve an authentic itinerary of towns struck across the Levant—including Gibeon, Aijalon, Beth-Horon, Socoh, Arad, Megiddo, Taanach, Shunem, Rehob, Beth-Shean, Penuel, Mahanaim, and Adamah.',
      'A matching fragment of a victory stele erected by Shoshenq I himself was excavated inside Tel Megiddo—proving the Karnak relief commemorates an actual military campaign rather than a copied New Kingdom list.',
      'Noticeably omits Jerusalem’s surviving name-ring (though portions of the wall are damaged), fitting remarkably well with 1 Kings 14:26’s report that Rehoboam bought off Shishak by surrendering the golden shields and Temple treasures rather than suffering Jerusalem’s destruction.',
    ],
    scholarlyNote:
      'Champollion originally misread Ring #29 (yd hmlk) as "Kingdom of Judah," whereas modern Egyptologists translate it literally as "Hand/Monument of the King" (a specific geographic site). Historians also note that the Karnak list targets both Rehoboam’s Judah (Gibeon, Beth-Horon, Negev forts) AND Jeroboam’s Northern Kingdom (Megiddo, Taanach, Penuel, Mahanaim), showing Shoshenq sought to reassert Egyptian hegemony across the entire Levantine corridor—not merely Judah.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: '1-kings',
        chapter: 14,
        verseStart: 25,
        verseEnd: 26,
        label: '1 Kgs 14:25–26',
        note: 'In the fifth year of King Rehoboam, Shishak king of Egypt attacks Jerusalem and carries off Temple and palace treasures.',
      },
      {
        bookId: '2-chronicles',
        chapter: 12,
        verseStart: 2,
        verseEnd: 9,
        label: '2 Chr 12:2–9',
        note: 'Expanded account noting Shishak’s Libyan and Cushite forces capturing Judah’s fortified cities before exacting tribute from Jerusalem.',
      },
      {
        bookId: '1-kings',
        chapter: 11,
        verseStart: 40,
        label: '1 Kgs 11:40',
        note: 'Jeroboam previously took political refuge in Egypt at the court of Pharaoh Shishak.',
      },
    ],
    geoAliases: ['Karnak', 'Thebes', 'No-Amon', 'Megiddo', 'Gibeon', 'Arad'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 26. LMLK ROYAL STORAGE JAR HANDLES (HEZEKIAH'S SIEGE LOGISTICS)
  // =========================================================================
  {
    id: 'lmlk-royal-jar-handles',
    title: 'LMLK ("Belonging to the King") Royal Stamped Jar Handles',
    siteName: 'Tel Lachish, Jerusalem & Judean Royal Storehouses',
    modernLocation: 'Shephelah & Judean Hills, Israel',
    country: 'Israel',
    lat: 31.5648,
    lng: 34.8485,
    category: 'artifact',
    era: 'old-testament',
    dateCreated: 'c. 715–701 BC (Reign of King Hezekiah)',
    yearSort: -701,
    discoveryYear: '1869 (Charles Warren) – present',
    discoverer: 'Charles Warren; David Ussishkin; Gabriel Barkay; Oded Lipschits & Andrew Vaughn',
    currentLocation: 'Israel Museum & IAA, Jerusalem; British Museum, London; Tel Lachish collections',
    summary:
      'Over 2,000 stamped handles from standardized 45-liter ovoid pottery storage jars unearthed across the Kingdom of Judah, bearing the Paleo-Hebrew royal stamp LMLK ("Belonging to the King") alongside winged royal emblems and four Judean administrative cities.',
    biblicalSignificance:
      'Supplies extraordinary tangible proof of King Hezekiah’s kingdom-wide emergency stockpiling and centralized tax-logistics system constructed in the years immediately preceding Sennacherib’s 701 BC Assyrian invasion (2 Chr 32:28; 2 Kgs 18:13).',
    keyFindings: [
      'Each jar handle was stamped before firing with the four Paleo-Hebrew letters l-m-l-k ("belonging to the king"), either a four-winged scarab or two-winged solar disk, and one of four Judean place names: Hebron (ḥbrn), Socoh (śwkh), Ziph (zyp), or mmšt (an unidentified royal estate/depot).',
      'Over 400 LMLK handles—including twenty intact, restorable 45-liter storage jars—were found smashed directly beneath the fiery 701 BC Assyrian destruction debris of Tel Lachish Level III, providing an ironclad chronological anchor to King Hezekiah’s reign.',
      'Neutron activation and petrographic clay analysis revealed an astonishing administrative secret: regardless of which of the four city names was stamped on the handle, virtually ALL LMLK jars were manufactured from a single clay source in the Shephelah foothills (near Lachish/Azekah) under centralized royal supervision!',
      'More than 300 additional handles from the exact same jars bear "private" seal impressions of Hezekiah’s senior treasury officials—and recent excavations at Ramat Rahel and Arnona outside Jerusalem exposed massive royal collection complexes brimming with hundreds of LMLK handles.',
    ],
    scholarlyNote:
      'While David Ussishkin’s Lachish excavations cemented the primary link between LMLK jars and Hezekiah’s preparations for Sennacherib’s 701 BC invasion (2 Chr 32:28), Oded Lipschits and colleagues have demonstrated from Ramat Rahel stratigraphy that later two-winged LMLK types and successor concentric-circle and rosette stamps continued functioning as Judah’s royal tax-in-kind wine and oil collection system well into the 7th century BC under Manasseh and Josiah.',
    churchIds: ['jerusalem'],
    scriptureRefs: [
      {
        bookId: '2-chronicles',
        chapter: 32,
        verseStart: 27,
        verseEnd: 29,
        label: '2 Chr 32:27–29',
        note: 'Hezekiah builds royal storehouses for grain, wine, and olive oil across Judah’s cities.',
      },
      {
        bookId: '2-kings',
        chapter: 18,
        verseStart: 13,
        label: '2 Kgs 18:13',
        note: 'Sennacherib’s 701 BC invasion seals hundreds of LMLK jars inside destroyed Lachish Level III.',
      },
      {
        bookId: '2-chronicles',
        chapter: 11,
        verseStart: 5,
        verseEnd: 10,
        label: '2 Chr 11:5–10',
        note: 'Hebron, Socoh, Ziph, and Lachish listed among Judah’s fortified defensive strongholds.',
      },
    ],
    geoAliases: ['Lachish', 'Jerusalem', 'Hebron', 'Socoh', 'Ziph', 'Ramat Rahel'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 27. EN-GEDI CHARRED LEVITICUS SCROLL
  // =========================================================================
  {
    id: 'en-gedi-leviticus-scroll',
    title: 'En-Gedi Synagogue Charred Leviticus Scroll (Virtual Unwrapping)',
    siteName: 'Ancient Synagogue of En-Gedi',
    modernLocation: 'Ein Gedi Oasis, Western Shore of the Dead Sea, Israel',
    country: 'Israel',
    lat: 31.4622,
    lng: 35.3886,
    category: 'manuscript',
    era: 'old-testament',
    dateCreated: 'c. 3rd–4th century AD (radiocarbon 210–390 AD; paleography 1st–2nd c. AD)',
    yearSort: 300,
    discoveryYear: '1970 (excavated); 2015–2016 (digitally unwrapped)',
    discoverer:
      'Sefi Porath, Dan Barag & Ehud Netzer (excavation); W. Brent Seales, Pnina Shor, Ada Yardeni, Michael Segal & Emanuel Tov (unwrapping & edition)',
    currentLocation: 'Israel Antiquities Authority, Dead Sea Scrolls Conservation Laboratory, Jerusalem',
    summary:
      'A blackened, cigar-sized lump of burnt animal-skin parchment rescued from the Torah ark of En-Gedi’s burned synagogue in 1970—and digitally unrolled 45 years later via 3D X-ray micro-CT scanning to reveal 35 lines of Leviticus 1–2 letter-for-letter identical to the Masoretic Text.',
    biblicalSignificance:
      'Bridges the notorious 800-year "silent gap" between the Dead Sea Scrolls and the medieval Aleppo and Leningrad Codices, providing the oldest biblical Torah scroll ever excavated from an actual synagogue ark and proving astonishing consonant-for-consonant textual stability in Leviticus.',
    keyFindings: [
      'Unearthed in 1970 inside the charred niche of the Torah ark of the Ein Gedi synagogue (famous for its mosaic floor cursing anyone who revealed the village’s secret balsam-perfume formula), destroyed by fire around AD 600.',
      'Too brittle to touch without crumbling to ash, the carbonized lump sat unreadable in IAA vaults for 45 years until computer scientist W. Brent Seales (University of Kentucky) applied high-resolution 3D micro-CT tomography and custom "virtual unwrapping" software to detect heavy-metal traces in the ancient ink.',
      'In 2015–2016, epigraphers Ada Yardeni, Michael Segal, and Emanuel Tov deciphered two consecutive columns (35 lines) preserving Leviticus 1:1–9 and 2:1–11—matching the consonantal text, spelling, and paragraph spacing of the medieval Masoretic Text with 100% identity and zero variants!',
      'Stands as the earliest known Torah scroll ever discovered in situ inside an ancient synagogue Holy Ark, demonstrating how strictly proto-Masoretic consonantal spelling had already been standardized by Roman/late antique times.',
    ],
    scholarlyNote:
      'An intriguing chronological discrepancy remains between radiocarbon testing and paleography: high-precision C-14 analysis of the charred parchment yielded a 3rd–4th century AD date (88.9% probability for 210–390 CE), whereas master Hebrew paleographer Ada Yardeni judged the Herodian/post-Herodian script style to belong earlier, to the late 1st or 2nd century AD—possibly reflecting an archaic scribal hand or fire-induced carbon contamination.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: 'leviticus',
        chapter: 1,
        verseStart: 1,
        verseEnd: 9,
        label: 'Lev 1:1–9',
        note: 'Opening regulations for burnt offerings—preserved verbatim in Column 1 of the virtually unwrapped En-Gedi Scroll.',
      },
      {
        bookId: 'leviticus',
        chapter: 2,
        verseStart: 1,
        verseEnd: 11,
        label: 'Lev 2:1–11',
        note: 'Grain offering laws preserved in Column 2 with complete consonantal agreement to the Masoretic Text.',
      },
      {
        bookId: '1-samuel',
        chapter: 23,
        verseStart: 29,
        label: '1 Sam 23:29',
        note: 'David dwells in the desert strongholds of En-Gedi beside the Dead Sea.',
      },
      {
        bookId: 'song-of-solomon',
        chapter: 1,
        verseStart: 14,
        label: 'Song 1:14',
        note: 'Poetic celebration of the famed aromatic vineyards and henna blossoms of En-Gedi.',
      },
    ],
    geoAliases: ['En-Gedi', 'Ein Gedi', 'Dead Sea'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // 28. ALEPPO & LENINGRAD CODICES (TIBERIAN MASORETIC HEBREW BIBLE)
  // =========================================================================
  {
    id: 'aleppo-and-leningrad-codices',
    title: 'Aleppo Codex & Leningrad Codex (Tiberian Masoretic Hebrew Bible)',
    siteName: 'Tiberian Masoretic School (Tiberias) & Cairo',
    modernLocation: 'Tiberias, Sea of Galilee, Israel (provenance of Tiberian tradition)',
    country: 'Israel',
    lat: 32.7897,
    lng: 35.5247,
    category: 'manuscript',
    era: 'old-testament',
    dateCreated: 'c. AD 920–930 (Aleppo Codex) & AD 1008/1009 (Leningrad Codex)',
    yearSort: 930,
    discoveryYear: 'Endorsed by Maimonides (12th c.); Leningrad acquired 1862; Aleppo smuggled to Israel 1958',
    discoverer:
      'Aaron ben Moses ben Asher (Aleppo Masorete); Samuel ben Jacob (Leningrad scribe); Abraham Firkovich (Leningrad collector)',
    currentLocation:
      'Shrine of the Book, Israel Museum, Jerusalem (Aleppo Codex); National Library of Russia, St. Petersburg (Leningrad Codex, Firkovich B 19 A)',
    summary:
      'The two crowning parchment masterpieces of the Tiberian Masoretic textual tradition—the Aleppo Codex (c. AD 930), praised by Maimonides as the gold standard of Hebrew Scripture, and the Leningrad Codex (AD 1008), the world’s oldest surviving complete Hebrew Bible.',
    biblicalSignificance:
      'Form the direct textual bedrock behind virtually every modern scholarly edition and English translation of the Old Testament (including BHS, BHQ, NIV, ESV, NRSV, and JPS), preserving the complete vowel points, cantillation accents, and marginal error-checking apparatus perfected by Tiberias’s Ben Asher scribes.',
    keyFindings: [
      'The Aleppo Codex (Keter Aram Tzova) was copied in Tiberias on the Sea of Galilee around AD 920–930 by scribe Shlomo ben Buya’a and painstakingly vocalized, accented, and annotated with Masoretic notes by Aaron ben Moses ben Asher—last and greatest master of the Tiberian scribal dynasty.',
      'Endorsed as authoritative by Moses Maimonides in Egypt (12th century) and safeguarded for nearly six centuries in the Central Synagogue of Aleppo, Syria, the codex suffered tragic loss during the December 1947 Aleppo riots; 295 of its original ~487 parchment leaves were rescued and smuggled to Jerusalem in 1958 (now missing nearly the entire Torah except Deuteronomy 28–34).',
      'The Leningrad Codex (MS Firkovich B 19 A), copied in Cairo in AD 1008/1009 by scribe Samuel ben Jacob "from the corrected and annotated books prepared by Aaron ben Moses ben Asher," survives completely intact across 491 finely illuminated parchment folios—making it the oldest COMPLETE extant manuscript of the Hebrew Bible.',
      'Comparison between these 10th–11th century Tiberian codices, the 3rd–4th century En-Gedi Scroll, and the 2nd-century BC Dead Sea Scrolls confirms the extraordinary fidelity with which Jewish scribes transmitted the Hebrew consonantal text across more than a millennium.',
    ],
    scholarlyNote:
      'Because the Aleppo Codex lacks most of the Pentateuch and several closing books after 1947, modern critical editions rely on both manuscripts in tandem: the Hebrew University Bible Project uses the surviving Aleppo Codex as its primary witness, while the standard international Biblia Hebraica Stuttgartensia (BHS) and Biblia Hebraica Quinta (BHQ) reproduce the complete Leningrad Codex diplomatically.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: 'deuteronomy',
        chapter: 31,
        verseStart: 24,
        verseEnd: 26,
        label: 'Deut 31:24–26',
        note: 'Command to preserve the completed book of the Torah—part of the closing Deuteronomy chapters still intact in the Aleppo Codex.',
      },
      {
        bookId: 'psalms',
        chapter: 119,
        verseStart: 89,
        verseEnd: 90,
        label: 'Ps 119:89–90',
        note: '"Forever, O LORD, your word is firmly fixed"—reflecting the Masoretes’ meticulous devotion to every letter and vowel.',
      },
      {
        bookId: 'isaiah',
        chapter: 40,
        verseStart: 8,
        label: 'Isa 40:8',
        note: 'Preserved across a thousand-year textual arc linking Qumran’s Great Isaiah Scroll directly to the Aleppo and Leningrad Codices.',
      },
    ],
    geoAliases: ['Tiberias', 'Sea of Galilee', 'Aleppo', 'Cairo'],
    confidence: 'confirmed',
  },
];

/**
 * Curated museum-placard key facts (5 per entry) and live-verified authoritative
 * external citations (4 per entry) for all 28 expanded Old Testament discoveries.
 */
export const EXPANDED_OT_ENRICHMENT: Record<string, EntityEnrichment> = {
  // =========================================================================
  // 1. MERNEPTAH STELE
  // =========================================================================
  'merneptah-israel-stele': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Black granite victory stele, 3.18 m tall × 1.63 m wide',
      },
      {
        label: 'Script & Date',
        value: 'Egyptian hieroglyphs, 28 lines; Year 5 of Merneptah (c. 1208 BC)',
      },
      {
        label: 'Key Inscription',
        value: 'Line 27: “Israel is laid waste; its seed is no more”',
      },
      {
        label: 'Determinative',
        value: 'Uses “foreign people” sign for Israel vs. “city-state” for Gezer',
      },
      {
        label: 'Museum Inventory',
        value: 'Egyptian Museum, Cairo (JE 31408 / CG 34025); Petrie 1896',
      },
    ],
    externalSources: [
      {
        title: 'Merneptah Stele',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Merneptah_Stele',
        type: 'encyclopedia',
        note: 'Detailed overview of the 28-line hieroglyphic hymn, determinatives, and discovery at Thebes.',
      },
      {
        title: 'Does the Merneptah Stele Contain the First Mention of Israel?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-israel/does-the-merneptah-stele-contain-the-first-mention-of-israel/',
        type: 'excavation-report',
        note: 'Epigraphic examination of Line 27 and its chronological significance for early Israel.',
      },
      {
        title: 'Six Temples at Thebes, 1896 (W. M. Flinders Petrie)',
        publisher: 'Internet Archive (Primary Publication)',
        url: 'https://archive.org/details/sixtemplesattheb00petruoft',
        type: 'primary-source',
        note: 'Petrie’s original 1897 excavation monograph publishing the discovery of the Israel Stele.',
      },
      {
        title: 'Thebes / Diospolis Magna (Place 786017)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/786017',
        type: 'reference',
        note: 'Georeferenced gazetteer record for ancient Western Thebes where Merneptah’s temple stood.',
      },
    ],
  },

  // =========================================================================
  // 2. BLACK OBELISK OF SHALMANESER III
  // =========================================================================
  'black-obelisk-shalmaneser-jehu': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Black limestone four-sided obelisk, 1.98 m high × 45 cm wide',
      },
      {
        label: 'Reliefs & Text',
        value: '20 carved bas-relief panels & 190 lines of Akkadian cuneiform',
      },
      {
        label: 'Key Inscription',
        value: '“Tribute of Jehu, son of Omri: silver, gold, royal staff...”',
      },
      {
        label: 'Historical Anchor',
        value: 'Fixes Jehu’s tribute to 841 BC; sole ancient portrait of Israelite king',
      },
      {
        label: 'Museum Inventory',
        value: 'British Museum, London (ME 118885 / Reg. 1848,1104.1); Layard 1846',
      },
    ],
    externalSources: [
      {
        title: 'Black Obelisk of Shalmaneser III',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Black_Obelisk_of_Shalmaneser_III',
        type: 'encyclopedia',
        note: 'Complete breakdown of all five relief registers, inscriptions, and Jehu’s 841 BC tribute.',
      },
      {
        title: 'Jehu’s Rebellion',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/jehus-rebellion/',
        type: 'encyclopedia',
        note: 'Historical analysis of Jehu’s 841 BC coup and his tribute to Shalmaneser III on the Black Obelisk.',
      },
      {
        title: 'The Kurkh Monolith and the Black Obelisk',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-near-eastern-world/kurkh-monolith-black-obelisk/',
        type: 'reference',
        note: 'Comparative guide to Shalmaneser III’s twin Assyrian monuments naming Ahab and Jehu.',
      },
      {
        title: 'Kalhu / Nimrud (Place 894019)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/894019',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for ancient Kalhu (biblical Calah), findspot of the obelisk.',
      },
    ],
  },

  // =========================================================================
  // 3. SENNACHERIB'S TAYLOR PRISM
  // =========================================================================
  'sennacherib-taylor-prism': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Hexagonal baked-clay prism, 38.5 cm tall × 16.5 cm wide',
      },
      {
        label: 'Script & Date',
        value: '487 lines of Neo-Assyrian Akkadian cuneiform; dated 691 BC',
      },
      {
        label: 'Key Inscription',
        value: '“Hezekiah the Judahite... shut up like a caged bird in Jerusalem”',
      },
      {
        label: 'Parallel Editions',
        value: 'Matches UChicago ISAC Prism (689 BC) & Israel Museum Prism',
      },
      {
        label: 'Museum Inventory',
        value: 'British Museum, London (BM 91032 / Reg. 1855,1003.1)',
      },
    ],
    externalSources: [
      {
        title: 'Sennacherib’s Annals',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Sennacherib%27s_Annals',
        type: 'encyclopedia',
        note: 'Textual comparison of the Taylor, Chicago, and Jerusalem Prisms on Sennacherib’s 701 BC campaign.',
      },
      {
        title: 'OIP 2: The Annals of Sennacherib (Daniel David Luckenbill)',
        publisher: 'University of Chicago ISAC',
        url: 'https://isac.uchicago.edu/research/publications/oip/oip-2-annals-sennacherib',
        type: 'primary-source',
        note: 'Landmark open-access scholarly edition and translation of Sennacherib’s hexagonal clay prism.',
      },
      {
        title: 'Sennacherib’s Siege Camp Discovered?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-israel/sennacheribs-siege-camp-discovered/',
        type: 'excavation-report',
        note: 'Archaeological assessment of Sennacherib’s 701 BC military campaign against Judah and Jerusalem.',
      },
      {
        title: 'Nineveh / Ninos (Place 874621)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/874621',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for ancient Nineveh, where Colonel Taylor recovered the prism.',
      },
    ],
  },

  // =========================================================================
  // 4. KURKH MONOLITH OF SHALMANESER III
  // =========================================================================
  'kurkh-monolith-ahab': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Round-topped carved limestone stele, 2.20 m high × 87 cm wide',
      },
      {
        label: 'Script & Date',
        value: '102 lines of Akkadian cuneiform; c. 852 BC (853 BC battle)',
      },
      {
        label: 'Key Inscription',
        value: '“2,000 chariots, 10,000 troops of Ahab the Israelite” at Qarqar',
      },
      {
        label: 'Discovery',
        value: 'Found 1861 at Kurkh (Üçtepe Höyük), Turkey by John George Taylor',
      },
      {
        label: 'Museum Inventory',
        value: 'British Museum, London (ME 118884 / Reg. 1863,0619.1)',
      },
    ],
    externalSources: [
      {
        title: 'Kurkh Monoliths',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Kurkh_Monoliths',
        type: 'encyclopedia',
        note: 'Overview of the twin stelae of Ashurnasirpal II and Shalmaneser III and the Qarqar roster.',
      },
      {
        title: 'The Kurkh Monolith and the Black Obelisk',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-near-eastern-world/kurkh-monolith-black-obelisk/',
        type: 'reference',
        note: 'Analysis of Ahab’s 2,000-chariot coalition at Qarqar and 9th-century BC biblical chronology.',
      },
      {
        title: 'Ahab',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/ahab/',
        type: 'encyclopedia',
        note: 'Scholarly historical profile integrating 1 Kings with Shalmaneser III’s Kurkh Monolith.',
      },
      {
        title: 'Shalmaneser III’s Campaign (Interactive Map)',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/map-gallery/shalmaneser-iiis-campaign',
        type: 'reference',
        note: 'Geographic mapping of Shalmaneser III’s 853 BC western march to Qarqar on the Orontes.',
      },
    ],
  },

  // =========================================================================
  // 5. DEIR ALLA BALAAM INSCRIPTION
  // =========================================================================
  'deir-alla-balaam-inscription': {
    keyFacts: [
      {
        label: 'Material & Format',
        value: '119 lime wall-plaster fragments written in black & red carbon ink',
      },
      {
        label: 'Script & Dialect',
        value: 'Early Aramaic/Canaanite dialect (KAI 312); dated c. 800 BC',
      },
      {
        label: 'Key Inscription',
        value: '“Book of Balaam, son of Beor, seer of the gods” (red rubric)',
      },
      {
        label: 'Excavation',
        value: 'Tell Deir Alla (Succoth), Jordan Valley; Henk Franken (1967)',
      },
      {
        label: 'Collection',
        value: 'Jordan Archaeological Museum, Citadel Hill, Amman',
      },
    ],
    externalSources: [
      {
        title: 'Deir Alla Inscription',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Deir_Alla_inscription',
        type: 'encyclopedia',
        note: 'Epigraphic synthesis of Combination I & II, Shaddayin divine council, and dialect debates.',
      },
      {
        title: 'Balaam, Part One: The Biblical Seer and the Deir Alla Plaster Text',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-topics/hebrew-bible/balaam-part-one/',
        type: 'excavation-report',
        note: 'Field and textual introduction to the 1967 Transjordanian discovery naming Balaam son of Beor.',
      },
      {
        title: 'Balaam, Part Two: Translating the Plaster Prophecy',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-topics/hebrew-bible/balaam-part-two/',
        type: 'reference',
        note: 'Comparative commentary linking the Deir Alla vision to Numbers 22–24.',
      },
      {
        title: 'The Story of Balaam',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/the-story-of-balaam/',
        type: 'encyclopedia',
        note: 'Scholarly overview of Balaam in Numbers and the extra-biblical Tell Deir Alla sanctuary text.',
      },
    ],
  },

  // =========================================================================
  // 6. KHIRBET QEIYAFA OSTRACON
  // =========================================================================
  'khirbet-qeiyafa-ostracon': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Trapezoid ceramic potsherd, 15 × 16.5 cm (5 lines in carbon ink)',
      },
      {
        label: 'Script & Date',
        value: 'Archaic Proto-Canaanite/Hebrew script; C-14 c. 1020–980 BC',
      },
      {
        label: 'Key Vocabulary',
        value: 'Read as “judge,” “slave,” “widow,” “stranger,” & “king”',
      },
      {
        label: 'Site Architecture',
        value: 'Casemate fortress with 2 gates overlooking Valley of Elah',
      },
      {
        label: 'Collection',
        value: 'Israel Museum, Jerusalem (Garfinkel & Ganor dig, 2008)',
      },
    ],
    externalSources: [
      {
        title: 'Khirbet Qeiyafa Ostracon',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Khirbet_Qeiyafa_ostracon',
        type: 'encyclopedia',
        note: 'Detailed presentation of the five-line ink inscription, competing translations, and C-14 dates.',
      },
      {
        title: 'The Qeiyafa Ostracon Relates the Birth of the Kingdom of Israel',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-artifacts/inscriptions/the-qeiyafa-ostracon-relates-the-birth-of-the-kingdom-of-israel/',
        type: 'excavation-report',
        note: 'Epigraphic summary of the ostracon’s discovery, decipherment proposals, and historical setting.',
      },
      {
        title: 'Khirbet Qeiyafa and Tel Lachish Explore Early Kingdom of Judah',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/biblical-archaeology-sites/khirbet-qeiyafa-and-tel-lachish-excavations-explore-early-kingdom-of-judah/',
        type: 'excavation-report',
        note: 'Field synthesis of the double-gated Elah fortress, dietary data, and 10th-century BC Judah.',
      },
      {
        title: 'Khirbet Qeiyafa (Place 45016675)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/45016675',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for the fortified hilltop overlooking the Valley of Elah.',
      },
    ],
  },

  // =========================================================================
  // 7. TELL ES-SAFI (GATH) GOLIATH OSTRACON
  // =========================================================================
  'tell-es-safi-goliath-ostracon': {
    keyFacts: [
      {
        label: 'Material & Script',
        value: 'Incised pottery bowl sherd in early Proto-Canaanite script',
      },
      {
        label: 'Stratigraphy',
        value: 'Securely dated Iron Age IIA (c. 950 BC) in lower city of Gath',
      },
      {
        label: 'Key Inscription',
        value: 'Two non-Semitic names: ʾLWT & WLT (cognates of “Goliath”)',
      },
      {
        label: 'Excavation',
        value: 'Tell es-Safi / Tel Zafit, Israel; Aren Maeir (Bar-Ilan Univ., 2005)',
      },
      {
        label: 'City Scale',
        value: '50-hectare Philistine metropolis besieged by Hazael c. 830 BC',
      },
    ],
    externalSources: [
      {
        title: 'Tell es-Safi',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Tell_es-Safi',
        type: 'encyclopedia',
        note: 'Stratigraphic overview of Philistine Gath, the Goliath ostracon, and Hazael’s siege trench.',
      },
      {
        title: 'Gath in the Bible — Official Tell es-Safi Archaeological Project',
        publisher: 'Bar-Ilan University (Prof. Aren Maeir)',
        url: 'https://gath.wordpress.com/about/gath-in-the-bible/',
        type: 'excavation-report',
        note: 'Official expedition overview detailing the Philistine city’s archaeology and biblical links.',
      },
      {
        title: 'Iron Age Gate and Fortifications Uncovered in Philistine Gath',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/news/iron-age-gate-and-fortifications-uncovered-in-philistine-gath/',
        type: 'excavation-report',
        note: 'Field report on the colossal 10th–9th century BC fortifications of Goliath’s hometown.',
      },
      {
        title: 'Gath / Tell es-Safi (Place 889522884)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/889522884',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for ancient Philistine Gath in the Shephelah foothills.',
      },
    ],
  },

  // =========================================================================
  // 8. GEZER CALENDAR TABLET
  // =========================================================================
  'gezer-calendar-tablet': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Soft chalky limestone plaque, 11.1 × 7.2 × 1.6 cm (peg hole)',
      },
      {
        label: 'Script & Date',
        value: '7 lines of early Paleo-Hebrew/Phoenician script; 10th c. BC',
      },
      {
        label: 'Key Content',
        value: 'Poetic 12-month farming cycle signed vertically “Abijah” (ʾby)',
      },
      {
        label: 'Discovery',
        value: 'Excavated 1908 at Tel Gezer by R. A. S. Macalister (PEF)',
      },
      {
        label: 'Museum Inventory',
        value: 'Istanbul Archaeology Museums, Turkey (Inv. 2089 T)',
      },
    ],
    externalSources: [
      {
        title: 'Gezer Calendar',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Gezer_calendar',
        type: 'encyclopedia',
        note: 'Full translation, month-by-month breakdown, and Hebrew vs. Phoenician linguistic debate.',
      },
      {
        title: 'The Gezer Calendar',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-artifacts/inscriptions/the-gezer-calendar/',
        type: 'reference',
        note: 'Epigraphic introduction to the 10th-century BC agricultural tablet and ancient literacy.',
      },
      {
        title: 'The Excavation of Gezer, 1902–1909 (R. A. S. Macalister)',
        publisher: 'Internet Archive (Primary Publication)',
        url: 'https://archive.org/details/in.ernet.dli.2015.73378',
        type: 'excavation-report',
        note: 'Macalister’s original Palestine Exploration Fund excavation volumes for Tel Gezer.',
      },
      {
        title: 'Gezer',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/dictionary/gezer/',
        type: 'encyclopedia',
        note: 'Historical and biblical summary of Solomonic Gezer and its Canaanite–Israelite strata.',
      },
    ],
  },

  // =========================================================================
  // 9. KING HEZEKIAH ROYAL BULLA
  // =========================================================================
  'king-hezekiah-royal-bulla': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Oval fired clay papyrus seal impression, 12 × 13 mm (~3 mm thick)',
      },
      {
        label: 'Key Inscription',
        value: '“Belonging to Hezekiah, [son of] Ahaz, king of Judah”',
      },
      {
        label: 'Iconography',
        value: 'Two-winged sun disk flanked by two Egyptian ankh life symbols',
      },
      {
        label: 'Excavation',
        value: 'Ophel royal refuse dump, Jerusalem; Eilat Mazar (2009 / 2015)',
      },
      {
        label: 'Collection',
        value: 'Israel Museum, Jerusalem (first provenanced Judean royal bulla)',
      },
    ],
    externalSources: [
      {
        title: 'King Hezekiah Bulla',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/King_Hezekiah_bulla',
        type: 'encyclopedia',
        note: 'Overview of the Ophel discovery, Paleo-Hebrew text, and winged-sun iconography.',
      },
      {
        title: 'King Hezekiah in the Bible: Royal Seal of Hezekiah Comes to Light',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/news/king-hezekiah-in-the-bible-royal-seal-of-hezekiah-comes-to-light/',
        type: 'excavation-report',
        note: 'Report on Eilat Mazar’s Ophel wet-sifting find and its shift from scarab to sun-disk motifs.',
      },
      {
        title: 'Hezekiah',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/hezekiah/',
        type: 'encyclopedia',
        note: 'Scholarly biography of King Hezekiah’s reign, reforms, and 701 BC Assyrian crisis.',
      },
      {
        title: 'Jerusalem Walls & City of David National Park',
        publisher: 'Israel Nature and Parks Authority',
        url: 'https://en.parks.org.il/reserve-park/jerusalem-walls-city-of-david-national-park/',
        type: 'reference',
        note: 'Official heritage guide to the Ophel and City of David excavations south of the Temple Mount.',
      },
    ],
  },

  // =========================================================================
  // 10. ISAIAH "PROPHET" BULLA
  // =========================================================================
  'isaiah-prophet-bulla': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Fragmentary oval clay seal impression, ~11 mm diameter',
      },
      {
        label: 'Findspot Context',
        value: 'Unearthed 3 m from Hezekiah’s royal bulla in Jerusalem’s Ophel',
      },
      {
        label: 'Key Inscription',
        value: 'Paleo-Hebrew: “l-yšʿyh[w]” (Isaiah) above damaged “nby[?]”',
      },
      {
        label: 'Scholarly Debate',
        value: 'Missing final aleph: “prophet” (nbyʾ) vs. surname/town “Noby”',
      },
      {
        label: 'Excavation',
        value: 'Ophel excavations, Eilat Mazar (dug 2009; published Feb 2018)',
      },
    ],
    externalSources: [
      {
        title: 'Isaiah Bulla',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Isaiah_bulla',
        type: 'encyclopedia',
        note: 'Balanced summary of the Ophel find, epigraphic reconstruction, and scholarly debate.',
      },
      {
        title: 'Prophet Isaiah’s Signature Found in Jerusalem?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/news/prophet-isaiah-signature-jerusalem/',
        type: 'excavation-report',
        note: 'Overview of Eilat Mazar’s publication and epigraphic reactions to the broken final letter.',
      },
      {
        title: 'Seals of Isaiah and King Hezekiah Discovered',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/news/seals-of-isaiah-and-king-hezekiah-discovered-exhibit/',
        type: 'reference',
        note: 'Exhibition coverage of the paired Ophel bullae from Jerusalem’s 8th-century BC royal quarter.',
      },
      {
        title: 'Isaiah',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/isaiah/',
        type: 'encyclopedia',
        note: 'Historical context of the 8th-century BC Jerusalem prophet at King Hezekiah’s court.',
      },
    ],
  },

  // =========================================================================
  // 11. CITY OF DAVID JEREMIAH-ERA BULLAE
  // =========================================================================
  'city-of-david-jeremiah-bullae': {
    keyFacts: [
      {
        label: 'Material & Script',
        value: '3 fire-baked Paleo-Hebrew clay bullae (~1 cm each; c. 600–586 BC)',
      },
      {
        label: 'Gemariah Bulla',
        value: '“Gemaryahu [son of] Shaphan” (Jer 36:10–12; Yigal Shiloh, 1982)',
      },
      {
        label: 'Jehucal Bulla',
        value: '“Yehukal son of Shelemyahu” (Jer 37:3; 38:1; Eilat Mazar, 2005)',
      },
      {
        label: 'Gedaliah Bulla',
        value: '“Gedalyahu son of Pashhur” (Jer 38:1–6; Eilat Mazar, 2008)',
      },
      {
        label: 'Provenance',
        value: '100% controlled City of David digs; Israel Museum & IAA',
      },
    ],
    externalSources: [
      {
        title: 'Jehucal (and City of David Bulla)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Jehucal',
        type: 'encyclopedia',
        note: 'Details of the 2005 Large Stone Structure bulla naming Jehucal son of Shelemiah.',
      },
      {
        title: 'Gedaliah, Son of Pashhur',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Gedaliah,_son_of_Pashhur',
        type: 'encyclopedia',
        note: 'Details of the 2008 City of David bulla excavated meters from Jehucal’s seal.',
      },
      {
        title: 'Israelite Clay Bullae',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-artifacts/artifacts-and-the-bible/israelite-clay-bullae/',
        type: 'excavation-report',
        note: 'Field guide to First Temple clay bullae baked permanently by Babylon’s 586 BC fire.',
      },
      {
        title: 'Jeremiah, Prophet of the Bible, Brought Back to Life',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-artifacts/artifacts-and-the-bible/jeremiah-prophet-of-the-bible-brought-back-to-life/',
        type: 'reference',
        note: 'Synthesis of Jeremiah’s royal contemporaries attested in Jerusalem epigraphy.',
      },
    ],
  },

  // =========================================================================
  // 12. TEL ARAD SANCTUARY & HOUSE OF YHWH
  // =========================================================================
  'tel-arad-house-of-yhwh': {
    keyFacts: [
      {
        label: 'Ostracon 18',
        value: 'Paleo-Hebrew ink letter (c. 600 BC) citing “the House of YHWH”',
      },
      {
        label: 'Sanctuary Plan',
        value: 'Only excavated Judahite temple: 5×5 cubit altar & Holy of Holies',
      },
      {
        label: 'Cultic Burial',
        value: 'Incense altars & standing stones carefully buried c. late 8th c. BC',
      },
      {
        label: 'Eliashib Archive',
        value: '100+ Hebrew ostraca logging wine/bread rations & Edomite alerts',
      },
      {
        label: 'Museum & Park',
        value: 'Israel Museum (shrine & ostraca) & Tel Arad National Park',
      },
    ],
    externalSources: [
      {
        title: 'Tel Arad',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Tel_Arad',
        type: 'encyclopedia',
        note: 'Stratigraphy of the Early Bronze city, Iron Age fortress, and decommissioned Yahwistic shrine.',
      },
      {
        title: 'Arad Ostraca',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Arad_ostraca',
        type: 'encyclopedia',
        note: 'Overview of Commander Eliashib’s archive including Ostracon 18’s “House of YHWH” reference.',
      },
      {
        title: 'Tel Arad National Park',
        publisher: 'Israel Nature and Parks Authority',
        url: 'https://en.parks.org.il/reserve-park/tel-arad-national-park/',
        type: 'reference',
        note: 'Official site guide to the Judahite Negev citadel, water cisterns, and temple precinct.',
      },
      {
        title: 'Arad',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/dictionary/arad-2/',
        type: 'encyclopedia',
        note: 'Biblical and archaeological background on Judah’s southern fortress and Hezekiah’s reforms.',
      },
    ],
  },

  // =========================================================================
  // 13. SAMARIA IVORY PLAQUES
  // =========================================================================
  'samaria-ivory-plaques': {
    keyFacts: [
      {
        label: 'Material & Count',
        value: '500+ carved elephant & hippopotamus ivory furniture inlays',
      },
      {
        label: 'Artistic Style',
        value: 'Phoenician–Egyptianizing gold-leaf & lapis inlays (sphinxes, lotus)',
      },
      {
        label: 'Date & Context',
        value: '9th–8th c. BC Omride–Jehuite royal acropolis, Samaria',
      },
      {
        label: 'Excavations',
        value: 'Harvard (1908–1910) & Joint Expedition (Crowfoot/Kenyon, 1931–35)',
      },
      {
        label: 'Collections',
        value: 'Rockefeller & Israel Museums (Jerusalem); Harvard HMANE',
      },
    ],
    externalSources: [
      {
        title: 'Samaria (Ancient City)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Samaria_(ancient_city)',
        type: 'encyclopedia',
        note: 'Archaeological synthesis of the Omride acropolis, Samaria Ostraca, and carved ivories.',
      },
      {
        title: 'The Samaria Ivories: Phoenician or Israelite?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/news/the-samaria-ivories-phoenician-or-israelite/',
        type: 'excavation-report',
        note: 'Art-historical review of the luxury plaques linked to Ahab’s “Ivory House” and Amos 6:4.',
      },
      {
        title: 'Harvard Excavations at Samaria, 1908–1910 (G. A. Reisner)',
        publisher: 'Internet Archive (Primary Publication)',
        url: 'https://archive.org/details/harvard-excavations-at-samaria-1908-1910.-vol.-i.-text',
        type: 'excavation-report',
        note: 'Primary Harvard excavation report documenting the royal acropolis palace and Ostraca House.',
      },
      {
        title: 'Samaria / Sebaste (Place 678370)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/678370',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for ancient Samaria on the central hill-country acropolis.',
      },
    ],
  },

  // =========================================================================
  // 14. KUNTILLET AJRUD INSCRIPTIONS
  // =========================================================================
  'kuntillet-ajrud-inscriptions': {
    keyFacts: [
      {
        label: 'Site & Role',
        value: 'Fortified Iron Age desert caravanserai & shrine in NE Sinai',
      },
      {
        label: 'Media & Script',
        value: 'Red/black ink on storage pithoi & plaster; Paleo-Hebrew/Phoenician',
      },
      {
        label: 'Key Inscription',
        value: '“Blessed by YHWH of Samaria / Teman and his asherah”',
      },
      {
        label: 'Excavation',
        value: 'Ze’ev Meshel (Tel Aviv Univ., 1975–1976); dated c. 800 BC',
      },
      {
        label: 'Scholarly Debate',
        value: 'Cultic wooden symbol vs. syncretistic goddess consort in Israel',
      },
    ],
    externalSources: [
      {
        title: 'Kuntillet Ajrud Inscriptions',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Kuntillet_Ajrud_inscriptions',
        type: 'encyclopedia',
        note: 'Catalog of the pithos and wall-plaster texts, theophany poem, and grammatical analysis.',
      },
      {
        title: 'Kuntillet Ajrud',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Kuntillet_Ajrud',
        type: 'encyclopedia',
        note: 'Architectural layout, radiocarbon dating, and caravan-route context of Horvat Teman.',
      },
      {
        title: 'Puzzling Finds from Kuntillet Ajrud',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-artifacts/puzzling-finds-from-kuntillet-ajrud-a-drawing-of-god-labeled-yahweh-and-his-asherah-or-the-egyptian-god-bes/',
        type: 'excavation-report',
        note: 'Analysis of the painted pithos iconography (Bes figures) and “YHWH and his asherah” debate.',
      },
      {
        title: 'Kuntillet Ajrud / Horvat Teman (Place 686550284)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/686550284',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for the remote Sinai desert waystation.',
      },
    ],
  },

  // =========================================================================
  // 15. JEHOIACHIN'S RATIONS TABLETS
  // =========================================================================
  'jehoiachin-rations-tablets': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: '4 Neo-Babylonian clay cuneiform tablets (~9.2 × 10.5 cm each)',
      },
      {
        label: 'Date & Context',
        value: 'Dated 592 BC (Year 13 of Nebuchadnezzar II); Ishtar Gate vaults',
      },
      {
        label: 'Key Inscription',
        value: '“10 sila oil to Yaukin, king of Judah & 2.5 sila to his 5 sons”',
      },
      {
        label: 'Discovery',
        value: 'Robert Koldewey (1899–1917); deciphered by Ernst Weidner (1939)',
      },
      {
        label: 'Museum Inventory',
        value: 'Vorderasiatisches Museum, Pergamonmuseum, Berlin (VAT 16378)',
      },
    ],
    externalSources: [
      {
        title: 'Jehoiachin’s Rations Tablets',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Jehoiachin%27s_Rations_Tablets',
        type: 'encyclopedia',
        note: 'Translations of Babylon 28122, 28178, 28186, and 28232 naming exiled King Jehoiachin.',
      },
      {
        title: 'Jehoiachin',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/dictionary/jehoiachin/',
        type: 'encyclopedia',
        note: 'Historical overview of Judah’s exiled monarch in 2 Kings 25 and Babylonian palace archives.',
      },
      {
        title: 'Babylonian Texts Complicate the Bible’s Image of Nebuchadnezzar',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/people-cultures-in-the-bible/people-in-the-bible/babylonian-texts-complicate-bibles-image-of-nebuchadnezzar/',
        type: 'reference',
        note: 'Context on Nebuchadnezzar II’s royal bureaucracy and Judean exiles in Babylon.',
      },
      {
        title: 'Babylon (Place 893951)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/893951',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for ancient Babylon, site of the Ishtar Gate archive vaults.',
      },
    ],
  },

  // =========================================================================
  // 16. BABYLONIAN CHRONICLE (597 BC CAPTURE OF JERUSALEM)
  // =========================================================================
  'babylonian-chronicle-jerusalem-597': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Baked clay Neo-Babylonian cuneiform tablet, 8.2 × 6.2 cm',
      },
      {
        label: 'Exact Calendar Date',
        value: '2 Adar, Year 7 of Nebuchadnezzar II = March 16, 597 BC',
      },
      {
        label: 'Key Inscription',
        value: '“Captured the city of Judah, seized its king, appointed another”',
      },
      {
        label: 'Obverse Events',
        value: 'Also records 605 BC Battle of Carchemish (Jer 46:2; Dan 1:1)',
      },
      {
        label: 'Museum Inventory',
        value: 'British Museum, London (BM 21946 / ABC 5 / Reg. 1896,0409.51)',
      },
    ],
    externalSources: [
      {
        title: 'Nebuchadnezzar Chronicle',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Nebuchadnezzar_Chronicle',
        type: 'encyclopedia',
        note: 'Line-by-line overview of Chronicle ABC 5 covering Carchemish and Jerusalem’s 597 BC fall.',
      },
      {
        title: 'Chronicles of Chaldaean Kings (626–556 B.C.) in the British Museum',
        publisher: 'Internet Archive (D. J. Wiseman, 1956)',
        url: 'https://archive.org/details/chroniclesofchal0000unse',
        type: 'primary-source',
        note: 'Donald Wiseman’s editio princeps translating BM 21946 and synchronizing biblical chronology.',
      },
      {
        title: 'Nebuchadnezzar',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/nebuchadnezzar/',
        type: 'encyclopedia',
        note: 'Scholarly historical portrait of Nebuchadnezzar II’s Levantine campaigns and deportations.',
      },
      {
        title: 'Babylon (Place 893951)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/893951',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for ancient Babylon, provenance of the royal chronicle series.',
      },
    ],
  },

  // =========================================================================
  // 17. NABONIDUS CYLINDER FROM UR (BELSHAZZAR)
  // =========================================================================
  'nabonidus-cylinder-belshazzar': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: '4 matching fired-clay foundation cylinders (~10.5 cm tall)',
      },
      {
        label: 'Script & Date',
        value: '2-column Neo-Babylonian Akkadian cuneiform; c. 543–540 BC',
      },
      {
        label: 'Key Inscription',
        value: 'Prayer for “Belshazzar, the eldest son, my own offspring”',
      },
      {
        label: 'Biblical Resolution',
        value: 'Explains why Belshazzar offered Daniel “third ruler” (Dan 5:7)',
      },
      {
        label: 'Museum Inventory',
        value: 'British Museum, London (BM 91125–91128 / WA 91128); Taylor 1854',
      },
    ],
    externalSources: [
      {
        title: 'Cylinders of Nabonidus',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Cylinders_of_Nabonidus',
        type: 'encyclopedia',
        note: 'Complete translation of the Ur foundation cylinder and its prayer naming Belshazzar.',
      },
      {
        title: 'City of the Moon — Excavations at Ur',
        publisher: 'Penn Museum (Expedition Magazine)',
        url: 'https://www.penn.museum/sites/expedition/city-of-the-moon/',
        type: 'museum',
        note: 'Curatorial feature on the Great Ziggurat of Ur where Nabonidus buried his cylinders.',
      },
      {
        title: 'Nabonidus: The First Archaeologist',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-near-eastern-world/nabonidus-the-first-archaeologist/',
        type: 'reference',
        note: 'Profile of Babylon’s antiquarian king, his ten-year stay in Tayma, and Belshazzar’s regency.',
      },
      {
        title: 'Ur(i) (Place 912985)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/912985',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for Tell el-Muqayyar (ancient Ur).',
      },
    ],
  },

  // =========================================================================
  // 18. ELEPHANTINE ARAMAIC PAPYRI
  // =========================================================================
  'elephantine-papyri-sanballat': {
    keyFacts: [
      {
        label: 'Material & Corpus',
        value: 'Hundreds of 5th-c. BC Imperial Aramaic papyri & ostraca',
      },
      {
        label: 'Key Document',
        value: '407 BC Petition to Bagohi (Berlin P. 13495 / TAD A4.7)',
      },
      {
        label: 'Named Figures',
        value: 'High Priest Johanan & sons of Sanballat, governor of Samaria',
      },
      {
        label: 'Passover Text',
        value: '419 BC Passover Papyrus ordering 7-day Unleavened Bread feast',
      },
      {
        label: 'Collections',
        value: 'Neues Museum (Berlin), Brooklyn Museum, Bodleian & Cairo',
      },
    ],
    externalSources: [
      {
        title: 'Elephantine Papyri and Ostraca',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Elephantine_papyri_and_ostraca',
        type: 'encyclopedia',
        note: 'Overview of the Jewish Nile garrison, Temple of YHW, Passover Papyrus, and Sanballat letter.',
      },
      {
        title: 'Jewish Documents of the Time of Ezra (A. E. Cowley)',
        publisher: 'Internet Archive (Primary Publication)',
        url: 'https://archive.org/details/jewishdocumentso00cowluoft',
        type: 'primary-source',
        note: 'Classic English translation of the Elephantine Aramaic papyri and the 407 BC Bagohi petition.',
      },
      {
        title: 'Multicultural Elephantine',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/exhibits-events/multicultural-elephantine/',
        type: 'museum',
        note: 'Exhibition overview of Jewish, Egyptian, and Persian life on the Nile border island.',
      },
      {
        title: 'Elephantine (Place 786021)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/786021',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for ancient Yeb (Elephantine Island at Aswan).',
      },
    ],
  },

  // =========================================================================
  // 19. ROYAL PALACE OF DARIUS & XERXES AT SUSA
  // =========================================================================
  'susa-palace-darius-xerxes': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: '12-hectare raised citadel; 109 × 109 m 36-column Apadana hall',
      },
      {
        label: 'Builders & Date',
        value: 'Built by Darius I (522–486 BC) & completed by Xerxes I (Ahasuerus)',
      },
      {
        label: 'Key Architecture',
        value: 'King’s Gate, outer/inner courts & garden matching Esther 1–6',
      },
      {
        label: 'Masterpieces',
        value: 'Glazed-brick Frieze of Archers & colossal double-bull capitals',
      },
      {
        label: 'Heritage & Museum',
        value: 'UNESCO World Heritage Site #1455 (Iran) & Musée du Louvre',
      },
    ],
    externalSources: [
      {
        title: 'Palace of Darius in Susa',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Palace_of_Darius_in_Susa',
        type: 'encyclopedia',
        note: 'Architectural plan of the Apadana, Foundation Charter DSf, and French excavations.',
      },
      {
        title: 'Frieze of Archers from the Palace of Darius at Susa (AOD 487)',
        publisher: 'Musée du Louvre',
        url: 'https://collections.louvre.fr/en/ark:/53355/cl010170853',
        type: 'museum',
        note: 'Official Louvre catalog record for the glazed-brick Persian Immortals frieze from Susa.',
      },
      {
        title: 'Early Works on the Acropolis at Susa',
        publisher: 'Penn Museum (Expedition Magazine)',
        url: 'https://www.penn.museum/sites/expedition/early-works-on-the-acropolis-at-susa/',
        type: 'museum',
        note: 'Archaeological retrospective on Susa’s Elamite and Achaemenid royal excavations.',
      },
      {
        title: 'Susa (Place 912936)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/912936',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for ancient Shushan (Susa) in Khuzestan.',
      },
    ],
  },

  // =========================================================================
  // 20. TEL SHILOH TABERNACLE EXCAVATIONS
  // =========================================================================
  'shiloh-tabernacle-excavations': {
    keyFacts: [
      {
        label: 'Peak Sanctuary Era',
        value: 'Iron Age I highland cultic center (c. 1200–1050 BC)',
      },
      {
        label: 'Public Storehouses',
        value: '2-story pillared rooms packed with collared-rim tithe pithoi',
      },
      {
        label: 'Sacrificial Bones',
        value: 'Favissae of sheep/goat/cattle bones (0 pig; right-side forelimbs)',
      },
      {
        label: 'Destruction Layer',
        value: 'Site-wide fiery destruction c. 1050 BC (cf. Ps 78:60; Jer 7:12)',
      },
      {
        label: 'Excavations',
        value: 'Danish (1922–32), Finkelstein (1981–84) & ABR (2017–present)',
      },
    ],
    externalSources: [
      {
        title: 'Shiloh (Biblical City)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Shiloh_(biblical_city)',
        type: 'encyclopedia',
        note: 'Stratigraphic history from Middle Bronze ramparts through Iron Age I destruction.',
      },
      {
        title: 'Shiloh',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/shiloh/',
        type: 'encyclopedia',
        note: 'Scholarly overview of Shiloh’s central sanctuary role in Joshua, Judges, 1 Samuel, and Jeremiah.',
      },
      {
        title: 'Evidence of Shiloh’s Destruction',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/news/evidence-of-shilohs-destruction-gone-missing/',
        type: 'excavation-report',
        note: 'Field discussion of Shiloh’s Iron Age I destruction debris and excavation history.',
      },
      {
        title: 'The Archaeology of the Israelite Settlement (Israel Finkelstein)',
        publisher: 'Internet Archive',
        url: 'https://archive.org/details/archaeologyofisr0000fink_a2m0',
        type: 'excavation-report',
        note: 'Finkelstein’s foundational highland survey analyzing his 1981–1984 Shiloh excavations.',
      },
    ],
  },

  // =========================================================================
  // 21. SERABIT EL-KHADIM PROTO-SINAITIC INSCRIPTIONS
  // =========================================================================
  'serabit-el-khadim-proto-sinaitic': {
    keyFacts: [
      {
        label: 'Corpus & Media',
        value: '~40 sandstone rock-cut & votive sphinx carvings (Sinai mines)',
      },
      {
        label: 'Breakthrough',
        value: 'World’s earliest known Semitic alphabet (c. 1850–1500 BC)',
      },
      {
        label: 'Decipherment',
        value: 'Alan Gardiner (1916): acrophonic signs reading “l-b-ʿ-l-t”',
      },
      {
        label: 'Legacy',
        value: 'Direct ancestor of Paleo-Hebrew, Phoenician, Greek & Latin scripts',
      },
      {
        label: 'Collections',
        value: 'In situ Sinai; British Museum (EA 41748), Cairo & Harvard HMANE',
      },
    ],
    externalSources: [
      {
        title: 'Proto-Sinaitic Script',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Proto-Sinaitic_script',
        type: 'encyclopedia',
        note: 'Sign-by-sign chart showing the evolution from Egyptian hieroglyphs to Semitic alphabets.',
      },
      {
        title: 'Researches in Sinai (W. M. Flinders Petrie, 1906)',
        publisher: 'Internet Archive (Primary Publication)',
        url: 'https://archive.org/details/researchesinsina00petruoft',
        type: 'excavation-report',
        note: 'Petrie’s original field publication of the Serabit el-Khadim Hathor temple and inscriptions.',
      },
      {
        title: 'Who Really Invented the Alphabet?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/daily-life-and-practice/who-really-invented-the-alphabet-illiterate-miners-or-educated-sophisticates/',
        type: 'reference',
        note: 'Epigraphic debate over the Canaanite miners at Serabit el-Khadim and dating of the script.',
      },
      {
        title: 'Serabit el-Khadim (Place 816186710)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/816186710',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for the ancient Sinai turquoise mining plateau.',
      },
    ],
  },

  // =========================================================================
  // 22. AMARNA LETTERS (LATE BRONZE CANAAN)
  // =========================================================================
  'amarna-letters-canaan': {
    keyFacts: [
      {
        label: 'Archive Size',
        value: '382 clay cuneiform tablets (~350 royal diplomatic letters)',
      },
      {
        label: 'Date & Language',
        value: 'c. 1360–1332 BC; Peripheral Akkadian with Canaanite glosses',
      },
      {
        label: 'Jerusalem Letters',
        value: 'EA 285–290 from Abdi-Heba of Urusalim warning of the Habiru',
      },
      {
        label: 'Canaanite Cities',
        value: 'Shechem, Gezer, Megiddo, Hazor, Lachish & Ashkelon attested',
      },
      {
        label: 'Collections',
        value: 'Berlin (203), British Museum (95), Cairo (49) & Louvre (7)',
      },
    ],
    externalSources: [
      {
        title: 'Amarna Letters',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Amarna_letters',
        type: 'encyclopedia',
        note: 'Comprehensive index of EA 1–382, international great-king diplomacy, and Canaanite vassals.',
      },
      {
        title: 'Jerusalem in the Amarna Letters',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/jerusalem-in-the-amarna-letters/',
        type: 'primary-source',
        note: 'Scholarly commentary on Abdi-Heba’s 14th-century BC letters from Late Bronze Jerusalem.',
      },
      {
        title: 'Bible Artifacts Found Outside the Trench: The Amarna Tablets',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-artifacts/artifacts-and-the-bible/bible-artifacts-found-outside-the-trench-the-amarna-tablets/',
        type: 'reference',
        note: 'Discovery history and historical insights into pre-Israelite Canaan and the Habiru.',
      },
      {
        title: 'Akhetaten / Tell el-Amarna (Place 149576487)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/149576487',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for Pharaoh Akhenaten’s capital in Middle Egypt.',
      },
    ],
  },

  // =========================================================================
  // 23. MARI & NUZI CUNEIFORM ARCHIVES
  // =========================================================================
  'nuzi-and-mari-tablets': {
    keyFacts: [
      {
        label: 'Mari Archive',
        value: '~25,000 Old Babylonian tablets (c. 1810–1760 BC, Zimri-Lim)',
      },
      {
        label: 'Nuzi Archive',
        value: '~5,000 Hurrian–Akkadian family & legal contracts (15th c. BC)',
      },
      {
        label: 'Genesis Parallels',
        value: 'Surrogacy, heir adoption, deathbed blessings & Amorite names',
      },
      {
        label: 'Mari Prophecy',
        value: '50+ early Near Eastern prophetic letters & covenant donkey-rites',
      },
      {
        label: 'Collections',
        value: 'Musée du Louvre, Damascus, Harvard HMANE & Penn Museum',
      },
    ],
    externalSources: [
      {
        title: 'Mari Texts',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Mari_texts',
        type: 'encyclopedia',
        note: 'Overview of the 25,000 Palace of Zimri-Lim cuneiform letters, treaties, and prophecies.',
      },
      {
        title: 'The Investiture of Zimri-Lim — Palace of Mari (AO 19826)',
        publisher: 'Musée du Louvre',
        url: 'https://collections.louvre.fr/en/ark:/53355/cl010144553',
        type: 'museum',
        note: 'Official Louvre record for the monumental wall painting from Mari’s royal archive palace.',
      },
      {
        title: 'OIP 57: Nuzi Personal Names (Ignace J. Gelb et al.)',
        publisher: 'University of Chicago ISAC',
        url: 'https://isac.uchicago.edu/research/publications/oip/oip-57-nuzi-personal-names',
        type: 'primary-source',
        note: 'Open-access reference corpus cataloging Hurrian and Semitic names from the Nuzi tablets.',
      },
      {
        title: 'The Nuzi Tablets',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-artifacts/artifacts-and-the-bible/the-nuzi-tablets/',
        type: 'reference',
        note: 'Balanced evaluation of Nuzi legal parallels to Genesis 15–31 and modern scholarly nuance.',
      },
    ],
  },

  // =========================================================================
  // 24. EKRON ROYAL DEDICATORY INSCRIPTION
  // =========================================================================
  'ekron-royal-dedicatory-inscription': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Carved rectangular limestone block, 39 × 60 × 26 cm',
      },
      {
        label: 'Script & Date',
        value: '5 lines (71 letters) in Phoenician script (KAI 286); c. 680 BC',
      },
      {
        label: 'Key Inscription',
        value: 'Temple built by “Ikausu [Achish], son of Padi... ruler of Ekron”',
      },
      {
        label: 'Excavation',
        value: 'Temple Complex 650, Tel Miqne; Gitin & Dothan (1996)',
      },
      {
        label: 'Museum Inventory',
        value: 'Israel Museum, Jerusalem (IAA 1997-2912)',
      },
    ],
    externalSources: [
      {
        title: 'Ekron Royal Dedicatory Inscription',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Ekron_Royal_Dedicatory_Inscription',
        type: 'encyclopedia',
        note: 'Full text, translation, five-king Philistine genealogy, and Assyrian annals synchronisms.',
      },
      {
        title: 'W. F. Albright Institute of Archaeological Research (Tel Miqne–Ekron)',
        publisher: 'Albright Institute, Jerusalem',
        url: 'https://aiar.org/',
        type: 'excavation-report',
        note: 'Institutional home of co-director Seymour Gitin and the Tel Miqne–Ekron Excavation Project.',
      },
      {
        title: 'Ekron',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/dictionary/ekron/',
        type: 'encyclopedia',
        note: 'Biblical and archaeological profile of the Philistine Pentapolis oil-production capital.',
      },
      {
        title: 'Ekron / Tel Miqne (Place 687888)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/687888',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for ancient Philistine Ekron.',
      },
    ],
  },

  // =========================================================================
  // 25. KARNAK BUBASTITE PORTAL (SHISHAK RELIEF)
  // =========================================================================
  'karnak-shishak-relief': {
    keyFacts: [
      {
        label: 'Monument & Site',
        value: 'Sandstone triumphal wall relief, Precinct of Amun-Re, Karnak',
      },
      {
        label: 'Pharaoh & Date',
        value: 'Pharaoh Shoshenq I (biblical Shishak), 22nd Dynasty, c. 925 BC',
      },
      {
        label: 'Topographical List',
        value: '150+ Levantine city name-rings: Megiddo, Gibeon, Arad, Socoh',
      },
      {
        label: 'Field Corroboration',
        value: 'Matched by Shoshenq I’s own victory stele excavated at Megiddo',
      },
      {
        label: 'Documentation',
        value: 'Identified by Champollion (1828); Chicago Epigraphic Survey (1954)',
      },
    ],
    externalSources: [
      {
        title: 'Bubastite Portal',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Bubastite_Portal',
        type: 'encyclopedia',
        note: 'Overview of the Karnak relief architecture, town-ring list, and 1 Kings 14 synchronism.',
      },
      {
        title: 'OIP 74: Reliefs and Inscriptions at Karnak, Vol. III — The Bubastite Portal',
        publisher: 'University of Chicago ISAC',
        url: 'https://isac.uchicago.edu/research/publications/oip/reliefs-and-inscriptions-karnak-volume-iii-bubastite-portal',
        type: 'primary-source',
        note: 'Authoritative Epigraphic Survey plate volume recording every surviving hieroglyphic ring.',
      },
      {
        title: 'Shishak’s Campaign: A Meeting of Archaeology and the Bible',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/people-cultures-in-the-bible/people-in-the-bible/shishaks-campaign-a-meeting-of-archaeology-and-the-bible/',
        type: 'excavation-report',
        note: 'Historical synthesis reconstructing Shoshenq I’s c. 925 BC invasion route across Judah and Israel.',
      },
      {
        title: 'Shishak’s Campaign (Interactive Map)',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/map-gallery/shishaks-campaign',
        type: 'reference',
        note: 'Mapped route of the towns listed on Karnak’s Bubastite Portal across Canaan.',
      },
    ],
  },

  // =========================================================================
  // 26. LMLK ROYAL STORAGE JAR HANDLES
  // =========================================================================
  'lmlk-royal-jar-handles': {
    keyFacts: [
      {
        label: 'Corpus & Vessel',
        value: '2,000+ stamped handles from standardized 45-liter storage jars',
      },
      {
        label: 'Key Inscription',
        value: 'Paleo-Hebrew “LMLK” (“Belonging to the King”) + winged emblem',
      },
      {
        label: 'Four Royal Cities',
        value: 'Hebron (ḥbrn), Socoh (śwkh), Ziph (zyp) & mmšt royal depot',
      },
      {
        label: 'Stratigraphic Anchor',
        value: '400+ handles sealed under Sennacherib’s 701 BC Lachish Level III',
      },
      {
        label: 'Clay Provenance',
        value: 'Neutron analysis traces nearly all jars to one Shephelah kiln hub',
      },
    ],
    externalSources: [
      {
        title: 'LMLK Seal',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/LMLK_seal',
        type: 'encyclopedia',
        note: 'Typology of 4-winged scarab and 2-winged sun-disk stamps, cities, and distribution maps.',
      },
      {
        title: 'Hezekiah’s Religious Reform in the Bible and Archaeology',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-israel/hezekiah-religious-reform-in-the-bible-and-archaeology/',
        type: 'reference',
        note: 'Historical context of Hezekiah’s royal administration, stockpiling, and 701 BC defense.',
      },
      {
        title: 'Tel Lachish National Park',
        publisher: 'Israel Nature and Parks Authority',
        url: 'https://en.parks.org.il/reserve-park/tel-lachish-national-park/',
        type: 'reference',
        note: 'Official guide to Judah’s second-largest fortress where intact LMLK jars were sealed in 701 BC.',
      },
      {
        title: 'Tel Lachish (Place 687951)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/687951',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for Lachish, key stratigraphic anchor for LMLK dating.',
      },
    ],
  },

  // =========================================================================
  // 27. EN-GEDI CHARRED LEVITICUS SCROLL
  // =========================================================================
  'en-gedi-leviticus-scroll': {
    keyFacts: [
      {
        label: 'Material & State',
        value: 'Carbonized 5 cm parchment scroll burned in synagogue fire c. AD 600',
      },
      {
        label: 'Virtual Unwrapping',
        value: '3D X-ray micro-CT & software by W. Brent Seales (Univ. of Kentucky)',
      },
      {
        label: 'Textual Witness',
        value: '35 lines of Leviticus 1:1–9 & 2:1–11; 100% identical to Masoretic',
      },
      {
        label: 'Dating',
        value: 'C-14 dated 210–390 AD (paleography 1st–2nd c. AD); oldest ark Torah',
      },
      {
        label: 'Collection',
        value: 'Israel Antiquities Authority (excavated 1970; unwrapped 2015–16)',
      },
    ],
    externalSources: [
      {
        title: 'En-Gedi Scroll',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/En-Gedi_Scroll',
        type: 'encyclopedia',
        note: 'Overview of the 1970 ark discovery, micro-CT virtual unwrapping, and Masoretic identity.',
      },
      {
        title: 'From Damage to Discovery via Virtual Unwrapping: Reading the Scroll from En-Gedi',
        publisher: 'Science Advances / NIH PubMed Central (Seales et al., 2016)',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5031465/',
        type: 'excavation-report',
        note: 'Open-access peer-reviewed primary publication unveiling the digitally unrolled Leviticus text.',
      },
      {
        title: 'En-Gedi Ancient Synagogue',
        publisher: 'Israel Nature and Parks Authority',
        url: 'https://en.parks.org.il/new/en-gedi-ancient-synagogue/',
        type: 'reference',
        note: 'Official heritage guide to the Dead Sea oasis synagogue where the charred scroll was found.',
      },
      {
        title: 'En-Gedi Archaeological Site Profile',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/dig/en-gedi/',
        type: 'excavation-report',
        note: 'Field summary of En-Gedi’s Dead Sea oasis excavations and ancient Jewish village.',
      },
    ],
  },

  // =========================================================================
  // 28. ALEPPO & LENINGRAD CODICES
  // =========================================================================
  'aleppo-and-leningrad-codices': {
    keyFacts: [
      {
        label: 'Aleppo Codex',
        value: 'Copied c. AD 920–930 in Tiberias by Aaron ben Asher (295 leaves left)',
      },
      {
        label: 'Leningrad Codex',
        value: 'Copied AD 1008 in Cairo by Samuel ben Jacob (491 leaves; complete)',
      },
      {
        label: 'Textual Apparatus',
        value: 'Full Tiberian vowel points, cantillation & Masoretic marginalia',
      },
      {
        label: 'Modern Legacy',
        value: 'Base text of BHS, BHQ, NIV, ESV, NRSV & modern Hebrew Bibles',
      },
      {
        label: 'Collections',
        value: 'Shrine of the Book (Jerusalem) & National Library of Russia',
      },
    ],
    externalSources: [
      {
        title: 'Aleppo Codex',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Aleppo_Codex',
        type: 'encyclopedia',
        note: 'History of Aaron ben Asher’s Tiberian crown manuscript, Maimonides’ praise, and 1947 rescue.',
      },
      {
        title: 'Leningrad Codex',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Leningrad_Codex',
        type: 'encyclopedia',
        note: 'Overview of the oldest complete Hebrew Bible (AD 1008, Firkovich B 19 A) in St. Petersburg.',
      },
      {
        title: 'The Aleppo Codex Online (Complete Digital Edition)',
        publisher: 'Yad Izhak Ben-Zvi Institute',
        url: 'https://www.aleppocodex.org/',
        type: 'primary-source',
        note: 'Official high-resolution digital archive of all surviving folios of the Aleppo Codex.',
      },
      {
        title: 'The Leningrad Codex (Codex Leningradensis Digital Facsimile)',
        publisher: 'Internet Archive (West Semitic Research / NLR)',
        url: 'https://archive.org/details/Leningrad_Codex',
        type: 'primary-source',
        note: 'Open-access photographic facsimile of the complete 491-folio Leningrad Codex.',
      },
    ],
  },
};
