import type { ArchaeologicalDiscovery, EntityEnrichment } from '../types/atlas';

/**
 * Expanded catalog of 28 major Second Temple, Gospel, Early Manuscript, and
 * Apostolic Church archaeological discoveries with museum-placard key facts
 * and live-verified authoritative external citations.
 */
export const EXPANDED_NT_DISCOVERIES: ArchaeologicalDiscovery[] = [
  // =========================================================================
  // SECOND TEMPLE & GOSPELS (1–11)
  // =========================================================================
  {
    id: 'yehohanan-crucifixion-heel-bone',
    title: 'Yehohanan Crucified Heel Bone & Ossuary',
    siteName: 'Giv’at ha-Mivtar Burial Cave I',
    modernLocation: 'Northern Jerusalem, Israel',
    country: 'Israel',
    lat: 31.8031,
    lng: 35.2313,
    category: 'artifact',
    era: 'second-temple-gospels',
    dateCreated: '1st century AD (c. AD 7–66)',
    yearSort: 35,
    discoveryYear: '1968',
    discoverer:
      'Vassilios Tzaferis (Israel Department of Antiquities); osteology by Nicu Haas (1970) & Joe Zias / Eliezer Sekeles (1985)',
    currentLocation:
      'The Israel Museum, Jerusalem (original ossuary & cast; curated by Israel Antiquities Authority)',
    summary:
      'A first-century Jewish limestone ossuary containing the right heel bone (calcaneus) of a young man named Yehohanan still pierced laterally by an 11.5 cm wrought-iron nail—the only undisputed skeletal evidence of Roman crucifixion from antiquity.',
    biblicalSignificance:
      'Provides chilling, direct osteological confirmation of the Gospel accounts of Roman crucifixion in first-century Judea (Matt 27:35; John 20:25), proving both that Roman executioners drove iron spikes through victims’ feet and that executed Judeans could still receive honorable family burial in rock-cut tombs with ossuaries (cf. Joseph of Arimathea, Matt 27:57–60).',
    keyFindings: [
      'A 11.5 cm wrought-iron spike penetrated the right calcaneus laterally from outside to inside; its bent, hooked tip—probably deflected by a knot in the upright wooden beam—prevented executioners from extracting the nail for reuse.',
      'Microscopic paleobotanical analysis revealed a small flat plaque of olive wood (Olea europaea) pinned between the nail head and the outer heel bone (functioning as a washer to stop the foot tearing free) and traces of wood from the cross near the tip.',
      'The soft limestone ossuary bore a scratched Hebrew/Aramaic inscription identifying the deceased as “Yehohanan ben Hagkol” (יהוחנן בן הגקול), a Jewish male aged roughly 24–28 years.',
      'Re-examination in 1985 overturned earlier claims that Yehohanan’s legs were broken or both heels pierced by one spike, demonstrating instead that his feet were likely nailed separately to the sides of the upright stipes.',
    ],
    scholarlyNote:
      'While a 2021 Roman-era burial at Fenstanton in Cambridgeshire (UK) also yielded a calcaneus pierced by a nail and has been proposed as a second probable crucifixion case, Yehohanan remains the premier, universally accepted skeletal witness from 1st-century Judea. In accordance with Israeli policy regarding human remains, the original bone was reburied after comprehensive study; the ossuary and an exact cast with the iron nail are exhibited in Jerusalem.',
    churchIds: ['jerusalem'],
    scriptureRefs: [
      {
        bookId: 'matthew',
        chapter: 27,
        verseStart: 35,
        label: 'Matt 27:35',
        note: 'Roman soldiers crucify Jesus outside Jerusalem under Pontius Pilate.',
      },
      {
        bookId: 'john',
        chapter: 20,
        verseStart: 25,
        label: 'John 20:25',
        note: 'Thomas’s reference to the mark of the nails confirms iron-nail crucifixion practice in Judea.',
      },
      {
        bookId: 'luke',
        chapter: 23,
        verseStart: 50,
        verseEnd: 53,
        label: 'Luke 23:50–53',
        note: 'Joseph of Arimathea receives Pilate’s permission to place a crucified victim in a rock-cut tomb.',
      },
    ],
    geoAliases: ["Giv'at ha-Mivtar", 'Givat HaMivtar', 'Jerusalem'],
    confidence: 'confirmed',
  },

  {
    id: 'arch-of-titus-menorah-relief',
    title: 'Arch of Titus Menorah & Temple Spoils Relief',
    siteName: 'Via Sacra (Summa Sacra Via), Roman Forum',
    modernLocation: 'Rome, Lazio, Italy',
    country: 'Italy',
    lat: 41.8907,
    lng: 12.4886,
    category: 'artifact',
    era: 'second-temple-gospels',
    dateCreated: 'c. AD 81',
    yearSort: 81,
    discoveryYear: 'Standing monument (restored 1821–1824 by Giuseppe Valadier; pigment survey 2012)',
    discoverer:
      'Erected by Emperor Domitian; polychromy verified by Yeshiva University Digital Restoration Project (Steven Fine & Peter Schertz)',
    currentLocation: 'In situ on the Via Sacra overlooking the Roman Forum, Rome, Italy',
    summary:
      'A monumental marble triumphal arch erected in Rome by Emperor Domitian to honor his brother Titus’s victory over Judea, preserving the only contemporary eyewitness sculpture of sacred furnishings looted from Herod’s Temple in AD 70.',
    biblicalSignificance:
      'Offers vivid, dated imperial testimony to the catastrophic Roman destruction of Jerusalem and the Second Temple foretold by Jesus in the Olivet Discourse (Matt 24:2; Luke 21:5–6, 20–24), visually capturing the moment the Temple’s gold vessels were paraded down Rome’s streets in the Flavian triumph of AD 71.',
    keyFindings: [
      'The south interior bay relief (~2.0 × 3.85 m) depicts laurel-crowned Roman soldiers carrying the massive seven-branched golden menorah, the Table of the Showbread, ritual goblets, and two silver Temple trumpets (hatzotzrot).',
      'The north interior relief portrays Titus riding a four-horse triumphal quadriga crowned by winged Victory (Victoria), accompanied by the personifications of Honor and Valor—mirroring Josephus’s eyewitness account (Jewish War 7.123–157).',
      'In 2012, UV-VIS reflectance spectrometry conducted by the Yeshiva University Arch of Titus Digital Restoration Project detected microscopic traces of yellow ochre pigment on the carved menorah arms, proving the relief was originally painted gold.',
      'The attic Latin dedicatory inscription honors the deified Titus (DIVO TITO) from “the Senate and People of Rome,” establishing a construction date shortly after Titus’s death in AD 81.',
    ],
    scholarlyNote:
      'Scholars note that the menorah’s stepped octagonal base adorned with sea monsters and eagles likely reflects either a Roman triumphal ferculum (carrying box) or Flavian artistic conventions rather than the tripod base described in Exodus and Second Temple depictions—yet the relief remains our closest surviving visual witness to the Temple’s sacred artifacts.',
    churchIds: ['rome', 'jerusalem'],
    scriptureRefs: [
      {
        bookId: 'luke',
        chapter: 21,
        verseStart: 5,
        verseEnd: 6,
        label: 'Luke 21:5–6',
        note: 'Jesus predicts that not one stone of the adorned Temple will be left upon another.',
      },
      {
        bookId: 'luke',
        chapter: 21,
        verseStart: 20,
        verseEnd: 24,
        label: 'Luke 21:20–24',
        note: 'Prophecy of Jerusalem surrounded by armies, its fall, and the trampling of the city by Gentiles.',
      },
      {
        bookId: 'matthew',
        chapter: 24,
        verseStart: 1,
        verseEnd: 2,
        label: 'Matt 24:1–2',
        note: 'Jesus declares the coming total demolition of the Herodian Temple complex.',
      },
    ],
    geoAliases: ['Rome', 'Roman Forum', 'Via Sacra', 'Jerusalem'],
    confidence: 'confirmed',
  },

  {
    id: 'temple-trumpeting-place-inscription',
    title: 'Temple “Place of Trumpeting” Inscription',
    siteName: 'Southwestern Corner of the Temple Mount',
    modernLocation: 'Old City, Jerusalem, Israel',
    country: 'Israel',
    lat: 31.7759,
    lng: 35.2345,
    category: 'inscription',
    era: 'second-temple-gospels',
    dateCreated: '1st century AD (prior to AD 70)',
    yearSort: 30,
    discoveryYear: '1968',
    discoverer: 'Benjamin Mazar (Hebrew University & Israel Exploration Society)',
    currentLocation:
      'The Israel Museum, Jerusalem (original); full-scale replica in situ at Jerusalem Archaeological Park',
    summary:
      'A colossal carved Herodian limestone parapet block inscribed in crisp Square Hebrew “To the place of trumpeting to [declare],” hurled down onto the paved street below when Roman legionaries dismantled the Temple Mount in AD 70.',
    biblicalSignificance:
      'Physically corroborates both the monumental masonry of Herod’s Temple admired by the disciples (Mark 13:1–2) and its violent overthrow in AD 70, while illuminating the exact priestly Sabbath-announcing ritual performed from the southwestern pinnacle overlooking Jerusalem.',
    keyFindings: [
      'Measures roughly 2.43 m long and 1 m high, with a dressed exterior corner molding and a recessed niche carved into the inner face where a priest stood sheltered from the wind.',
      'Carved in formal 1st-century Square Hebrew script reading לבית התקיעה להכ[...] (Lebeit ha-Teki’ah le-ha[khriz]), “To the place of trumpeting to [declare / distinguish].”',
      'Found face-down amidst a dense destruction layer of toppled Herodian ashlars crushing the flagstones of the street directly beneath the Temple Mount’s southwestern corner.',
      'Matches Flavius Josephus’s exact report (Jewish War 4.582) of a rooftop station atop the Temple chambers where a priest sounded the trumpet each Friday afternoon and Saturday evening to proclaim the opening and closing of the Sabbath.',
    ],
    scholarlyNote:
      'Because the stone breaks off mid-word after the letters לה (lamed-he, plus a faint vertical stroke), epigraphers reconstruct the concluding infinitive either as להכריז (“to declare [the Sabbath]”) or להבדיל (“to distinguish [between holy and profane]”). Both restorations point identically to the priestly Sabbath signal.',
    churchIds: ['jerusalem'],
    scriptureRefs: [
      {
        bookId: 'mark',
        chapter: 13,
        verseStart: 1,
        verseEnd: 2,
        label: 'Mark 13:1–2',
        note: 'The disciples marvel at the Temple’s massive stones; Jesus foretells every stone will be thrown down.',
      },
      {
        bookId: 'luke',
        chapter: 4,
        verseStart: 9,
        label: 'Luke 4:9',
        note: 'Mentions the towering pinnacle (pterygion) of the Jerusalem Temple overlooking the valleys below.',
      },
      {
        bookId: 'numbers',
        chapter: 10,
        verseStart: 10,
        label: 'Num 10:10',
        note: 'Torah mandate for priests to blow silver trumpets over festivals and sacred assemblies.',
      },
    ],
    geoAliases: ['Temple Mount', 'Jerusalem', 'Ophel', 'Southern Wall'],
    confidence: 'confirmed',
  },

  {
    id: 'theodotus-synagogue-inscription',
    title: 'Theodotus Synagogue Dedication Inscription',
    siteName: 'City of David (Mount Ophel)',
    modernLocation: 'Wadi Hilweh / City of David, Jerusalem, Israel',
    country: 'Israel',
    lat: 31.7736,
    lng: 35.2361,
    category: 'inscription',
    era: 'second-temple-gospels',
    dateCreated: 'Late 1st century BC – 1st century AD (pre-AD 70)',
    yearSort: 25,
    discoveryYear: '1913',
    discoverer: 'Raymond Weill (Baron Edmond de Rothschild Expedition)',
    currentLocation: 'Rockefeller Archaeological Museum, Jerusalem (Israel Antiquities Authority)',
    summary:
      'A ten-line Greek limestone dedicatory plaque recovered from a cistern south of the Temple Mount, recording how the priest Theodotus son of Vettenus built a synagogue complete with guest chambers and ritual water facilities for foreign pilgrims.',
    biblicalSignificance:
      'Stands as the earliest undisputed epigraphic proof of a pre-AD 70 synagogue inside Jerusalem, directly illuminating Luke’s account of Greek-speaking diaspora synagogues—such as the “Synagogue of the Freedmen” that debated Stephen (Acts 6:9)—operating alongside the Temple.',
    keyFindings: [
      'The 75 × 41 cm limestone block bears ten lines of elegant early Roman Koine Greek naming “Theodotos, son of Vettenos, priest and archisynagogos, son of an archisynagogos, grandson of an archisynagogos.”',
      'Explicitly defines the pre-70 synagogue’s twin functions: “for the reading of the Law and for the teaching of the commandments” (cistern-fed water installations and hostel rooms served visiting diaspora pilgrims).',
      'The father’s Latinate family name, Vettenus (Vettienus), closely connects the founder to Roman-Jewish freedmen families—prompting many historians to link this plaque directly to the “Synagogue of the Freedmen” in Acts 6:9.',
      'Confirmed archaeologically alongside nearby rock-cut mikva’ot and water conduits in the City of David that diaspora communities maintained vibrant Greek-language study houses steps from the Temple Mount.',
    ],
    scholarlyNote:
      'Although the inscription was discovered out of primary architectural context inside a filled-in cistern rather than attached to a standing wall, its Herodian-period paleography, pre-70 archaeological stratum, and explicit mention of diaspora pilgrimage to Jerusalem secure a strong scholarly consensus dating it before AD 70.',
    churchIds: ['jerusalem'],
    scriptureRefs: [
      {
        bookId: 'acts',
        chapter: 6,
        verseStart: 9,
        label: 'Acts 6:9',
        note: 'Members of the Synagogue of the Freedmen—Greek-speaking diaspora Jews in Jerusalem—dispute with Stephen.',
      },
      {
        bookId: 'luke',
        chapter: 4,
        verseStart: 16,
        verseEnd: 21,
        label: 'Luke 4:16–21',
        note: 'Reflects the exact synagogue practice attested by Theodotus: public reading of Torah/Scripture and teaching.',
      },
      {
        bookId: 'acts',
        chapter: 13,
        verseStart: 15,
        label: 'Acts 13:15',
        note: 'Mentions synagogue rulers (archisynagogoi), the exact hereditary title borne by Theodotus.',
      },
    ],
    geoAliases: ['City of David', 'Ophel', 'Jerusalem'],
    confidence: 'confirmed',
  },

  {
    id: 'masada-fortress-and-synagogue',
    title: 'Masada Herodian Fortress, Siege Works & Synagogue',
    siteName: 'Masada (Horvat Metzada)',
    modernLocation: 'Judean Desert overlooking the Dead Sea, Israel',
    country: 'Israel',
    lat: 31.3156,
    lng: 35.3539,
    category: 'excavation',
    era: 'second-temple-gospels',
    dateCreated: '37 BC – AD 73/74',
    yearSort: 73,
    discoveryYear: '1838 (identified by Edward Robinson); 1963–1965 (major excavation)',
    discoverer: 'Yigael Yadin (Hebrew University of Jerusalem); later campaigns by Ehud Netzer & Guy Stiebel',
    currentLocation:
      'In situ at Masada National Park (UNESCO World Heritage Site); scrolls & artifacts in Israel Museum / IAA',
    summary:
      'Herod the Great’s dramatic cliff-top desert fortress-palace rising 400 meters above the Dead Sea, ringed by the best-preserved Roman siege works in the Mediterranean and containing a 1st-century synagogue with buried biblical scrolls.',
    biblicalSignificance:
      'Embodies both the architectural grandeur of King Herod’s Judean realm and the tragic climax of the First Jewish-Roman War following Jerusalem’s AD 70 devastation (Luke 21:20–24), while its synagogue genizah preserves 1st-century Hebrew manuscripts of Ezekiel 37, Genesis, Leviticus, Deuteronomy, and Psalms.',
    keyFindings: [
      'Herod’s builders engineered a three-tiered Northern Palace clinging to the sheer cliff, a Western Palace with mosaic floors, Roman caldarium baths, twelve rock-cut cisterns holding 40,000 cubic meters of floodwater, and a 1.4-km casemate wall.',
      'Rebels remodeled a northwestern casemate chamber into one of the world’s earliest excavated synagogues (10.5 × 12 m), installing tiered plastered benches facing Jerusalem and a back storage room.',
      'Beneath the synagogue’s back-room floor, Yadin uncovered a ritual genizah pit holding 1st-century leather scroll fragments of Ezekiel 37 (the Valley of Dry Bones vision of national restoration) and Deuteronomy 33–34, alongside Genesis, Leviticus, Psalms, and Ben Sira scrolls across the site.',
      'Below the plateau stand the remarkably intact stone circumvallation wall, eight legionary camps of Legio X Fretensis, and the monumental earthen assault ramp built by Governor Lucius Flavius Silva in AD 73/74.',
    ],
    scholarlyNote:
      'While the Roman siege, assault ramp, destruction fires, and inscribed Hebrew ostraca (“Ben Yair”) are archaeologically confirmed, historians actively debate the historicity of Josephus’s dramatic mass-suicide speech (Jewish War 7.320–406), noting that fewer than thirty skeletons were recovered across the summit and that Josephus drew on Greco-Roman rhetorical conventions.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: 'luke',
        chapter: 21,
        verseStart: 20,
        verseEnd: 24,
        label: 'Luke 21:20–24',
        note: 'Jesus’s stark warning of the Roman siege and devastation sweeping Judea in the First Revolt.',
      },
      {
        bookId: 'ezekiel',
        chapter: 37,
        verseStart: 1,
        verseEnd: 14,
        label: 'Ezek 37:1–14',
        note: 'A 1st-century parchment scroll of the Valley of Dry Bones was deliberately buried beneath Masada’s synagogue floor.',
      },
      {
        bookId: 'genesis',
        chapter: 46,
        verseStart: 7,
        verseEnd: 11,
        label: 'Gen 46:7–11',
        note: 'Biblical scroll fragments recovered at Masada align closely with the proto-Masoretic Hebrew text.',
      },
    ],
    geoAliases: ['Masada', 'Metzada', 'Judean Desert', 'Dead Sea'],
    confidence: 'confirmed',
  },

  {
    id: 'jerusalem-pilgrimage-stepped-street',
    title: 'Jerusalem Second Temple Pilgrimage Stepped Street',
    siteName: 'Tyropoeon (Central) Valley, City of David',
    modernLocation: 'City of David / Silwan, Jerusalem, Israel',
    country: 'Israel',
    lat: 31.7718,
    lng: 35.2353,
    category: 'excavation',
    era: 'second-temple-gospels',
    dateCreated: 'c. AD 30–31 (Prefecture of Pontius Pilate)',
    yearSort: 31,
    discoveryYear: '1894–1897 (Bliss & Dickie); 2013–present (full IAA excavation)',
    discoverer:
      'Frederick Jones Bliss & Archibald Dickie; Israel Antiquities Authority (Joe Uziel, Nahshon Szanton, Moran Hagbi & Ari Levy)',
    currentLocation: 'In situ in City of David Archaeological Park, Jerusalem; small finds at IAA / Israel Museum',
    summary:
      'A monumental 600-meter-long, 8-meter-wide stepped limestone boulevard ascending from the Pool of Siloam to the Temple Mount, dated by more than 100 coins sealed beneath its paving slabs to the governorship of Pontius Pilate.',
    biblicalSignificance:
      'Maps the exact ceremonial ascent walked by Jesus, his family, and hundreds of thousands of festival pilgrims climbing from the purification waters of Siloam to the Temple courts during Passover, Pentecost, and Tabernacles (John 9:7; Luke 2:41–46; Ps 122).',
    keyFindings: [
      'Constructed with alternating broad landings and shallow steps of massive dressed limestone flagstones (~10,000 tons of quarried stone) spanning ~600 m from the Pool of Siloam to the southwestern corner of the Temple Mount.',
      'Over 100 bronze coins excavated directly beneath the undisturbed paving slabs—the latest minted in AD 30–31 under Roman prefect Pontius Pilate—establish that the street was built during Jesus’s own lifetime rather than solely under Herod the Great.',
      'Beneath the street runs a massive subterranean rock-cut and vaulted stone drainage channel where Jewish rebels hid during the AD 70 sack, leaving cooking pots, intact coins, and a Roman gladius sword.',
      'Commercial stalls lining the street yielded a limestone liquid-measuring table (mensa ponderaria), standard stone scale weights, a public stepped podium, and a rare nine-compartment chalkstone vessel.',
    ],
    scholarlyNote:
      'The 2019 numismatic study by Donald T. Ariel, Nahshon Szanton, Moran Hagbi, and Joe Uziel (published in Tel Aviv) decisively linked the street’s construction to Pontius Pilate’s administration (AD 26–36), offering a nuanced picture of Pilate as an ambitious civic builder in Jerusalem alongside Josephus’s reports of his heavy-handed aqueduct funding.',
    churchIds: ['jerusalem'],
    scriptureRefs: [
      {
        bookId: 'john',
        chapter: 9,
        verseStart: 6,
        verseEnd: 7,
        label: 'John 9:6–7',
        note: 'Jesus sends the man born blind down from the Temple area to wash in the Pool of Siloam at the foot of this street.',
      },
      {
        bookId: 'luke',
        chapter: 2,
        verseStart: 41,
        verseEnd: 46,
        label: 'Luke 2:41–46',
        note: 'Jesus ascends with Passover pilgrims along Jerusalem’s festival approach to the Temple courts.',
      },
      {
        bookId: 'psalms',
        chapter: 122,
        verseStart: 1,
        verseEnd: 4,
        label: 'Ps 122:1–4',
        note: 'Songs of Ascents chanted by festival throngs climbing up to the gates of Jerusalem and the House of the Lord.',
      },
    ],
    geoAliases: ['City of David', 'Pool of Siloam', 'Tyropoeon Valley', 'Jerusalem'],
    confidence: 'confirmed',
  },

  {
    id: 'galilean-stone-water-jars',
    title: 'Galilean & Judean Chalkstone Ritual Water Jars (Klei Even)',
    siteName: 'Einot Amitai (ar-Reina) Workshop & Lower Galilee / Judea',
    modernLocation: 'ar-Reina (between Nazareth & Cana) and Jerusalem, Israel',
    country: 'Israel',
    lat: 32.7242,
    lng: 35.3164,
    category: 'artifact',
    era: 'second-temple-gospels',
    dateCreated: '1st century BC – 1st century AD',
    yearSort: 30,
    discoveryYear: '1980s–1990s (Hizma & Reina); 2016 (Einot Amitai cave quarry)',
    discoverer:
      'Yitzhak Magen (Judea); David Amit, Yardenna Alexandre, Yonatan Adler & Dennis Mizzi (Galilee workshops)',
    currentLocation: 'The Israel Museum, Jerusalem; Rockefeller Museum; IAA Regional Collections',
    summary:
      'Lathe-turned soft white chalkstone water jars (qalal) and hand-carved mugs mass-produced in underground Galilean and Judean quarry workshops because Jewish purity law regarded stone as impervious to Levitical defilement.',
    biblicalSignificance:
      'Directly authenticates the distinctive First-Century Jewish cultural detail preserved in the Gospel of John—the “six stone water jars... for the Jewish rites of purification, each holding twenty or thirty gallons” at Cana in Galilee (John 2:6)—as well as the heightened ritual-washing concerns reflected in Mark 7:3–4.',
    keyFindings: [
      'The 2016 excavation at Einot Amitai (ar-Reina, mere kilometers from Nazareth and traditional Cana) uncovered a large rock-cut quarry cave packed with chalkstone cores, unfinished mugs, and workshop waste proving local Galilean production.',
      'Large chalice-shaped krater jars (qalal) turned on heavy bow-driven or horizontal lathes reached 60–80 cm in height and held 40–80+ liters—closely matching John 2:6’s stated capacity.',
      'Under Leviticus 11:33 and Second Temple halakhic interpretation (m. Kelim 10:1), porous earthenware vessels that contracted impurity had to be shattered, whereas carved stone vessels could not become ritually unclean.',
      'Chalkstone vessel assemblages serve archaeologists as an unmistakable ethnic-religious marker of observant Jewish households from Capernaum, Magdala, and Nazareth to Jerusalem’s Upper City.',
    ],
    scholarlyNote:
      'Archaeological surveys led by Yonatan Adler and Roland Deines demonstrate that chalkstone vessel production peaked sharply between the late 1st century BC and the 1st century AD, confirming that meticulous domestic purity observance was not confined to Jerusalem’s priestly elite but flourished among ordinary Galilean villages.',
    churchIds: ['jerusalem'],
    scriptureRefs: [
      {
        bookId: 'john',
        chapter: 2,
        verseStart: 6,
        verseEnd: 7,
        label: 'John 2:6–7',
        note: 'Six stone water jars set aside for Jewish purification rites at the wedding in Cana of Galilee.',
      },
      {
        bookId: 'mark',
        chapter: 7,
        verseStart: 3,
        verseEnd: 4,
        label: 'Mark 7:3–4',
        note: 'Describes widespread Jewish ritual washings of hands, cups, pitchers, and vessels in the 1st century.',
      },
      {
        bookId: 'leviticus',
        chapter: 11,
        verseStart: 33,
        label: 'Lev 11:33',
        note: 'Torah statute requiring defiled clay vessels to be broken—motivating the turn to impervious chalkstone.',
      },
    ],
    geoAliases: ['Cana', 'Reina', 'Einot Amitai', 'Galilee', 'Nazareth'],
    confidence: 'confirmed',
  },

  {
    id: 'tyrian-shekel-and-tribute-coins',
    title: 'Tyrian Silver Shekels, Tiberius Denarii & Judean Prutot',
    siteName: 'Second Temple Jerusalem & Phoenician Mint of Tyre',
    modernLocation: 'Jerusalem, Israel & Tyre, Lebanon',
    country: 'Israel',
    lat: 31.7752,
    lng: 35.2321,
    category: 'artifact',
    era: 'second-temple-gospels',
    dateCreated: '126 BC – AD 66',
    yearSort: 28,
    discoveryYear: '19th–21st centuries (Qumran, Isfiya & Jerusalem hoards)',
    discoverer: 'Multiple Israel Antiquities Authority & numismatic excavations (Ya’akov Meshorer & Donald T. Ariel)',
    currentLocation: 'The Israel Museum, Jerusalem (Numismatics Wing); American Numismatic Society; British Museum',
    summary:
      'The three iconic coin denominations of Gospel-era Judea: high-purity silver Tyrian shekels mandated for the Jerusalem Temple tax, Roman silver denarii of Tiberius, and tiny bronze Hasmonean prutot (“widow’s mites”).',
    biblicalSignificance:
      'Illuminates the exact economic, political, and religious tensions behind Jesus’s encounters with money-changers in the Temple courts (Matt 17:24–27; 21:12), the trap over Caesar’s image on the tribute coin (Matt 22:19–21), and the sacrificial generosity of the poor widow dropping two tiny copper lepta into the treasury (Mark 12:41–44).',
    keyFindings: [
      'Silver Tyrian shekels (tetradrachms, ~14.2 g) and half-shekels maintained an extraordinary ≥94% silver purity from 126 BC to AD 65/66, leading Temple authorities (m. Bekhorot 8:7) to require them for the annual half-shekel Temple tax—even though they bore the head of Melqart and an eagle!',
      'A single Tyrian shekel paid the annual half-shekel tax for two adults—precisely matching Jesus’s word to Peter to pay “for me and for you” with one four-drachma stater (Matt 17:24–27), and likely representing the “thirty pieces of silver” paid to Judas (Matt 26:15).',
      'The silver Roman denarius of Emperor Tiberius (~3.8 g) carried Caesar’s laureate profile and the Latin legend TI CAESAR DIVI AVG F AVGVSTVS (“Tiberius Caesar, son of the divine Augustus”)—sharpening the theological edge of Jesus’s question, “Whose likeness and inscription is this?”',
      'Hundreds of thousands of tiny, crudely struck bronze prutot (Greek lepta, ~0.8–1.5 g) minted by Hasmonean king Alexander Jannaeus and Roman prefects remained Judea’s smallest daily coinage, matching the widow’s two lepta (Mark 12:42).',
    ],
    scholarlyNote:
      'Numismatist Ya’akov Meshorer famously proposed that after Tyre’s civic silver mint declined around 19 BC, later “KP”-monogram Tyrian shekels may have been struck under Roman oversight in Jerusalem itself to guarantee a steady supply for Temple pilgrims—a thesis still actively debated by numismatists.',
    churchIds: ['jerusalem', 'tyre'],
    scriptureRefs: [
      {
        bookId: 'matthew',
        chapter: 17,
        verseStart: 24,
        verseEnd: 27,
        label: 'Matt 17:24–27',
        note: 'A single four-drachma silver stater (Tyrian shekel) covers the half-shekel Temple tax for Jesus and Peter.',
      },
      {
        bookId: 'matthew',
        chapter: 22,
        verseStart: 19,
        verseEnd: 21,
        label: 'Matt 22:19–21',
        note: 'Jesus inspects a Roman tribute denarius bearing Caesar’s portrait and divine-filiation inscription.',
      },
      {
        bookId: 'mark',
        chapter: 12,
        verseStart: 41,
        verseEnd: 44,
        label: 'Mark 12:41–44',
        note: 'A poor widow deposits two tiny copper lepta (Judean prutot) worth a Roman quadrans.',
      },
    ],
    geoAliases: ['Jerusalem', 'Tyre', 'Judea', 'Temple Mount'],
    confidence: 'confirmed',
  },

  {
    id: 'herodium-palace-and-tomb',
    title: 'Herodium Fortress-Palace, Theatre & Herod’s Mausoleum',
    siteName: 'Herodium (Jabal al-Fureidis)',
    modernLocation: '5 km southeast of Bethlehem, Judean Desert',
    country: 'Palestine / West Bank',
    lat: 31.6658,
    lng: 35.2414,
    category: 'excavation',
    era: 'second-temple-gospels',
    dateCreated: '23–4 BC (reused AD 66–71 & AD 132–135)',
    yearSort: -15,
    discoveryYear: '1962–1967 (Corbo); 1972–2010 (Netzer; Mausoleum found 2007)',
    discoverer: 'Virgilio Corbo (Studium Biblicum Franciscanum) & Ehud Netzer (Hebrew University of Jerusalem)',
    currentLocation:
      'In situ at Herodium National Park; reconstructed sarcophagus & royal frescoes in The Israel Museum, Jerusalem',
    summary:
      'Herod the Great’s iconic artificial cone-shaped fortress-palace overlooking Bethlehem, preserving a private royal theatre box, a 1st-century synagogue, and the shattered red-limestone sarcophagus of his monumental hilltop mausoleum.',
    biblicalSignificance:
      'Anchors the historical persona, architectural megalomania, and ruthless dynastic insecurity of King Herod the Great (Matt 2:1–19) right on the skyline of Bethlehem—visible from the very hills where Matthew’s nativity narrative unfolds.',
    keyFindings: [
      'Constructed between 23 and 15 BC atop a reshaped hill with massive double circular walls, four towers, a colonnaded peristyle garden, Roman baths, and a vast Lower Herodium complex featuring a 70 × 46 m monumental pool.',
      'In May 2007, after 35 years of searching, Ehud Netzer uncovered the podium and ornate conical-roof fragments of Herod’s 25-m-high hilltop mausoleum, matching Josephus’s report of Herod’s burial at Herodium (Ant. 17.199).',
      'Amidst the mausoleum rubble lay hundreds of shattered fragments of an exquisite reddish-pink Jerusalem limestone sarcophagus adorned with rosette medallions—apparently smashed deliberately by Jewish rebels during the First Revolt (AD 66–71).',
      'Excavations on the northeast slope revealed a 400-seat Roman theatre crowned by an opulent private royal loggia decorated with illusionistic Pompeian-style frescoes and stucco reliefs, later buried by Herod himself when he transformed the hill into a giant funerary mound.',
    ],
    scholarlyNote:
      'While most archaeologists accept Netzer’s identification of the hilltop monument and shattered red sarcophagus as Herod the Great’s burial complex, Joseph Patrich and Benjamin Arubas have questioned whether the mausoleum’s scale and modest burial chamber truly fit Herod’s grandiosity; no inscribed name of Herod has yet been recovered from the tomb.',
    churchIds: [],
    scriptureRefs: [
      {
        bookId: 'matthew',
        chapter: 2,
        verseStart: 1,
        verseEnd: 8,
        label: 'Matt 2:1–8',
        note: 'Magi inquire of King Herod regarding the newborn king in Bethlehem—just 5 km northwest of Herodium.',
      },
      {
        bookId: 'matthew',
        chapter: 2,
        verseStart: 16,
        verseEnd: 19,
        label: 'Matt 2:16–19',
        note: 'Herod’s brutal purge in Bethlehem and his death in 4 BC, after which his funeral cortege proceeded from Jericho to Herodium.',
      },
      {
        bookId: 'luke',
        chapter: 1,
        verseStart: 5,
        label: 'Luke 1:5',
        note: 'Dates the birth announcements of John and Jesus to “the days of Herod, king of Judea.”',
      },
    ],
    geoAliases: ['Herodium', 'Herodion', 'Bethlehem', 'Judea'],
    confidence: 'strong-consensus',
  },

  {
    id: 'james-ossuary-inscription',
    title: 'The James Ossuary (“Brother of Jesus” Inscription)',
    siteName: 'Reported Jerusalem (Silwan) Provenance',
    modernLocation: 'Tel Aviv (Private Collection), Israel',
    country: 'Israel',
    lat: 31.7712,
    lng: 35.2385,
    category: 'artifact',
    era: 'second-temple-gospels',
    dateCreated: '1st century AD (authenticity of inscription debated)',
    yearSort: 62,
    discoveryYear: 'Published 2002 (reportedly acquired in Jerusalem antiquities market in 1970s)',
    discoverer: 'Published by André Lemaire (Sorbonne); owned by collector Oded Golan',
    currentLocation: 'Private collection of Oded Golan, Tel Aviv, Israel (periodically exhibited)',
    summary:
      'A 1st-century Jewish limestone bone box bearing the sensational Aramaic inscription “Ya’akov bar Yosef achui di Yeshua” (“James, son of Joseph, brother of Jesus”)—the center of biblical archaeology’s fiercest modern authenticity debate.',
    biblicalSignificance:
      'If its full inscription is ancient and refers to James the Just (martyred in Jerusalem c. AD 62 per Josephus, Ant. 20.200), it would represent the earliest extra-biblical physical artifact naming Jesus of Nazareth alongside his father Joseph and brother James (Mark 6:3; Gal 1:19; Jas 1:1).',
    keyFindings: [
      'The plain soft-limestone ossuary (50.5 × 25 × 30.5 cm) is universally accepted by geologists and archaeologists as a genuine 1st-century AD Jerusalem burial container.',
      'A twenty-letter cursive/formal Aramaic inscription carved along one long side reads יעקוב בר יוסף אחוי דישוע (“James, son of Joseph, brother of Jesus”); mentioning a brother on an ossuary is exceptionally rare, usually signifying a prominent sibling.',
      'Initial paleographic assessment by André Lemaire (2002) and Geological Survey of Israel patina checks (Amnon Rosenfeld & Shimon Ilani) argued the entire inscription was authentic and ancient.',
      'A 2003 Israel Antiquities Authority (IAA) committee concluded that the second half (“brother of Jesus”) was a modern forgery cut through ancient patina and masked with artificial chalk paste—triggering a landmark seven-year Jerusalem forgery trial.',
    ],
    scholarlyNote:
      'In March 2012, Judge Aharon Farkash of the Jerusalem District Court acquitted owner Oded Golan of all forgery charges, ruling that the prosecution failed to prove beyond reasonable doubt that the inscription was forged—while explicitly emphasizing that a criminal acquittal does not legally prove authenticity. Today scholarship remains sharply divided: defenders point to microscopic bio-patina (micro-fungi/desert varnish) inside the letters and consistent paleography, whereas critics highlight the artifact’s unprovenanced antiquities-market origin, subtle differences in ductus between the two halves, and the statistical frequency of the names James, Joseph, and Jesus in 1st-century Jerusalem.',
    churchIds: ['jerusalem'],
    scriptureRefs: [
      {
        bookId: 'galatians',
        chapter: 1,
        verseStart: 19,
        label: 'Gal 1:19',
        note: 'Paul explicitly identifies Jerusalem’s church leader as “James the Lord’s brother.”',
      },
      {
        bookId: 'mark',
        chapter: 6,
        verseStart: 3,
        label: 'Mark 6:3',
        note: 'Names James first among the brothers of Jesus of Nazareth.',
      },
      {
        bookId: 'james',
        chapter: 1,
        verseStart: 1,
        label: 'Jas 1:1',
        note: 'Epistle traditionally attributed to James the Just, pillar of the Jerusalem assembly.',
      },
    ],
    geoAliases: ['Jerusalem', 'Silwan', 'Kidron Valley'],
    confidence: 'debated',
  },

  {
    id: 'jerusalem-first-century-mikvaot',
    title: 'Southern Temple Mount First-Century Mikva’ot Complex',
    siteName: 'Southern Temple Mount Steps & Ophel',
    modernLocation: 'Jerusalem Archaeological Park, Old City, Jerusalem, Israel',
    country: 'Israel',
    lat: 31.7755,
    lng: 35.2358,
    category: 'excavation',
    era: 'second-temple-gospels',
    dateCreated: '1st century BC – AD 70',
    yearSort: 30,
    discoveryYear: '1968–1978',
    discoverer: 'Benjamin Mazar, Meir Ben-Dov & Ronny Reich (Hebrew University & IAA)',
    currentLocation: 'In situ at the Jerusalem Archaeological Park (Davidson Center), Jerusalem',
    summary:
      'A dense concentration of dozens of rock-cut, waterproof-plastered stepped ritual immersion pools (mikva’ot) lining the Southern Steps and Ophel plaza right outside the Hulda Gates of Herod’s Temple.',
    biblicalSignificance:
      'Solves a classic logistical puzzle in Acts 2:41—revealing how 3,000 Jewish pilgrims gathered for Pentecost in Jerusalem could be baptized on a single day right outside the Temple precincts without leaving the city, while highlighting the Jewish ritual-immersion roots of early Christian baptism (Heb 6:2).',
    keyFindings: [
      'Archaeologists uncovered nearly fifty stepped ritual immersion pools clustered directly south of the Double and Triple Hulda Gates—the primary pedestrian entrances into the Temple Mount.',
      'Pools were carved into bedrock, lined with grey hydraulic lime-ash plaster, and supplied via gravity-fed channels with un-drawn rainwater (mayim hayyim, “living water”) to satisfy strict purity law.',
      'Large public double-entry mikva’ot featured a low plastered divider wall down the center of the staircase separating ritually impure descending pilgrims from purified worshippers ascending toward the Temple gates.',
      'Over 850 Second Temple mikva’ot have now been documented across Judea and Galilee, demonstrating how deeply full-body ritual immersion shaped daily Jewish piety in the generation of Jesus and the apostles.',
    ],
    scholarlyNote:
      'While Jewish mikveh immersion was repeatable self-immersion for Levitical purity (distinct in theology from John’s and the apostles’ once-for-all baptism of repentance and Spirit-incorporation), the physical infrastructure of Jerusalem’s Temple-approach pools made mass immersions immediately practical during Pentecost.',
    churchIds: ['jerusalem'],
    scriptureRefs: [
      {
        bookId: 'acts',
        chapter: 2,
        verseStart: 41,
        label: 'Acts 2:41',
        note: 'About 3,000 pilgrims receive Peter’s Pentecost sermon and are baptized that very day in Jerusalem.',
      },
      {
        bookId: 'hebrews',
        chapter: 6,
        verseStart: 2,
        label: 'Heb 6:2',
        note: 'Refers to “instruction about washings [baptismoi]” alongside foundational Christian catechesis.',
      },
      {
        bookId: 'john',
        chapter: 11,
        verseStart: 55,
        label: 'John 11:55',
        note: 'Crowds go up early to Jerusalem before Passover “to purify themselves” in the public ritual baths.',
      },
    ],
    geoAliases: ['Southern Wall', 'Ophel', 'Temple Mount', 'Jerusalem'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // LANDMARK BIBLICAL MANUSCRIPTS & PAPYRI (12–17)
  // =========================================================================
  {
    id: 'bodmer-papyri-p66-p75',
    title: 'Bodmer Gospel Papyri (P66 & P75 / Hanna Papyrus 1)',
    siteName: 'Dishna / Pabau Monastic Cache',
    modernLocation: 'Dishna, Qena Governorate, Upper Egypt',
    country: 'Egypt',
    lat: 26.1225,
    lng: 32.4667,
    category: 'manuscript',
    era: 'early-christian',
    dateCreated: 'c. AD 175–225',
    yearSort: 200,
    discoveryYear: '1952 (published 1956 & 1961)',
    discoverer:
      'Found by Egyptian villagers near Dishna; acquired by Martin Bodmer; edited by Victor Martin & Rodolphe Kasser',
    currentLocation:
      'Fondation Martin Bodmer, Cologny / Geneva (P66) & Vatican Apostolic Library, Rome (P75 / Hanna Papyrus 1)',
    summary:
      'Two landmark early Egyptian papyrus codices from the Dishna Papers: P66, the earliest nearly complete copy of the Gospel of John, and P75, the oldest manuscript preserving Luke and John bound together in a single codex.',
    biblicalSignificance:
      'Revolutionized New Testament textual criticism by demonstrating extraordinary textual stability between c. AD 200 and the 4th-century great uncials: P75’s striking word-for-word agreement with Codex Vaticanus (B) proved the Alexandrian Gospel text was carefully transmitted rather than invented in the fourth century.',
    keyFindings: [
      'P66 (Papyrus Bodmer II, ~104 surviving leaves, c. AD 200) preserves almost the entire Gospel of John (1:1–6:11; 6:35b–14:26; and extensive fragments of chapters 14–21), showing over 400 contemporary scribal corrections against a second exemplar and omitting the Pericope Adulterae (John 7:53–8:11).',
      'P75 (Papyrus Bodmer XIV–XV / Hanna Papyrus 1, 102 surviving pages of ~144) preserves Luke 3:18–24:53 directly followed on the very same leaf by John 1:1–15:8—proving multi-Gospel codices circulated in Egypt by the early third century.',
      'P75 contains the oldest surviving manuscript copy of the Lord’s Prayer in Luke 11:2–4 (preserving the shorter Alexandrian wording) and uses the early staurogram (⳨) pictogram in the Greek words for “cross” and “crucify.”',
      'Donated to the Vatican Library in 2006–2007 by Frank Hanna III, P75 now rests beside its textual twin Codex Vaticanus (B/03) in Rome.',
    ],
    scholarlyNote:
      'While standard paleographic dates place P66 around AD 175–200 and P75 around AD 175–225, papyrologist Brent Nongbri has argued for slightly wider date ranges extending into the early 4th century for P75. Even under wider bounds, P66 and P75 remain foundational pillars of early Gospel transmission.',
    churchIds: ['alexandria'],
    scriptureRefs: [
      {
        bookId: 'john',
        chapter: 1,
        verseStart: 1,
        verseEnd: 14,
        label: 'John 1:1–14',
        note: 'Both P66 and P75 preserve the earliest complete witnesses to John’s Logos Prologue (including “only begotten God” in 1:18).',
      },
      {
        bookId: 'luke',
        chapter: 11,
        verseStart: 2,
        verseEnd: 4,
        label: 'Luke 11:2–4',
        note: 'P75 preserves the oldest extant manuscript text of the Lord’s Prayer.',
      },
      {
        bookId: 'luke',
        chapter: 24,
        verseStart: 50,
        verseEnd: 53,
        label: 'Luke 24:50–53',
        note: 'Ending of Luke directly joined to the opening title of John on the same papyrus page in P75.',
      },
    ],
    geoAliases: ['Dishna', 'Pabau', 'Nag Hammadi', 'Egypt', 'Alexandria'],
    confidence: 'confirmed',
  },

  {
    id: 'codex-vaticanus-b03',
    title: 'Codex Vaticanus (B / 03 — Vat. gr. 1209)',
    siteName: 'Vatican Apostolic Library (Egyptian Provenance)',
    modernLocation: 'Vatican City, Rome (Alexandrian / Egyptian Origin)',
    country: 'Italy',
    lat: 41.9048,
    lng: 12.4547,
    category: 'manuscript',
    era: 'early-christian',
    dateCreated: 'c. AD 300–325',
    yearSort: 315,
    discoveryYear: 'Cataloged in Vatican Library by 1475–1481',
    discoverer: 'Preserved in the Vatican Apostolic Library; photographic facsimile published 1889–1890',
    currentLocation: 'Vatican Apostolic Library (Biblioteca Apostolica Vaticana), Vatican City (MS Vat. gr. 1209)',
    summary:
      'The oldest nearly complete Greek manuscript of the entire Christian Bible—759 delicate parchment leaves written in crisp three-column uncial script around AD 300–325 and housed in the Vatican Library since the Renaissance.',
    biblicalSignificance:
      'Widely regarded by textual critics as the single most important manuscript witness to the Greek New Testament, anchoring the early Alexandrian text-type across the Gospels, Acts, Paul’s epistles, and the General Epistles (including 1 John and 2 Peter).',
    keyFindings: [
      'Written on ultra-fine calf or antelope vellum (~27 × 27 cm) in three narrow columns of 40–44 lines per page using austere Greek Biblical Majuscule scriptio continua.',
      'Preserves nearly the entire Septuagint Old Testament (missing Gen 1:1–46:28 and Ps 105:27–137:6) and the New Testament through Hebrews 9:14 (the lost final pages containing the Pastoral Epistles, Philemon, and Revelation were supplemented in the 15th century).',
      'Ends the Gospel of Mark at 16:8 (“for they were afraid”), yet uniquely leaves the remainder of the column and an entire adjacent blank column empty—demonstrating that its 4th-century scribe knew longer endings circulated elsewhere but declined to copy them.',
      'Features hundreds of tiny ancient double-dot marginal marks (distigmai / “umlauts”) flagging passages where scribes noted textual variants in other early manuscripts.',
    ],
    scholarlyNote:
      'Although copied in the early 4th century (slightly earlier than Codex Sinaiticus), its exact place of production remains unrecorded: most scholars favor Alexandria (citing its close textual kinship with P75 and Athanasius’s 367 Festal Letter canon order), while others suggest Caesarea Maritima or a Constantinian imperial scriptorium.',
    churchIds: ['alexandria', 'rome'],
    scriptureRefs: [
      {
        bookId: 'mark',
        chapter: 16,
        verseStart: 8,
        label: 'Mark 16:8',
        note: 'Vaticanus concludes Mark at 16:8 followed by a striking blank column signaling awareness of alternate endings.',
      },
      {
        bookId: '1-john',
        chapter: 1,
        verseStart: 1,
        verseEnd: 4,
        label: '1 John 1:1–4',
        note: 'Key early 4th-century Alexandrian witness to the Johannine Epistles.',
      },
      {
        bookId: '2-peter',
        chapter: 1,
        verseStart: 1,
        verseEnd: 4,
        label: '2 Pet 1:1–4',
        note: 'Anchor witness for the Catholic (General) Epistles in the 4th-century canon.',
      },
    ],
    geoAliases: ['Vatican', 'Rome', 'Alexandria', 'Egypt'],
    confidence: 'confirmed',
  },

  {
    id: 'codex-alexandrinus-a02',
    title: 'Codex Alexandrinus (A / 02 — Royal MS 1 D V–VIII)',
    siteName: 'Patriarchal Library of Alexandria (Provenance)',
    modernLocation: 'Alexandria, Egypt (preserved in London, UK)',
    country: 'Egypt',
    lat: 31.2015,
    lng: 29.9082,
    category: 'manuscript',
    era: 'early-christian',
    dateCreated: '5th century AD (c. AD 400–440)',
    yearSort: 420,
    discoveryYear: '1621–1627 (gifted by Patriarch Cyril Lucaris to King Charles I of England)',
    discoverer: 'Patriarch Cyril Lucaris of Alexandria / Constantinople & Ambassador Sir Thomas Roe',
    currentLocation: 'The British Library, London (Royal MS 1 D V–VIII, Sir John Ritblat Treasures Gallery)',
    summary:
      'One of the four great uncial Greek pandect Bibles, copied in the fifth century and preserved in Alexandria for over a millennium—providing the single finest early textual witness to the Book of Revelation and all seven General Epistles.',
    biblicalSignificance:
      'Became the first great early uncial Bible accessible to Western scholars in 1627, revolutionizing biblical textual studies while preserving our highest-quality early text of Revelation (Rev 1:1–8), all Catholic Epistles (James through Jude), and the earliest near-complete manuscripts of 1 and 2 Clement.',
    keyFindings: [
      'Comprises 773 surviving vellum folios (~32 × 26 cm) bound in four volumes, arranged in two crisp columns of Greek majuscule letters with enlarged ornamental initials extending into the left margins.',
      'Preserves almost the entire Greek Old Testament (Septuagint) and New Testament (missing Matt 1:1–25:6, John 6:50–8:52, and 2 Cor 4:13–12:6), followed directly by 1 and 2 Clement.',
      'Textually composite: while its Gospels represent our earliest major witness to the Byzantine text-type, its text in Acts, Paul’s letters, the General Epistles, and especially the Book of Revelation is top-tier Alexandrian—surpassing even Sinaiticus in Revelation.',
      'Includes the Eusebian Canon tables and Ammonian section numbers in the Gospels, as well as the earliest Greek manuscript list of the Psalms of Solomon in its table of contents.',
    ],
    scholarlyNote:
      'An Arabic ownership note inside the codex claims it was penned by “Thecla the martyr,” though paleographers securely date the hand to the early-to-mid 5th century AD (likely Alexandria or Constantinople). Its composite text proves that 5th-century complete Bibles were assembled from distinct smaller codices of varying textual families.',
    churchIds: ['alexandria'],
    scriptureRefs: [
      {
        bookId: 'revelation',
        chapter: 1,
        verseStart: 1,
        verseEnd: 8,
        label: 'Rev 1:1–8',
        note: 'Alexandrinus is widely prized by textual critics as the single best manuscript witness to Revelation.',
      },
      {
        bookId: '1-john',
        chapter: 1,
        verseStart: 1,
        verseEnd: 7,
        label: '1 John 1:1–7',
        note: 'Preserves all seven General Epistles in strong Alexandrian textual alignment.',
      },
      {
        bookId: 'jude',
        chapter: 1,
        verseStart: 1,
        verseEnd: 4,
        label: 'Jude 1:1–4',
        note: 'Complete 5th-century uncial text of the Epistle of Jude.',
      },
    ],
    geoAliases: ['Alexandria', 'Egypt', 'London'],
    confidence: 'confirmed',
  },

  {
    id: 'oxyrhynchus-new-testament-papyri',
    title: 'Oxyrhynchus New Testament Papyri (P1, P90, P115 & 50+ MSS)',
    siteName: 'Oxyrhynchus (El-Bahnasa) Ancient Rubbish Mounds',
    modernLocation: 'El-Bahnasa, Minya Governorate, Middle Egypt',
    country: 'Egypt',
    lat: 28.5364,
    lng: 30.6542,
    category: 'manuscript',
    era: 'early-christian',
    dateCreated: '2nd–4th centuries AD',
    yearSort: 250,
    discoveryYear: '1896–1907 (ongoing publication since 1898)',
    discoverer: 'Bernard Pyne Grenfell & Arthur Surridge Hunt (Egypt Exploration Fund, Oxford)',
    currentLocation:
      'Art, Archaeology and Ancient World Library (Sackler) & Ashmolean Museum, University of Oxford (plus Penn Museum & global repositories)',
    summary:
      'The arid municipal refuse mounds of ancient Oxyrhynchus in Middle Egypt yielded over half a million papyrus fragments—including more than fifty early New Testament manuscripts representing roughly 40% of all known NT papyri.',
    biblicalSignificance:
      'Reveals an extraordinarily vivid cross-section of everyday early Christian Scripture reading in a provincial Greco-Egyptian town—from 2nd-century Gospel fragments (P90, P104) and the first cataloged NT papyrus (P1) to P115’s sensational “616” variant in Revelation 13:18.',
    keyFindings: [
      'P1 (P.Oxy. 2, 3rd c. AD, now at Penn Museum) preserves Matthew 1:1–9, 12, 14–20 and became the very first papyrus numbered in the Gregory-Aland New Testament manuscript catalog.',
      'P90 (P.Oxy. 3523, late 2nd c. AD) preserves John 18:36–19:7 (Jesus before Pilate), standing as the second-oldest surviving fragment of the Fourth Gospel after Rylands P52.',
      'P115 (P.Oxy. 4499, c. AD 300) preserves extensive portions of Revelation 2–15 and gives the Number of the Beast in Rev 13:18 as “616” (χιϛ) rather than “666”—confirming Irenaeus’s c. AD 180 note that early copies carried 616 (reflecting Latin-transliterated “Nero Caesar” without the final nun).',
      'Oxyrhynchus also yielded early fragments of 2 Thessalonians (P92), Hebrews (P13), Romans, Galatians, James, Jude, non-canonical Sayings of Jesus (Gospel of Thomas), and thousands of ordinary Christian private letters and prayers.',
    ],
    scholarlyNote:
      'Publication of the Oxyrhynchus Papyri continues past Volume 87 more than a century after Grenfell and Hunt’s campaigns, continually adding new 2nd–4th century New Testament fragments (including P121–P141) to the scholarly corpus.',
    churchIds: ['alexandria'],
    scriptureRefs: [
      {
        bookId: 'matthew',
        chapter: 1,
        verseStart: 1,
        verseEnd: 9,
        label: 'Matt 1:1–9',
        note: 'Preserved on P1 (P.Oxy. 2), the first New Testament papyrus registered in the Gregory-Aland list.',
      },
      {
        bookId: 'revelation',
        chapter: 13,
        verseStart: 18,
        label: 'Rev 13:18',
        note: 'Oxyrhynchus P115 preserves the ancient variant reading “616” for the Number of the Beast.',
      },
      {
        bookId: '2-thessalonians',
        chapter: 1,
        verseStart: 4,
        verseEnd: 12,
        label: '2 Thess 1:4–12',
        note: 'Early Pauline epistle circulation in Egypt attested by Oxyrhynchus and Fayum papyri (e.g., P92 & P30).',
      },
    ],
    geoAliases: ['Oxyrhynchus', 'El-Bahnasa', 'Egypt', 'Alexandria'],
    confidence: 'confirmed',
  },

  {
    id: 'chester-beatty-gospels-acts-p45',
    title: 'Chester Beatty Four Gospels & Acts Codex (P45)',
    siteName: 'Atfih (Aphroditopolis) / Middle Egypt Provenance',
    modernLocation: 'Middle Egypt (east bank of the Nile south of Cairo)',
    country: 'Egypt',
    lat: 29.4128,
    lng: 31.2512,
    category: 'manuscript',
    era: 'early-christian',
    dateCreated: 'c. AD 250',
    yearSort: 250,
    discoveryYear: '1930–1931 (published 1933)',
    discoverer:
      'Acquired by Alfred Chester Beatty (with one leaf acquired by Vienna); edited by Frederic G. Kenyon',
    currentLocation:
      'Chester Beatty Library, Dublin (29 leaves, BP I) & Austrian National Library, Vienna (1 leaf, P.Vindob. G 31974)',
    summary:
      'The earliest surviving single manuscript codex uniting all four canonical Gospels (Matthew, Mark, Luke, John) together with the Book of Acts in one bound mid-third-century papyrus volume.',
    biblicalSignificance:
      'Provides decisive material proof roughly 75 years before Constantine that the fourfold Gospel collection and Acts circulated together as a recognized scriptural anthology, while preserving our oldest surviving manuscript witness to the Gospel of Mark.',
    keyFindings: [
      'Originally consisted of approximately 220 papyrus pages (~25 × 20 cm) bound in unusual single-sheet bifolio quires; 30 fragmentary leaves survive (2 of Matthew, 6 of Mark, 7 of Luke, 2 of John, and 13 of Acts).',
      'Preserves the oldest extant Greek text of the Gospel of Mark (substantial portions of Mark 4–12) as well as extensive mid-3rd-century readings of Luke 6–14 and Acts 4–17.',
      'Likely arranged the Gospels in the “Western” order (Matthew, John, Luke, Mark—apostles first, then apostolic companions) followed immediately by the Acts of the Apostles.',
      'Exhibits a fluid, intelligent scribal hand that favored crisp sense-for-sense copying, aligning closely with the “Caesarean” group in Mark and sitting midway between Alexandrian and Western readings in Luke, John, and Acts.',
    ],
    scholarlyNote:
      'Part of the same Egyptian Christian library cache as Chester Beatty P46 (Paul’s Epistles) and P47 (Revelation), P45 demonstrates that Egyptian congregations already possessed nearly the full New Testament canon in portable codex volumes during the era of Decian persecution.',
    churchIds: ['alexandria'],
    scriptureRefs: [
      {
        bookId: 'luke',
        chapter: 10,
        verseStart: 1,
        verseEnd: 24,
        label: 'Luke 10:1–24',
        note: 'One of the best-preserved sections of P45, detailing the mission of the Seventy-Two.',
      },
      {
        bookId: 'acts',
        chapter: 4,
        verseStart: 27,
        verseEnd: 36,
        label: 'Acts 4:27–36',
        note: 'Opening surviving chapters of P45’s extensive thirteen-leaf witness to the Book of Acts.',
      },
      {
        bookId: 'acts',
        chapter: 17,
        verseStart: 9,
        verseEnd: 17,
        label: 'Acts 17:9–17',
        note: 'Final surviving section of P45, recounting Paul’s mission through Thessalonica, Berea, and Athens.',
      },
      {
        bookId: 'mark',
        chapter: 6,
        verseStart: 36,
        verseEnd: 50,
        label: 'Mark 6:36–50',
        note: 'Oldest extant manuscript copy of Mark’s Gospel, preserving the Feeding of the Five Thousand.',
      },
    ],
    geoAliases: ['Aphroditopolis', 'Atfih', 'Fayum', 'Egypt'],
    confidence: 'confirmed',
  },

  {
    id: 'magdalen-papyrus-p64-p67',
    title: 'Magdalen & Montserrat Matthew Papyrus (P64 / P67)',
    siteName: 'Luxor (Ancient Thebes) Provenance',
    modernLocation: 'Luxor, Upper Egypt',
    country: 'Egypt',
    lat: 25.6967,
    lng: 32.6444,
    category: 'manuscript',
    era: 'early-christian',
    dateCreated: 'c. AD 175–200',
    yearSort: 190,
    discoveryYear: '1901 (P64 purchased in Luxor); published 1953 (P64) & 1956 (P67)',
    discoverer:
      'Rev. Charles Bousfield Huleatt (acquired P64); published by Colin H. Roberts (P64) & Ramon Roca-Puig (P67)',
    currentLocation:
      'Magdalen College Library, University of Oxford (P64, P.Magdalen Gr. 17) & Abbey of Montserrat, Spain (P67)',
    summary:
      'Early Greek papyrus codex fragments of the Gospel of Matthew (chapters 3, 5, and 26) housed at Oxford and Montserrat, showcasing early Christian adoption of the two-column leaf-book codex and sacred abbreviations (nomina sacra).',
    biblicalSignificance:
      'Demonstrates the rapid second-century circulation of Matthew’s Gospel all the way up the Nile to ancient Thebes (Luxor), preserving early Passion-narrative text (Matt 26:7–33) and confirming that Christian scribes standardized codex formatting and nomina sacra remarkably early.',
    keyFindings: [
      'P64 consists of three tiny double-sided papyrus fragments preserving verses from Matthew 26:7–8, 10, 14–15, 22–23, and 31–33 (the Anointing at Bethany, Judas’s betrayal bargain, and the Last Supper).',
      'In 1962, Colin Roberts and Ramon Roca-Puig confirmed that P67—two fragments of Matthew 3:9, 15 and 5:20–22, 25–28 at Montserrat Abbey—came from the exact same finely penned two-column papyrus codex.',
      'Written in an elegant early precursor of “Biblical Majuscule” script with standardized nomina sacra contractions (such as ΙΣ for Jesus and ΚΣ for Lord) and clear punctuation spacing.',
      'Papyrologist T. C. Skeat further argued that P4 (fragments of Luke 1–6 in Paris, reused as binding paste inside a Philo codex) belonged to the very same multi-Gospel codex—potentially an early four-Gospel volume.',
    ],
    scholarlyNote:
      'In 1994, German papyrologist Carsten Peter Thiede sparked global headlines by proposing a mid-1st-century AD date (c. AD 60–70) for P64 by comparing its letterforms to Qumran scroll 7Q5. However, the overwhelming consensus of papyrologists (Klaus Wachtel, T. C. Skeat, Peter Head, and Pasquale Orsini) firmly rejects a 1st-century date and places P64/P67 around AD 175–200.',
    churchIds: ['alexandria'],
    scriptureRefs: [
      {
        bookId: 'matthew',
        chapter: 26,
        verseStart: 7,
        verseEnd: 33,
        label: 'Matt 26:7–33',
        note: 'Passion-week verses preserved on the three Magdalen College fragments (P64).',
      },
      {
        bookId: 'matthew',
        chapter: 5,
        verseStart: 20,
        verseEnd: 28,
        label: 'Matt 5:20–28',
        note: 'Sermon on the Mount text preserved on the matching Montserrat fragments (P67).',
      },
      {
        bookId: 'matthew',
        chapter: 3,
        verseStart: 9,
        verseEnd: 15,
        label: 'Matt 3:9–15',
        note: 'John the Baptist and Jesus’s baptism preserved on P67.',
      },
    ],
    geoAliases: ['Luxor', 'Thebes', 'Egypt', 'Alexandria'],
    confidence: 'confirmed',
  },

  // =========================================================================
  // APOSTOLIC & EARLY CHRISTIAN ARTIFACTS + CHURCH SITES (18–28)
  // =========================================================================
  {
    id: 'alexamenos-graffito-palatine',
    title: 'The Alexamenos Graffito (Palatine Hill)',
    siteName: 'Imperial Paedagogium, Palatine Hill',
    modernLocation: 'Rome, Lazio, Italy',
    country: 'Italy',
    lat: 41.8878,
    lng: 12.4864,
    category: 'inscription',
    era: 'early-christian',
    dateCreated: 'c. AD 200 (Severan period)',
    yearSort: 200,
    discoveryYear: '1857',
    discoverer: 'Excavated on the Palatine Hill; first published by Raffaele Garrucci',
    currentLocation: 'Palatine Museum (Museo Palatino), Parco Archeologico del Colosseo, Rome, Italy',
    summary:
      'A mocking wall-plaster etching scratched inside the imperial training quarters on Rome’s Palatine Hill, portraying a boy raising his hand toward a donkey-headed crucified figure with the Greek caption “Alexamenos worships [his] god.”',
    biblicalSignificance:
      'Preserves the earliest surviving visual depiction of Christ’s crucifixion—and provides an unforgettable street-level witness to the raw pagan derision Paul described in 1 Corinthians 1:18–25 (“Christ crucified... folly to Gentiles”) and Romans 1:16 (“I am not ashamed of the gospel”).',
    keyFindings: [
      'Scratched into gray wall plaster (~38 × 34 cm) inside the Paedagogium—a dormitory and school for imperial slave-pages serving the Roman emperors on the southwestern slope of the Palatine Hill.',
      'The crude Greek caption reads ΑΛΕΞΑΜΕΝΟΣ ΣΕΒΕΤΕ ΘΕΟΝ (“Alexamenos worships [his] god,” using the phonetic spelling σεβετε for σέβεται), unambiguously attesting that early Christians rendered divine worship to the crucified Jesus.',
      'The ass’s head echoes a widespread ancient Roman slander (onolatry—accusing Jews and Christians of worshiping a donkey-headed deity), explicitly refuted by Tertullian around AD 197 (Apology 16; Ad Nationes 1.14).',
      'In an adjacent chamber of the same building, a separate inscription scratched in another hand reads ΑΛΕΞΑΜΕΝΟΣ FIDELIS (“Alexamenos is faithful”)—widely interpreted as a quiet, courageous counter-testimony by Alexamenos or a fellow Christian page.',
    ],
    scholarlyNote:
      'Although a few scholars have speculated that the figure could depict the Egyptian Seth-Typhon or a Gnostic deity, the overwhelming consensus of classicists and early church historians identifies the scene as pagan schoolboy mockery of a Christian peer—making it a priceless non-Christian witness to Christ’s crucifixion and worship in imperial Rome.',
    churchIds: ['rome'],
    scriptureRefs: [
      {
        bookId: '1-corinthians',
        chapter: 1,
        verseStart: 18,
        verseEnd: 25,
        label: '1 Cor 1:18–25',
        note: 'Paul writes that the message of Christ crucified is “folly to Gentiles”—vividly embodied by the Palatine caricature.',
      },
      {
        bookId: 'romans',
        chapter: 1,
        verseStart: 16,
        label: 'Rom 1:16',
        note: 'Paul declares to believers in Rome that he is “not ashamed of the gospel,” even amid imperial ridicule.',
      },
      {
        bookId: 'philippians',
        chapter: 4,
        verseStart: 22,
        label: 'Phil 4:22',
        note: 'Greetings from “those of Caesar’s household” reflect believers serving inside the imperial palace quarters.',
      },
    ],
    geoAliases: ['Palatine Hill', 'Rome', 'Roma'],
    confidence: 'strong-consensus',
  },

  {
    id: 'abercius-inscription-phrygia',
    title: 'Epitaph of Bishop Abercius (“Queen of Christian Inscriptions”)',
    siteName: 'Hieropolis in Phrygia Salutaris',
    modernLocation: 'Koçhisar (near Sandıklı), Afyonkarahisar Province, Turkey',
    country: 'Turkey',
    lat: 38.4618,
    lng: 30.1977,
    category: 'inscription',
    era: 'early-christian',
    dateCreated: 'c. AD 190 (prior to AD 216)',
    yearSort: 190,
    discoveryYear: '1883 (re-excavated fragments)',
    discoverer: 'Sir William Mitchell Ramsay (gifted by Sultan Abdul Hamid II to Pope Leo XIII in 1892)',
    currentLocation: 'Pio-Christian Museum, Vatican Museums, Vatican City',
    summary:
      'A marble funerary pillar composed before AD 200 by Bishop Abercius of Hieropolis in Phrygia—celebrated as the “queen of Christian inscriptions”—recounting his travels to Rome and Mesopotamia with “Paul as companion” and veiled symbols of baptism and the Eucharist.',
    biblicalSignificance:
      'Offers extraordinary late-second-century epigraphic proof of a unified trans-imperial Christian network stretching from Rome through Phrygia to Nisibis beyond the Euphrates, centered on Paul’s epistles (Rom 16), shared Eucharistic communion (1 Cor 11:23–26), and Christian baptism.',
    keyFindings: [
      'Two large carved white marble fragments rediscovered by Ramsay built into a Roman bathhouse wall at Hieropolis preserve lines 7–15 of the 22-line Greek hexameter epitaph, matching both the 4th-century Vita Abercii and the dated AD 216 tombstone of Alexander that copied Abercius’s opening and closing lines.',
      'Abercius calls himself a “disciple of a pure Shepherd” who sent him to Rome (“to behold a kingdom and a queen in golden robe”) where he saw “a people bearing a shining seal” (baptism).',
      'Traveling across Syria and past the Euphrates to Nisibis, he found fellow believers everywhere, writing that he journeyed “with Paul as my companion” (reading Paul’s writings along the imperial roads).',
      'Uses rich early Christian symbolic code (disciplina arcani): Faith served him everywhere “a Fish from a spring, mighty and pure, whom a spotless Virgin grasped,” offered alongside “wine mixed with water, together with bread”—classic testimony to the ICHTHYS acrostic and Eucharist.',
    ],
    scholarlyNote:
      'Hieropolis in the Phrygian Pentapolis (modern Koçhisar near Sandıklı) is historically distinct from the better-known Hierapolis-Pamukkale in the Lycus Valley roughly 110 km southwest, though both lay within the same Phrygian Christian network. Early 19th-century proposals linking the epitaph to pagan Cybele cults were decisively overturned by Giovanni Battista de Rossi, Louis Duchesne, and Ramsay.',
    churchIds: ['rome', 'hierapolis'],
    scriptureRefs: [
      {
        bookId: 'romans',
        chapter: 16,
        verseStart: 1,
        verseEnd: 16,
        label: 'Rom 16:1–16',
        note: 'Reflects the interconnected Mediterranean hospitality network connecting Asia Minor churches and Rome.',
      },
      {
        bookId: '1-corinthians',
        chapter: 11,
        verseStart: 23,
        verseEnd: 26,
        label: '1 Cor 11:23–26',
        note: 'Abercius’s “bread and wine mixed with water” echoes universal early Christian Eucharistic fellowship.',
      },
      {
        bookId: 'colossians',
        chapter: 4,
        verseStart: 13,
        label: 'Col 4:13',
        note: 'Attests the deep apostolic roots of Christianity throughout Phrygia.',
      },
    ],
    geoAliases: ['Hieropolis', 'Phrygia', 'Sandikli', 'KocHisar', 'Rome'],
    confidence: 'confirmed',
  },

  {
    id: 'pompeii-sator-and-herculaneum-cross',
    title: 'Pompeii Sator Square & Herculaneum Wall Cross',
    siteName: 'Pompeii (Palaestra Grande) & Herculaneum (House of the Bicentenary)',
    modernLocation: 'Ercolano & Pompei, Campania (Bay of Naples), Italy',
    country: 'Italy',
    lat: 40.806,
    lng: 14.3482,
    category: 'artifact',
    era: 'apostolic-churches',
    dateCreated: 'Before AD 79 (sealed by Mount Vesuvius)',
    yearSort: 79,
    discoveryYear: '1925 & 1936 (Pompeii Sator); 1938 (Herculaneum cross)',
    discoverer: 'Matteo Della Corte (Pompeii) & Amedeo Maiuri (Herculaneum)',
    currentLocation:
      'In situ at Archaeological Park of Herculaneum & Pompeii Archaeological Park / Naples National Archaeological Museum',
    summary:
      'Two famous artifacts sealed by Vesuvius’s AD 79 eruption just across the Bay of Naples from Puteoli: the five-word Latin ROTAS–SATOR palindrome scratched at Pompeii and a cross-shaped stucco wall impression inside Herculaneum’s House of the Bicentenary.',
    biblicalSignificance:
      'Frames the vivid Campanian urban world surrounding Puteoli—where Luke notes an already thriving brotherhood of Christians welcomed Paul for seven days in AD 60 (Acts 28:13–14)—while sparking a century-long debate over whether tangible traces of first-century Christian devotion survived beneath Vesuvius’s ash.',
    keyFindings: [
      'Two occurrences of the 25-letter palindromic square ROTAS / OPERA / TENET / AREPO / SATOR were found at Pompeii (in the House of Paquius Proculus and on a column of the Palaestra Grande), proving the square predates AD 79.',
      'In the 1920s, Felix Grosser independently demonstrated that the square’s 25 letters rearrange into a vertical-horizontal cross spelling PATER NOSTER (“Our Father”) twice intersecting at the central N, leaving two As and two Os (Alpha and Omega).',
      'At Herculaneum in 1938, Amedeo Maiuri uncovered an upper-floor plaster wall panel in the House of the Bicentenary displaying a recessed cross-shaped impression (43 × 36.5 cm) framed by nail marks directly above a wooden cupboard resembling a household shrine.',
      'Adjacent Pompeii also yielded a charcoal wall scribble containing the disputed letters HRISTIAN / CHRISTIANOS (now faded), testifying at minimum to local familiarity with the term “Christians” prior to AD 79.',
    ],
    scholarlyNote:
      'While Acts 28:13–14 confirms Christians lived on the Bay of Naples decades before AD 79, most contemporary Roman archaeologists doubt that either object is demonstrably Christian. In Herculaneum, the wall recess is widely explained as the silhouette of a wall-mounted wooden shelf bracket (since freestanding devotional wall crosses are otherwise unattested before the 4th century). Likewise, epigraphers increasingly treat the Pompeii ROTAS–SATOR square as a pre-Christian Roman magical palindrome or Jewish-inspired acrostic that Christians later adopted and reinterpreted in Late Antiquity.',
    churchIds: ['puteoli'],
    scriptureRefs: [
      {
        bookId: 'acts',
        chapter: 28,
        verseStart: 13,
        verseEnd: 14,
        label: 'Acts 28:13–14',
        note: 'Paul disembarks at Puteoli on the Bay of Naples—less than 30 km from Herculaneum and Pompeii—and stays seven days with local believers.',
      },
      {
        bookId: 'matthew',
        chapter: 6,
        verseStart: 9,
        label: 'Matt 6:9',
        note: 'The Lord’s Prayer opening (“Our Father” / Pater Noster) underlies the famous anagram hypothesis for the Sator square.',
      },
      {
        bookId: 'revelation',
        chapter: 1,
        verseStart: 8,
        label: 'Rev 1:8',
        note: '“I am the Alpha and the Omega”—symbolism often linked to the leftover A and O letters in Christian readings of the square.',
      },
    ],
    geoAliases: ['Herculaneum', 'Pompeii', 'Puteoli', 'Campania', 'Bay of Naples'],
    confidence: 'debated',
  },

  {
    id: 'miletus-theatre-god-fearers-inscription',
    title: 'Miletus Great Theatre & “God-Fearers” Seating Inscription',
    siteName: 'Great Theatre of Miletus',
    modernLocation: 'Balat (Didim), Aydın Province, Turkey',
    country: 'Turkey',
    lat: 37.5306,
    lng: 27.2759,
    category: 'inscription',
    era: 'apostolic-churches',
    dateCreated: '2nd–3rd century AD (theatre rebuilt 1st–2nd c. AD)',
    yearSort: 200,
    discoveryYear: '1906 (published by Adolf Deissmann, 1908)',
    discoverer: 'Theodor Wiegand (Royal Museums of Berlin Excavation)',
    currentLocation: 'In situ on the fifth marble seating row of the Great Theatre, Miletus, Turkey',
    summary:
      'A Greek reserved-seating inscription carved directly into the marble tiers of Miletus’s 15,000-seat Roman theatre designating the “Place of the Jews, who are also called God-fearers” (theosebeis), overlooking the harbor where Paul bade farewell to the Ephesian elders.',
    biblicalSignificance:
      'Directly validates Luke’s precise Greco-Jewish sociological terminology in Acts (Acts 13:16; 17:4)—where Gentile “God-fearers” attached to diaspora synagogues formed the earliest bridge for the Pauline mission—while anchoring the majestic civic port where Paul delivered his moving farewell discourse (Acts 20:17–38).',
    keyFindings: [
      'Carved across the marble bench of the fifth row from the bottom in the theatre’s central-west cuneus: ΤΟΠΟΣ ΕΙΟΥΔΕΩΝ ΤΩΝ ΚΑΙ ΘΕΟΣΕΒΙΟΝ (“Place of the Jews, who are also called God-fearers”).',
      'Demonstrates that Jews and synagogue-affiliated God-fearers in Roman Asia Minor were well-integrated civic stakeholders granted reserved collective seating in public venues alongside trade guilds (goldsmiths, harbor porters).',
      'The surrounding Hellenistic-Roman theatre, overlooking the ancient Lion Harbor (now silted inland by the Maeander River), was expanded in the 1st–2nd centuries AD to seat ~15,000 spectators right beside the port docks.',
      'Combined with the 3rd-century Aphrodisias donor stele further inland, the Miletus bench decisively refutes earlier skepticism that Luke’s “God-fearers” were merely a literary invention.',
    ],
    scholarlyNote:
      'Epigraphers debate the exact Greek syntax of των και θεοσεβιον: some read it as identifying one unified group (“the Jews, also called the devout/God-fearers”), while others (comparing Aphrodisias) see a slightly garbled civic shorthand for “the Jews and the [Gentile] God-fearers.” Either reading confirms both an influential Milesian Jewish community and the civic currency of the title theosebeis.',
    churchIds: ['miletus', 'ephesus'],
    scriptureRefs: [
      {
        bookId: 'acts',
        chapter: 20,
        verseStart: 17,
        verseEnd: 38,
        label: 'Acts 20:17–38',
        note: 'Paul summons the Ephesian elders to Miletus’s harbor and delivers his only recorded pastoral farewell speech.',
      },
      {
        bookId: 'acts',
        chapter: 13,
        verseStart: 16,
        label: 'Acts 13:16',
        note: 'Paul addresses “men of Israel and you who fear God” in Anatolian diaspora synagogues.',
      },
      {
        bookId: 'acts',
        chapter: 17,
        verseStart: 4,
        label: 'Acts 17:4',
        note: 'Luke specifically notes “a great many of the devout [God-fearing] Greeks” responding to Paul’s synagogue preaching.',
      },
      {
        bookId: '2-timothy',
        chapter: 4,
        verseStart: 20,
        label: '2 Tim 4:20',
        note: 'Paul notes leaving Trophimus ill at Miletus on a later Aegean voyage.',
      },
    ],
    geoAliases: ['Miletus', 'Miletos', 'Balat', 'Ionia'],
    confidence: 'confirmed',
  },

  {
    id: 'damascus-straight-street-roman-arch',
    title: 'Damascus Straight Street (Via Recta), Roman Arch & Bab Sharqi',
    siteName: 'Straight Street (Midhat Pasha / Bab Sharqi) & Chapel of St. Ananias',
    modernLocation: 'Old City of Damascus, Syria',
    country: 'Syria',
    lat: 33.5092,
    lng: 36.3114,
    category: 'excavation',
    era: 'apostolic-churches',
    dateCreated: '1st–2nd century AD (over Seleucid grid)',
    yearSort: 50,
    discoveryYear: 'Standing Roman grid; Triumphal Arch unearthed & re-erected 1947',
    discoverer: 'Syrian Directorate-General of Antiquities & Jean Sauvaget (urban survey)',
    currentLocation: 'In situ in the UNESCO Old City of Damascus, Syria',
    summary:
      'The surviving 1.5-kilometer east–west Roman decumanus maximus of Old Damascus—still called Straight Street—preserving its monumental triple-arched Bab Sharqi eastern gate, a restored Roman triumphal arch, and the subterranean traditional Chapel of St. Ananias.',
    biblicalSignificance:
      'Validates the strikingly exact street-level geography of Acts 9:10–25, where the risen Jesus directs Ananias to “the street called Straight” to find Saul of Tarsus—and where Paul later escaped Nabataean guards by being lowered in a basket through an opening in the city wall (2 Cor 11:32–33).',
    keyFindings: [
      'Laid out originally on a Hellenistic Seleucid grid and expanded under Roman rule into a majestic ~26-meter-wide colonnaded thoroughfare stretching 1,500 meters straight from Bab al-Jabiyah (West Gate) to Bab Sharqi (East Gate).',
      'In 1947, excavations roughly 4.5 meters below modern street grade uncovered a 2nd-century triple-bay Roman triumphal arch (now re-erected at street level) marking the boulevard’s original imperial elevation.',
      'Bab Sharqi preserves the only surviving monumental Roman city gate in Damascus, complete with its triple arches flanking the central chariot passage and pedestrian side-portals.',
      'Just off Straight Street in the ancient Christian Quarter lies the subterranean House/Chapel of St. Ananias—a 1st–2nd century Roman vaulted basement chamber beneath a 5th/6th-century Byzantine basilica footprint revered since early antiquity.',
    ],
    scholarlyNote:
      'While the Via Recta street grid, Roman masonry gates, and Nabataean political presence in 1st-century Damascus are archaeologically and historically confirmed (corroborating King Aretas IV’s ethnarch in 2 Cor 11:32), identifying the subterranean cellar near Bab Sharqi specifically as Ananias’s personal home rests on early Byzantine local tradition.',
    churchIds: ['damascus'],
    scriptureRefs: [
      {
        bookId: 'acts',
        chapter: 9,
        verseStart: 10,
        verseEnd: 18,
        label: 'Acts 9:10–18',
        note: 'Ananias finds the blinded Saul at Judas’s house on “the street called Straight” and baptizes him.',
      },
      {
        bookId: 'acts',
        chapter: 9,
        verseStart: 23,
        verseEnd: 25,
        label: 'Acts 9:23–25',
        note: 'Disciples lower Paul by night in a basket through an opening in Damascus’s perimeter wall.',
      },
      {
        bookId: '2-corinthians',
        chapter: 11,
        verseStart: 32,
        verseEnd: 33,
        label: '2 Cor 11:32–33',
        note: 'Paul independently recalls escaping the governor (ethnarch) under Nabataean King Aretas IV at Damascus.',
      },
    ],
    geoAliases: ['Damascus', 'Straight Street', 'Via Recta', 'Bab Sharqi'],
    confidence: 'confirmed',
  },

  {
    id: 'tyre-roman-hippodrome-basilica',
    title: 'Tyre Roman Hippodrome, Colonnaded Avenue & Basilica Ruins',
    siteName: 'Al-Bass & Al-Mina Archaeological Zones, Tyre',
    modernLocation: 'Tyre (Sour), South Governorate, Lebanon',
    country: 'Lebanon',
    lat: 33.2722,
    lng: 35.2097,
    category: 'excavation',
    era: 'apostolic-churches',
    dateCreated: '1st–4th centuries AD (Crusader overlay 12th c.)',
    yearSort: 150,
    discoveryYear: '1947–1975 (extensive excavations)',
    discoverer: 'Emir Maurice Chéhab (Directorate General of Antiquities of Lebanon)',
    currentLocation: 'In situ at Tyre UNESCO World Heritage Site; sarcophagi in National Museum of Beirut',
    summary:
      'Sprawling UNESCO Roman-Byzantine ruins spanning Tyre’s ancient Phoenician port peninsula and mainland necropolis—preserving one of the largest stone hippodromes of antiquity, a monumental triumphal arch, mosaic avenues, and the historic cathedral precinct.',
    biblicalSignificance:
      'Brings to life the cosmopolitan Phoenician metropolis whose countryside Jesus visited in Mark 7:24–31 and whose resilient apostolic congregation knelt with Paul, Luke, and their families on the Tyrian beach for seven days of prayer during Paul’s final voyage to Jerusalem (Acts 21:3–7).',
    keyFindings: [
      'The Al-Bass Roman Hippodrome (2nd c. AD), stretching ~480 meters in length with seating for ~20,000 spectators, ranks among the largest and best-preserved masonry chariot-racing arenas in the Roman world.',
      'A grand 20-meter-high 2nd-century marble triumphal arch spans the paved Roman approach road flanked by an arched stone aqueduct and hundreds of sculpted marble and limestone sarcophagi lining the Al-Bass necropolis.',
      'In the Al-Mina island city sector, excavations uncovered broad Roman colonnaded avenues paved with marble and geometric mosaics, public baths, a rectangular arena, and the historic harbors.',
      'The monumental cathedral ruins in the old island quarter overlie earlier Byzantine basilica foundations—traditionally connected to Bishop Paulinus’s celebrated c. AD 315 Basilica of Tyre, whose dedication oration Eusebius preserved in full (Church History 10.4).',
    ],
    scholarlyNote:
      'Because the medieval Crusader cathedral of St. Mark reused massive monolithic red-granite columns and disrupted lower strata, archaeologists continue to study whether Bishop Paulinus’s famous 4th-century basilica stood directly beneath the Crusader footprint or slightly nearby within the ancient city center.',
    churchIds: ['tyre'],
    scriptureRefs: [
      {
        bookId: 'acts',
        chapter: 21,
        verseStart: 3,
        verseEnd: 7,
        label: 'Acts 21:3–7',
        note: 'Paul’s cargo ship unloads at Tyre; local believers pray with him on the sandy beach before his departure.',
      },
      {
        bookId: 'mark',
        chapter: 7,
        verseStart: 24,
        verseEnd: 31,
        label: 'Mark 7:24–31',
        note: 'Jesus travels into the region of Tyre and heals the Syrophoenician woman’s daughter.',
      },
      {
        bookId: 'acts',
        chapter: 12,
        verseStart: 20,
        label: 'Acts 12:20',
        note: 'Notes Tyre and Sidon’s commercial dependence on King Herod Agrippa I’s Galilean grain supply.',
      },
    ],
    geoAliases: ['Tyre', 'Tyrus', 'Sour', 'Al-Bass', 'Phoenicia'],
    confidence: 'confirmed',
  },

  {
    id: 'gortyn-basilica-st-titus',
    title: 'Gortyn Roman Capital & Basilica of St. Titus',
    siteName: 'Gortyn (Gortyna) Archaeological Site',
    modernLocation: 'Agioi Deka, Messara Plain, Crete, Greece',
    country: 'Greece',
    lat: 35.0631,
    lng: 24.9469,
    category: 'excavation',
    era: 'early-christian',
    dateCreated: '1st century AD Roman capital; 6th century AD Basilica (over earlier sanctuary)',
    yearSort: 550,
    discoveryYear: '1884–present (continuous excavations)',
    discoverer: 'Federico Halbherr, Antonio Taramelli & Italian Archaeological School at Athens (SAIA)',
    currentLocation: 'In situ at Gortyn Archaeological Park, Crete; sculptures in Heraklion Archaeological Museum',
    summary:
      'The monumental ruins of Gortyn—provincial capital of Roman Crete and Cyrenaica—anchored by the soaring dressed-limestone apse of the Basilica of St. Titus honoring Paul’s trusted envoy and Crete’s first bishop.',
    biblicalSignificance:
      'Materially illustrates the administrative nerve center of first-century Crete where Paul left Titus to “put what remained into order, and appoint elders in every town” (Titus 1:5), documenting how the island’s earliest apostolic leadership became enshrined in Crete’s premier metropolitan church.',
    keyFindings: [
      'The Basilica of St. Titus (standing impressively near the Roman agora and Odeon) is a monumental 6th-century cross-in-square, tri-apsidal limestone church erected over an earlier early-Christian sanctuary to house the venerated relics of St. Titus.',
      'Directly adjacent stands the sprawling Roman Praetorium (governor’s palace complex), monumental baths, temple of Pythian Apollo, amphitheatre, and the Roman Odeon preserving the 5th-century BC Great Law Code of Gortyn.',
      'Additional early Christian basilicas excavated at nearby Mitropolis (including a massive five-aisled episcopal basilica paved with vibrant mosaics) demonstrate Gortyn’s stature as the metropolitan see of Crete.',
      'Epigraphic inscriptions across Gortyn document thriving Roman civic administration, Jewish diaspora ties across Crete, and uninterrupted early Christian veneration of Titus and the Ten Martyrs of Crete (Agioi Deka).',
    ],
    scholarlyNote:
      'The standing vaulted ashlar masonry of St. Titus’s Basilica largely dates to the Justinianic reconstruction (6th c. AD, modified in the 7th c. after seismic damage), though archaeological strata confirm Christian worship at Gortyn well before the Arab conquest of AD 828 forced the episcopal relics’ transfer to Heraklion (Candia).',
    churchIds: ['crete-gortyn'],
    scriptureRefs: [
      {
        bookId: 'titus',
        chapter: 1,
        verseStart: 5,
        label: 'Titus 1:5',
        note: 'Paul instructs Titus to remain in Crete to organize churches and appoint elders in every city.',
      },
      {
        bookId: 'acts',
        chapter: 27,
        verseStart: 7,
        verseEnd: 13,
        label: 'Acts 27:7–13',
        note: 'Paul’s Rome-bound grain ship shelters at Fair Havens—just south of Gortyn on Crete’s southern coast.',
      },
      {
        bookId: 'acts',
        chapter: 2,
        verseStart: 11,
        label: 'Acts 2:11',
        note: 'Cretan Jews and proselytes are explicitly named among the Pentecost crowd in Jerusalem.',
      },
    ],
    geoAliases: ['Gortyn', 'Gortyna', 'Crete', 'Agioi Deka'],
    confidence: 'confirmed',
  },

  {
    id: 'nicopolis-early-christian-basilicas',
    title: 'Actia Nicopolis & Early Christian Mosaic Basilicas (A & B)',
    siteName: 'Ancient Nicopolis (Basilica of Doumetios & Basilica of Alkyson)',
    modernLocation: 'Preveza, Epirus, Northwestern Greece',
    country: 'Greece',
    lat: 39.0083,
    lng: 20.7336,
    category: 'excavation',
    era: 'early-christian',
    dateCreated: '29 BC (Augustan city); 5th–6th centuries AD (Basilicas)',
    yearSort: 450,
    discoveryYear: '1913–present',
    discoverer: 'Alexandros Philadelpheus, Anastasios Orlandos & Konstantinos Zachos (Greek Archaeological Service)',
    currentLocation: 'In situ at Nicopolis Archaeological Park & Archaeological Museum of Nicopolis, Preveza, Greece',
    summary:
      'Emperor Augustus’s grand “City of Victory” overlooking the Gulf of Actium—the strategic Adriatic hub where Paul planned to winter (Titus 3:12)—now preserving six monumental early Christian basilicas paved with extraordinary narrative floor mosaics.',
    biblicalSignificance:
      'Explains why Paul chose Nicopolis as his winter staging base in Titus 3:12: positioned directly at the western maritime gateway connecting Greece, Dalmatia, and Italy, it grew into Epirus’s premier Roman metropolis and later one of the richest early Christian episcopal centers in the Balkan peninsula.',
    keyFindings: [
      'Founded in 29 BC by Octavian (Augustus) to commemorate his decisive 31 BC victory over Antony and Cleopatra at Actium, complete with a colossal hilltop Victory Monument adorned with bronze warship rams, twin harbors, aqueduct, odeon, and stadium.',
      'Basilica A (Basilica of Bishop Doumetios, 6th c. AD) preserves dazzling polychrome transept floor mosaics depicting the cosmic ocean teeming with sea life, Edenic fruit trees, hunting scenes, and a Greek donor inscription proclaiming the harmony of God’s creation.',
      'Basilica B (Basilica of Bishop Alkyson, late 5th c. AD) is the largest of Nicopolis’s six known early Christian churches—a massive five-aisled cathedral complex with an atrium, baptistery, and episcopal residence.',
      'Late-antique fortification walls built to guard the reduced Byzantine city reused earlier Roman architectural blocks while enclosing the thriving Christian basilica quarter.',
    ],
    scholarlyNote:
      'While no 1st-century house-church remains have yet been isolated beneath Nicopolis’s massive 5th–6th century basilicas, the scale of its early episcopal architecture and 2nd-century literary testimony (Eusebius notes Origen discovering a rare Greek Old Testament version at Nicopolis) confirm a continuous, deeply rooted Christian presence.',
    churchIds: ['nicopolis'],
    scriptureRefs: [
      {
        bookId: 'titus',
        chapter: 3,
        verseStart: 12,
        label: 'Titus 3:12',
        note: 'Paul summons Titus to join him at Nicopolis, where he has resolved to spend the winter.',
      },
      {
        bookId: 'romans',
        chapter: 15,
        verseStart: 19,
        label: 'Rom 15:19',
        note: 'Paul writes that he fulfilled the gospel ministry “all the way around to Illyricum,” bordering Epirus.',
      },
    ],
    geoAliases: ['Nicopolis', 'Nikopolis', 'Actia Nicopolis', 'Preveza', 'Epirus'],
    confidence: 'confirmed',
  },

  {
    id: 'tarsus-roman-road-pauls-well',
    title: 'Tarsus First-Century Basalt Roman Road & Traditional Well of St. Paul',
    siteName: 'Antik Yol (Ancient Street), Cleopatra Gate & St. Paul’s Well',
    modernLocation: 'Tarsus, Mersin Province, Turkey',
    country: 'Turkey',
    lat: 36.9178,
    lng: 34.8925,
    category: 'excavation',
    era: 'apostolic-churches',
    dateCreated: '1st century AD',
    yearSort: 50,
    discoveryYear: '1993 (Roman Road rescue dig) & 1999 (Well courtyard excavation)',
    discoverer: 'Tarsus Museum & Turkish Ministry of Culture rescue excavations',
    currentLocation: 'In situ in historic central Tarsus (UNESCO Tentative List site), Mersin Province, Turkey',
    summary:
      'A remarkably preserved 6.5-meter-wide basalt-paved 1st-century Roman street with subterranean stone drainage channels, paired with the Cleopatra Gate and the traditional Courtyard Well of St. Paul in Cilicia’s renowned Stoic university capital.',
    biblicalSignificance:
      'Grounds Paul’s proud self-introduction as “a citizen of no obscure city” (Acts 21:39) in tangible 1st-century urban infrastructure—evoking the sophisticated Greco-Roman streetscapes of his hometown where he returned after Jerusalem (Acts 9:30) and where Barnabas later recruited him for Antioch (Acts 11:25).',
    keyFindings: [
      'Accidentally uncovered during a 1993 construction dig in downtown Tarsus, the ~70-meter exposed stretch of basalt-paved 1st-century Roman road (6.5 m wide) boasts polygonal curb slabs, colonnaded portico sidewalks, and a covered subterranean sewage system.',
      'Strabo (Geography 14.5.13) praised Tarsus in Paul’s own generation as surpassing even Athens and Alexandria in zeal for philosophy and general education—illuminating Paul’s fluency in Stoic rhetoric (cf. Acts 17:28).',
      'Nearby stands the monumental Cleopatra Gate (reconstructed Roman/late-antique western sea gate leading toward the ancient Cydnus River harbor) and the colossal concrete core of the Roman Temple of Donuktaş.',
      'A 1999 rescue excavation in the Kızılmurat historic quarter exposed Roman-Byzantine residential masonry around the traditional 38-meter stone-lined “Well of St. Paul,” today protected on Turkey’s UNESCO Tentative List.',
    ],
    scholarlyNote:
      'Because modern Tarsus sits directly atop millennia of alluvial silt from the Cydnus River and continuous occupation, only small urban windows have reached 1st-century levels. The 1993 basalt road is securely Roman/1st-century, whereas linking the Kızılmurat courtyard well specifically to Saul’s childhood home rests on later Christian pilgrimage tradition.',
    churchIds: ['tarsus'],
    scriptureRefs: [
      {
        bookId: 'acts',
        chapter: 21,
        verseStart: 39,
        label: 'Acts 21:39',
        note: 'Paul declares to the Roman tribune: “I am a Jew, from Tarsus in Cilicia, a citizen of no obscure city.”',
      },
      {
        bookId: 'acts',
        chapter: 9,
        verseStart: 11,
        label: 'Acts 9:11',
        note: 'The risen Christ identifies his newly called apostle as “a man of Tarsus named Saul.”',
      },
      {
        bookId: 'acts',
        chapter: 22,
        verseStart: 3,
        label: 'Acts 22:3',
        note: 'Paul cites his birth in Tarsus in Cilicia alongside his Pharisaic training in Jerusalem.',
      },
      {
        bookId: 'acts',
        chapter: 11,
        verseStart: 25,
        label: 'Acts 11:25',
        note: 'Barnabas travels to Tarsus to seek out Saul and bring him to Antioch.',
      },
    ],
    geoAliases: ['Tarsus', 'Cilicia', 'Cydnus'],
    confidence: 'confirmed',
  },

  {
    id: 'alexandria-troas-harbor-and-assos',
    title: 'Alexandria Troas Roman Harbor & Coastal Road to Assos',
    siteName: 'Alexandria Troas (Dalyan) & Assos (Behramkale)',
    modernLocation: 'Ezine & Ayvacık Districts, Çanakkale Province, Turkey',
    country: 'Turkey',
    lat: 39.7517,
    lng: 26.1586,
    category: 'excavation',
    era: 'apostolic-churches',
    dateCreated: '1st–2nd centuries AD (founded 310 BC; Roman colony under Augustus)',
    yearSort: 56,
    discoveryYear: '1881–1883 (Assos, AIA); 1993–present (Alexandria Troas, Münster)',
    discoverer:
      'Joseph Thacher Clarke & Francis H. Bacon (Assos); Elmar Schwertheim & Erhan Öztepe (Alexandria Troas)',
    currentLocation: 'In situ at Alexandria Troas & Assos Archaeological Parks (Çanakkale), Turkey',
    summary:
      'The sprawling 400-hectare Roman colony port of Alexandria Troas—launching pad of the European gospel mission—linked by an ancient stone-paved coastal road to the fortified harbor acropolis of Assos.',
    biblicalSignificance:
      'Anchors two turning-point episodes in Acts: at Alexandria Troas, Paul received the Macedonian Man vision crossing from Asia into Europe (Acts 16:8–11) and raised young Eutychus during an all-night breaking of bread (Acts 20:5–12), before walking the coastal road south to board Luke’s vessel at Assos (Acts 20:13–14).',
    keyFindings: [
      'Alexandria Troas (Colonia Augusta Troadensis) boasted an engineered double-basin artificial harbor lined with granite columns, monumental forum, stadium, odeon, aqueduct, and the massive Herodes Atticus Baths.',
      'Its privileged Roman-colony status (ius Italicum) and direct shipping lane across to Samothrace and Neapolis made Troas the premier maritime ferry terminal linking Asia Minor to Macedonia (Acts 16:11; 2 Cor 2:12).',
      'Roughly 32 km (20 Roman miles) south along a surviving stone-paved Roman highway with a vaulted stone bridge over the Tuzla River lies Assos (Behramkale), perched on a volcanic acropolis crowned by an Archaic Temple of Athena.',
      'Excavations at Assos—the Archaeological Institute of America’s very first field project (1881)—exposed its monumental Hellenistic walls, agora, gymnasium, early Christian basilicas, and sheltered coastal mole where Paul embarked.',
    ],
    scholarlyNote:
      'Luke’s sudden transition from third-person “they” to first-person “we” in Acts 16:10 occurs precisely at Troas, prompting many New Testament historians to suggest Luke himself joined Paul’s mission team at this Roman colony port.',
    churchIds: ['troas', 'assos'],
    scriptureRefs: [
      {
        bookId: 'acts',
        chapter: 16,
        verseStart: 8,
        verseEnd: 11,
        label: 'Acts 16:8–11',
        note: 'At Troas Paul receives the night vision of the Macedonian man and sails directly to Samothrace and Neapolis.',
      },
      {
        bookId: 'acts',
        chapter: 20,
        verseStart: 5,
        verseEnd: 14,
        label: 'Acts 20:5–14',
        note: 'Paul raises Eutychus at Troas, then walks overland along the coastal road to meet his companions’ ship at Assos.',
      },
      {
        bookId: '2-timothy',
        chapter: 4,
        verseStart: 13,
        label: '2 Tim 4:13',
        note: 'Paul asks Timothy to bring the cloak, scrolls, and parchments left with Carpus at Troas.',
      },
    ],
    geoAliases: ['Alexandria Troas', 'Troas', 'Assos', 'Behramkale', 'Dalyan', 'Troad'],
    confidence: 'confirmed',
  },

  {
    id: 'perga-hellenistic-gate-and-colonade',
    title: 'Perga Hellenistic Twin-Tower Gate, Colonnaded Avenue & Basilica',
    siteName: 'Ancient Perge (Perga in Pamphylia)',
    modernLocation: 'Aksu (15 km east of Antalya), Antalya Province, Turkey',
    country: 'Turkey',
    lat: 36.9614,
    lng: 30.8539,
    category: 'excavation',
    era: 'apostolic-churches',
    dateCreated: '3rd century BC Hellenistic gate; 1st–2nd c. AD Roman avenue; 5th–6th c. Basilica',
    yearSort: 47,
    discoveryYear: '1946–present (continuous Istanbul University excavations)',
    discoverer: 'Arif Müfid Mansel, Jale İnan, Haluk Abbasoğlu & Sedef Çokay-Kepçe (Istanbul University)',
    currentLocation: 'In situ at Perge Archaeological Site (UNESCO Tentative List); sculptures in Antalya Museum',
    summary:
      'One of Anatolia’s best-preserved Greco-Roman cities, framed by iconic twin circular Hellenistic gate towers, a 300-meter marble colonnaded street bisected by a cascading water canal, and monumental early Christian basilicas.',
    biblicalSignificance:
      'Marks Paul and Barnabas’s entry into Asia Minor on the First Missionary Journey: sailing from Cyprus up the navigable Cestrus River into Perga (where John Mark turned back to Jerusalem, Acts 13:13), and returning there to preach before sailing home from nearby Attalia (Acts 14:24–26).',
    keyFindings: [
      'Visitors approaching from the ancient Cestrus River port entered through the dramatic twin circular Hellenistic South Gate towers (3rd c. BC)—standing when Paul and Barnabas walked into Perga c. AD 46–47.',
      'Beyond the gate stretches a sweeping 300-meter marble-paved colonnaded north–south street (cardo maximus) divided down its center by a 2-meter-wide terraced limestone water channel fed from a monumental Nymphaeum beneath the acropolis.',
      'Excavations also revealed a grand Roman agora, a 12,000-seat U-shaped vaulted stadium, a 14,000-seat theatre, monumental Roman baths, and inscriptions celebrating female civic benefactor Plancia Magna (early 2nd c. AD).',
      'Multiple early Christian churches—including the monumental South Basilica near the agora and an acropolis basilica—testify to Perga’s growth into the metropolitan Christian see of Pamphylia Secunda.',
    ],
    scholarlyNote:
      'Many scholars connect Paul’s brief arrival at low-lying, humid Perga—followed immediately by an arduous climb north into the Taurus highland plateau of Pisidian Antioch (Acts 13:13–14) and John Mark’s abrupt departure—with Paul’s remark in Galatians 4:13 that he first preached in Galatia “because of a bodily ailment” (often hypothesized as Pamphylian coastal malaria).',
    churchIds: ['perga', 'attalia'],
    scriptureRefs: [
      {
        bookId: 'acts',
        chapter: 13,
        verseStart: 13,
        verseEnd: 14,
        label: 'Acts 13:13–14',
        note: 'Paul and his companions sail from Paphos to Perga in Pamphylia, where John Mark departs for Jerusalem.',
      },
      {
        bookId: 'acts',
        chapter: 14,
        verseStart: 24,
        verseEnd: 26,
        label: 'Acts 14:24–26',
        note: 'On their return leg, Paul and Barnabas preach the word in Perga before descending to the port of Attalia.',
      },
    ],
    geoAliases: ['Perga', 'Perge', 'Pamphylia', 'Attalia', 'Antalya', 'Aksu'],
    confidence: 'confirmed',
  },
];

export const EXPANDED_NT_ENRICHMENT: Record<string, EntityEnrichment> = {
  // =========================================================================
  // SECOND TEMPLE & GOSPELS (1–11)
  // =========================================================================
  'yehohanan-crucifixion-heel-bone': {
    keyFacts: [
      {
        label: 'Iron Nail',
        value: '11.5 cm wrought-iron spike bent laterally through right heel',
      },
      {
        label: 'Wood Traces',
        value: 'Olive-wood washer plaque behind nail head; beam traces at tip',
      },
      {
        label: 'Ossuary Text',
        value: 'Aramaic/Hebrew: “Yehohanan ben Hagkol” (male, aged 24–28)',
      },
      {
        label: 'Excavation',
        value: 'Giv’at ha-Mivtar Tomb I, Jerusalem (V. Tzaferis, June 1968)',
      },
      {
        label: 'Collection',
        value: 'The Israel Museum, Jerusalem (original ossuary & cast; IAA)',
      },
    ],
    externalSources: [
      {
        title: 'Jehohanan',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Jehohanan',
        type: 'encyclopedia',
        note: 'Overview of the 1968 Giv’at ha-Mivtar tomb find and the 1985 Zias–Sekeles osteological reassessment.',
      },
      {
        title: 'Roman Crucifixion Methods Reveal the History of Crucifixion',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-topics/crucifixion/roman-crucifixion-methods-reveal-the-history-of-crucifixion/',
        type: 'excavation-report',
        note: 'Detailed archaeological analysis of Yehohanan’s pierced calcaneus, iron spike, and olive-wood washer.',
      },
      {
        title: 'Crucifixion in the Roman World',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/crucifixion-in-the-roman-world/',
        type: 'reference',
        note: 'Scholarly historical synthesis of Roman crucifixion practices in first-century Judea.',
      },
      {
        title: 'Archaeology of the Land of Israel Wing',
        publisher: 'The Israel Museum, Jerusalem',
        url: 'https://www.imj.org.il/en/wings/archaeology/archaeology-land-israel',
        type: 'museum',
        note: 'National museum exhibition wing displaying Second Temple burial artifacts and the Yehohanan ossuary.',
      },
    ],
  },

  'arch-of-titus-menorah-relief': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: 'Pentelic marble arch: 15.4 m high, 13.5 m wide, 4.75 m deep',
      },
      {
        label: 'Spoils Relief',
        value: '2.0 × 3.85 m panel: golden menorah, showbread table & trumpets',
      },
      {
        label: 'Polychromy',
        value: '2012 spectrometry detected original yellow-ochre gold pigment',
      },
      {
        label: 'Date & Patron',
        value: 'Erected c. AD 81 by Emperor Domitian honoring deified Titus',
      },
      {
        label: 'Location',
        value: 'In situ on the Via Sacra overlooking the Roman Forum, Rome',
      },
    ],
    externalSources: [
      {
        title: 'Arch of Titus',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Arch_of_Titus',
        type: 'encyclopedia',
        note: 'Architectural history, Latin dedicatory inscription, and relief iconography of the AD 81 Flavian arch.',
      },
      {
        title: 'The Arch of Titus Digital Restoration Project',
        publisher: 'Yeshiva University Center for Israel Studies',
        url: 'https://www.yu.edu/cis/activities/arch-of-titus',
        type: 'excavation-report',
        note: 'Official project page documenting 3D scanning and UV-VIS pigment discovery on the Menorah relief.',
      },
      {
        title: 'The Jewish Revolts Against Rome',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/the-jewish-revolts-from-rome/',
        type: 'reference',
        note: 'Historical context of the AD 66–73 war, destruction of Herod’s Temple, and Flavian triumph.',
      },
      {
        title: 'Arcus Titi / Arch of Titus (Place 236855821)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/236855821',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer record for the Arch of Titus on the Via Sacra.',
      },
    ],
  },

  'temple-trumpeting-place-inscription': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Carved Herodian limestone parapet block, ~2.43 × 1.0 m',
      },
      {
        label: 'Script & Text',
        value: 'Square Hebrew: “To the place of trumpeting to [declare]”',
      },
      {
        label: 'Findspot',
        value: 'AD 70 tumble on street below SW Temple Mount corner (1968)',
      },
      {
        label: 'Literary Match',
        value: 'Matches Josephus (War 4.582) on priestly Sabbath trumpet calls',
      },
      {
        label: 'Collection',
        value: 'The Israel Museum, Jerusalem (replica at Davidson Center)',
      },
    ],
    externalSources: [
      {
        title: 'Trumpeting Place Inscription',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Trumpeting_Place_inscription',
        type: 'encyclopedia',
        note: 'Hebrew transcription, translation options, and archaeological context of the 1968 find.',
      },
      {
        title: 'The Temple Mount in the Herodian Period',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/temple-at-jerusalem/the-temple-mount-in-the-herodian-period/',
        type: 'excavation-report',
        note: 'Field synthesis of Benjamin Mazar’s excavations along the southwestern and southern Temple Mount walls.',
      },
      {
        title: 'Archaeology of the Land of Israel Wing',
        publisher: 'The Israel Museum, Jerusalem',
        url: 'https://www.imj.org.il/en/wings/archaeology/archaeology-land-israel',
        type: 'museum',
        note: 'National museum collection exhibiting the original Herodian parapet inscription.',
      },
      {
        title: 'Hierosolyma / Jerusalem (Place 687928)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/687928',
        type: 'reference',
        note: 'Georeferenced historical gazetteer entry for ancient Jerusalem.',
      },
    ],
  },

  'theodotus-synagogue-inscription': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: 'Carved limestone dedicatory plaque, 75 × 41 cm (10 lines)',
      },
      {
        label: 'Language',
        value: 'Formal early Roman Koine Greek (pre-AD 70 Jerusalem)',
      },
      {
        label: 'Key Figure',
        value: 'Priest Theodotus son of Vettenus, third-gen archisynagogos',
      },
      {
        label: 'Excavation',
        value: 'Found in City of David cistern by Raymond Weill (Dec 1913)',
      },
      {
        label: 'Collection',
        value: 'Rockefeller Archaeological Museum, Jerusalem (IAA)',
      },
    ],
    externalSources: [
      {
        title: 'Theodotos Inscription',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Theodotos_inscription',
        type: 'encyclopedia',
        note: 'Full Greek text, English translation, and historical discussion linking Vettenus to Roman freedmen.',
      },
      {
        title: 'First Century Synagogues',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/first-century-synagogues/',
        type: 'reference',
        note: 'Scholarly overview of pre-AD 70 synagogue architecture, Torah study, and the Theodotus inscription.',
      },
      {
        title: 'City of David Archaeological Park',
        publisher: 'City of David National Park, Jerusalem',
        url: 'https://cityofdavid.org.il/en/',
        type: 'excavation-report',
        note: 'Site portal for the Ophel / City of David excavations where Raymond Weill recovered the inscription.',
      },
      {
        title: 'Israel Antiquities Authority',
        publisher: 'Israel Antiquities Authority (IAA)',
        url: 'https://www.iaa.org.il/',
        type: 'museum',
        note: 'Official custodian of the Rockefeller Archaeological Museum and national Second Temple epigraphy.',
      },
    ],
  },

  'masada-fortress-and-synagogue': {
    keyFacts: [
      {
        label: 'Elevation',
        value: 'Sheer desert plateau rising 400 m above the Dead Sea basin',
      },
      {
        label: 'Synagogue',
        value: '10.5 × 12 m casemate hall; genizah held Ezekiel 37 scroll',
      },
      {
        label: 'Siege Works',
        value: '8 camps of Legio X Fretensis, siege wall & ramp (AD 73/74)',
      },
      {
        label: 'Excavation',
        value: 'Yigael Yadin (1963–1965); UNESCO World Heritage Site (2001)',
      },
      {
        label: 'Location',
        value: 'Masada National Park, Israel; scrolls in Israel Museum / IAA',
      },
    ],
    externalSources: [
      {
        title: 'Masada',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Masada',
        type: 'encyclopedia',
        note: 'Comprehensive overview of Herod’s desert palaces, 1st-century synagogue, scrolls, and Roman siege works.',
      },
      {
        title: 'Masada (World Heritage List No. 1040)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1040/',
        type: 'unesco',
        note: 'Official UNESCO inscription recognizing Masada’s Herodian architecture and intact Roman siege system.',
      },
      {
        title: 'Masada National Park',
        publisher: 'Israel Nature and Parks Authority',
        url: 'https://en.parks.org.il/reserve-park/masada-national-park/',
        type: 'museum',
        note: 'Official site guide to the Northern Palace, synagogue, Roman bathhouse, and siege ramp.',
      },
      {
        title: 'Masada (Place 687968)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/687968',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for the fortress of Masada.',
      },
    ],
  },

  'jerusalem-pilgrimage-stepped-street': {
    keyFacts: [
      {
        label: 'Dimensions',
        value: '~600 m long × ~8 m wide stepped limestone street (~10,000 tons)',
      },
      {
        label: 'Coin Dating',
        value: '100+ sealed coins beneath slabs dated to AD 30–31 (Pilate)',
      },
      {
        label: 'Route',
        value: 'Ascends from Pool of Siloam directly to SW Temple Mount',
      },
      {
        label: 'Key Finds',
        value: 'Subterranean drainage channel, liquid-measuring table & weights',
      },
      {
        label: 'Excavators',
        value: 'Israel Antiquities Authority (Uziel, Szanton, Hagbi & Levy)',
      },
    ],
    externalSources: [
      {
        title: 'Stepped Street (Jerusalem)',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Stepped_street_(Jerusalem)',
        type: 'encyclopedia',
        note: 'Archaeological overview of the Siloam–Temple Mount stepped road and its Pontius Pilate coin dating.',
      },
      {
        title: 'City of David — Pilgrimage Road Excavations',
        publisher: 'City of David National Park, Jerusalem',
        url: 'https://cityofdavid.org.il/en/',
        type: 'excavation-report',
        note: 'Official archaeological park portal covering the ongoing excavation of the Tyropoeon stepped street.',
      },
      {
        title: 'Israel Antiquities Authority',
        publisher: 'Israel Antiquities Authority (IAA)',
        url: 'https://www.iaa.org.il/',
        type: 'excavation-report',
        note: 'Official agency directing the stratigraphic and numismatic excavation of the stepped street.',
      },
      {
        title: 'What Does Archaeology Tell Us about the New Testament?',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/what-does-archaeology-tell-us-about-the-new-testament/',
        type: 'reference',
        note: 'Scholarly overview of first-century material culture in Jerusalem and Galilee.',
      },
    ],
  },

  'galilean-stone-water-jars': {
    keyFacts: [
      {
        label: 'Material',
        value: 'Soft white chalkstone (qirton), immune to Levitical impurity',
      },
      {
        label: 'Jar Capacity',
        value: 'Lathe-turned qalal jars: 60–80 cm tall, ~40–80+ liters',
      },
      {
        label: 'Workshops',
        value: 'Galilean quarry caves at Einot Amitai (Reina) & Hizma (Judea)',
      },
      {
        label: 'Chronology',
        value: 'Peaked 1st c. BC – 1st c. AD across Jewish Galilee & Judea',
      },
      {
        label: 'Collections',
        value: 'The Israel Museum, Jerusalem & IAA Galilean collections',
      },
    ],
    externalSources: [
      {
        title: 'Stone Vessels in Ancient Judaea',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Stone_vessels_in_ancient_Judaea',
        type: 'encyclopedia',
        note: 'Survey of chalkstone lathe-turned jars, halakhic purity rules, and Galilean cave workshops.',
      },
      {
        title: 'What Does Archaeology Tell Us about the New Testament?',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/what-does-archaeology-tell-us-about-the-new-testament/',
        type: 'reference',
        note: 'Places chalkstone vessels and ritual baths within the material landscape of first-century Galilee.',
      },
      {
        title: 'Archaeology of the Land of Israel Wing',
        publisher: 'The Israel Museum, Jerusalem',
        url: 'https://www.imj.org.il/en/wings/archaeology/archaeology-land-israel',
        type: 'museum',
        note: 'Exhibition housing intact Second Temple chalkstone qalal water jars and hand-carved measuring cups.',
      },
    ],
  },

  'tyrian-shekel-and-tribute-coins': {
    keyFacts: [
      {
        label: 'Tyrian Shekel',
        value: '~14.2 g tetradrachm, ≥94% pure silver (126 BC – AD 66)',
      },
      {
        label: 'Temple Tax',
        value: 'One Tyrian shekel paid annual half-shekel tax for two adults',
      },
      {
        label: 'Tribute Coin',
        value: '3.8 g silver denarius of Tiberius bearing Caesar’s portrait',
      },
      {
        label: 'Widow’s Mite',
        value: 'Tiny bronze Hasmonean prutah (lepton), ~0.8–1.5 g',
      },
      {
        label: 'Collections',
        value: 'The Israel Museum (Jerusalem) & American Numismatic Society',
      },
    ],
    externalSources: [
      {
        title: 'Tyrian Shekel',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Tyrian_shekel',
        type: 'encyclopedia',
        note: 'Numismatic overview of Tyrian silver purity, mint marks, and mandatory Jerusalem Temple tax usage.',
      },
      {
        title: 'Taxes in First-Century Palestine',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/taxes-in-first-century-palestine/',
        type: 'reference',
        note: 'Historical briefing on the half-shekel Temple tax, Roman tribute, and Judean currency.',
      },
      {
        title: 'Money in the Biblical World',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/money/',
        type: 'reference',
        note: 'Survey of silver shekels, Roman denarii, and small bronze prutot circulating in Gospel-era Judea.',
      },
      {
        title: 'American Numismatic Society Collections',
        publisher: 'American Numismatic Society',
        url: 'https://numismatics.org/',
        type: 'museum',
        note: 'Premier research collection cataloging Tyrian tetradrachms, Tiberius denarii, and Judean prutot.',
      },
    ],
  },

  'herodium-palace-and-tomb': {
    keyFacts: [
      {
        label: 'Architecture',
        value: 'Artificial volcanic-cone fortress-palace (758 m elevation)',
      },
      {
        label: 'Mausoleum',
        value: '25-m hilltop tomb & smashed red-limestone sarcophagus (2007)',
      },
      {
        label: 'Royal Theatre',
        value: '400-seat theatre with frescoed private royal box (Pompeian)',
      },
      {
        label: 'Excavators',
        value: 'Virgilio Corbo (1962–1967) & Ehud Netzer (1972–2010)',
      },
      {
        label: 'Collections',
        value: 'Herodium National Park & Israel Museum, Jerusalem',
      },
    ],
    externalSources: [
      {
        title: 'Herodium',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Herodium',
        type: 'encyclopedia',
        note: 'Summary of Upper and Lower Herodium, the royal theatre box, and Ehud Netzer’s 2007 mausoleum discovery.',
      },
      {
        title: 'Herodium Park',
        publisher: 'Israel Nature and Parks Authority',
        url: 'https://en.parks.org.il/reserve-park/herodium-park/',
        type: 'museum',
        note: 'Official archaeological park guide to Herod’s hilltop fortress, synagogue, and tomb site.',
      },
      {
        title: 'Herod the Great: The King’s Final Journey',
        publisher: 'The Israel Museum, Jerusalem',
        url: 'https://www.imj.org.il/en/exhibitions/herod-great',
        type: 'museum',
        note: 'Landmark museum exhibition featuring the reconstructed red-limestone sarcophagus and royal theatre frescoes.',
      },
      {
        title: 'Herodeion / Herodium (Place 687916)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/687916',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Herodium southeast of Bethlehem.',
      },
    ],
  },

  'james-ossuary-inscription': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: '1st-c. Jerusalem soft limestone ossuary, 50.5 × 25 × 30.5 cm',
      },
      {
        label: 'Inscription',
        value: 'Aramaic: “James, son of Joseph, brother of Jesus” (20 letters)',
      },
      {
        label: 'Provenance',
        value: 'Antiquities market (Oded Golan); published by A. Lemaire 2002',
      },
      {
        label: 'Legal Verdict',
        value: '2003 IAA forgery report; 2012 Jerusalem court acquitted Golan',
      },
      {
        label: 'Consensus',
        value: 'Box authentic 1st c. AD; authenticity of second phrase debated',
      },
    ],
    externalSources: [
      {
        title: 'James Ossuary',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/James_Ossuary',
        type: 'encyclopedia',
        note: 'Balanced chronicle of the 2002 publication, 2003 IAA report, 2012 acquittal, and ongoing patina debate.',
      },
      {
        title: 'The James Ossuary',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/the-james-ossuary/',
        type: 'reference',
        note: 'Peer-reviewed scholarly assessment of the epigraphy, statistical onomastics, and unprovenanced status.',
      },
      {
        title: 'Why Did the James Ossuary Forgery Trial Verdict Find Oded Golan Not Guilty?',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-artifacts/artifacts-and-the-bible/why-did-the-james-ossuary-forgery-trial-verdict-find-oded-golan-and-robert-deutsch-not-guilty/',
        type: 'excavation-report',
        note: 'Summary of Judge Aharon Farkash’s 2012 Jerusalem District Court verdict and scientific testimonies.',
      },
      {
        title: 'Burial Practices in First Century Palestine',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/burial-practices-in-first-century-palestine/',
        type: 'reference',
        note: 'Cultural context of secondary ossuary bone burial in Herodian-period Jerusalem.',
      },
    ],
  },

  'jerusalem-first-century-mikvaot': {
    keyFacts: [
      {
        label: 'Complex Scale',
        value: '~40–50 rock-cut plastered ritual baths beside Southern Steps',
      },
      {
        label: 'Water Supply',
        value: 'Gravity-fed rainwater cisterns & grey hydraulic lime plaster',
      },
      {
        label: 'Architecture',
        value: 'Divided staircases separating impure & purified worshippers',
      },
      {
        label: 'Excavators',
        value: 'Benjamin Mazar, Meir Ben-Dov & Ronny Reich (1968–1978)',
      },
      {
        label: 'Location',
        value: 'In situ at Jerusalem Archaeological Park (Davidson Center)',
      },
    ],
    externalSources: [
      {
        title: 'Jerusalem Archaeological Park',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Jerusalem_Archaeological_Park',
        type: 'encyclopedia',
        note: 'Overview of the Southern Steps, Hulda Gates, Ophel mikva’ot complex, and Davidson Center.',
      },
      {
        title: 'Mikveh',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Mikveh',
        type: 'encyclopedia',
        note: 'Archaeological typology and halakhic requirements of Second Temple ritual immersion pools.',
      },
      {
        title: 'Baptism in Early Christianity',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/baptism-in-early-christianity/',
        type: 'reference',
        note: 'Connects Jewish ritual immersion practices to John the Baptist and Pentecost baptisms in Jerusalem.',
      },
      {
        title: 'The Temple Mount in the Herodian Period',
        publisher: 'Biblical Archaeology Society',
        url: 'https://www.biblicalarchaeology.org/daily/biblical-sites-places/temple-at-jerusalem/the-temple-mount-in-the-herodian-period/',
        type: 'excavation-report',
        note: 'Archaeological walkthrough of the Southern Steps pilgrimage entrances and surrounding mikva’ot.',
      },
    ],
  },

  // =========================================================================
  // LANDMARK BIBLICAL MANUSCRIPTS & PAPYRI (12–17)
  // =========================================================================
  'bodmer-papyri-p66-p75': {
    keyFacts: [
      {
        label: 'P66 Contents',
        value: 'Earliest near-complete Gospel of John (104+ leaves, c. AD 200)',
      },
      {
        label: 'P75 Contents',
        value: 'Earliest Luke + John single codex (102 pages, c. AD 175–225)',
      },
      {
        label: 'Textual Value',
        value: 'P75 mirrors Codex Vaticanus (B), proving early text stability',
      },
      {
        label: 'Provenance',
        value: 'Dishna / Pabau monastic cache, Upper Egypt (found 1952)',
      },
      {
        label: 'Repositories',
        value: 'Fondation Martin Bodmer (Geneva) & Vatican Library (Hanna 1)',
      },
    ],
    externalSources: [
      {
        title: 'Papyrus 75',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Papyrus_75',
        type: 'encyclopedia',
        note: 'Detailed breakdown of P75 (Bodmer XIV–XV / Hanna Papyrus 1), its staurograms, and Vaticanus kinship.',
      },
      {
        title: 'Papyrus Bodmer II (P66 — Gospel of John) Digital Facsimile',
        publisher: 'Bodmer Lab, University of Geneva',
        url: 'https://bodmerlab.unige.ch/fr/constellations/papyri/barcode/1072205287',
        type: 'primary-source',
        note: 'Official high-resolution digital manuscript viewer of P66 from the Fondation Martin Bodmer.',
      },
      {
        title: 'Pap.Hanna.1 (Mater Verbi / P75) Digital Manuscript',
        publisher: 'Digital Vatican Library (DigiVatLib)',
        url: 'https://digi.vatlib.it/view/MSS_Pap.Hanna.1(Mater.Verbi)',
        type: 'primary-source',
        note: 'Official Vatican Apostolic Library high-resolution facsimile of P75 (Luke & John).',
      },
      {
        title: 'Manuscript GA P66 Digital Viewer',
        publisher: 'Center for the Study of New Testament Manuscripts (CSNTM)',
        url: 'https://manuscripts.csntm.org/manuscript/View/GA_P66',
        type: 'primary-source',
        note: 'Archival scholarly photography of Papyrus 66 with leaf-by-leaf biblical navigation.',
      },
    ],
  },

  'codex-vaticanus-b03': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: '759 fine vellum leaves (~27 × 27 cm), 3-column uncial script',
      },
      {
        label: 'Date & Origin',
        value: 'c. AD 300–325; Egyptian / Alexandrian copying provenance',
      },
      {
        label: 'Contents',
        value: 'Nearly complete Greek Bible (LXX OT + NT through Heb 9:14)',
      },
      {
        label: 'Notable Feature',
        value: 'Ends Mark at 16:8 with blank column; marginal distigmai dots',
      },
      {
        label: 'Repository',
        value: 'Vatican Apostolic Library, Rome (MS Vat. gr. 1209; by 1475)',
      },
    ],
    externalSources: [
      {
        title: 'Codex Vaticanus',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Codex_Vaticanus',
        type: 'encyclopedia',
        note: 'Comprehensive description of B/03 paleography, lacunae, Mark 16 blank column, and textual significance.',
      },
      {
        title: 'Codex Vaticanus (Vat.gr.1209) Full Digital Facsimile',
        publisher: 'Digital Vatican Library (DigiVatLib)',
        url: 'https://digi.vatlib.it/view/MSS_Vat.gr.1209',
        type: 'primary-source',
        note: 'Complete official color digitization of all 759 leaves hosted by the Vatican Apostolic Library.',
      },
      {
        title: 'Manuscript GA 03 (Codex Vaticanus) Viewer',
        publisher: 'Center for the Study of New Testament Manuscripts (CSNTM)',
        url: 'https://manuscripts.csntm.org/manuscript/View/GA_03',
        type: 'primary-source',
        note: 'Indexed scholarly manuscript viewer for New Testament folios of Codex Vaticanus.',
      },
      {
        title: 'The Alexandrian Text',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/the-alexandrian-text/',
        type: 'reference',
        note: 'Explains why Vaticanus and P75 anchor modern critical editions of the Greek New Testament.',
      },
    ],
  },

  'codex-alexandrinus-a02': {
    keyFacts: [
      {
        label: 'Material & Size',
        value: '773 vellum leaves (~32 × 26 cm), 2-column Greek uncials',
      },
      {
        label: 'Date & Origin',
        value: 'Early-to-mid 5th c. AD; preserved in Alexandria until 1621',
      },
      {
        label: 'Premier Text',
        value: 'Highest-ranked early witness to Revelation & General Epistles',
      },
      {
        label: 'Extra Writings',
        value: 'Uniquely appends 1 & 2 Clement directly after Revelation',
      },
      {
        label: 'Repository',
        value: 'The British Library, London (Royal MS 1 D V–VIII; gifted 1627)',
      },
    ],
    externalSources: [
      {
        title: 'Codex Alexandrinus',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Codex_Alexandrinus',
        type: 'encyclopedia',
        note: 'History from Patriarch Cyril Lucaris to London, plus textual analysis of its composite NT blocks.',
      },
      {
        title: 'Manuscript GA 02 (Codex Alexandrinus) Digital Viewer',
        publisher: 'Center for the Study of New Testament Manuscripts (CSNTM)',
        url: 'https://manuscripts.csntm.org/manuscript/View/GA_02',
        type: 'primary-source',
        note: 'High-resolution digital images of the New Testament volume (Royal MS 1 D VIII).',
      },
      {
        title: 'The British Library',
        publisher: 'The British Library, London',
        url: 'https://www.bl.uk/',
        type: 'museum',
        note: 'Custodian institution exhibiting Codex Alexandrinus alongside Codex Sinaiticus in London.',
      },
      {
        title: 'The Text of Revelation and Early Scribes',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/the-text-of-revelation-and-early-scribes/',
        type: 'reference',
        note: 'Highlights Alexandrinus’s unmatched textual quality in reconstructing the Book of Revelation.',
      },
    ],
  },

  'oxyrhynchus-new-testament-papyri': {
    keyFacts: [
      {
        label: 'Scale of Find',
        value: '500,000+ papyri; 50+ NT MSS (~40% of all known NT papyri)',
      },
      {
        label: 'Star Witnesses',
        value: 'P1 (Matt 1), P90 (late 2nd-c. John 18–19), P115 (Rev “616”)',
      },
      {
        label: 'Date Range',
        value: '2nd–4th centuries AD (Greco-Roman town dump, Middle Egypt)',
      },
      {
        label: 'Discoverers',
        value: 'Bernard P. Grenfell & Arthur S. Hunt (Oxford, 1896–1907)',
      },
      {
        label: 'Repositories',
        value: 'Sackler / Bodleian Libraries & Ashmolean Museum, Oxford',
      },
    ],
    externalSources: [
      {
        title: 'Oxyrhynchus Papyri',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Oxyrhynchus_Papyri',
        type: 'encyclopedia',
        note: 'Catalog of Grenfell and Hunt’s excavations and complete inventory of Oxyrhynchus biblical manuscripts.',
      },
      {
        title: 'The Oxyrhynchus Papyri Project',
        publisher: 'University of Oxford & Egypt Exploration Society',
        url: 'https://oxyrhynchus.site.ox.ac.uk/',
        type: 'primary-source',
        note: 'Official Oxford project portal managing ongoing transcription and publication of the Oxyrhynchus archive.',
      },
      {
        title: 'Manuscript GA P1 (P.Oxy. 2 — Matthew 1) Digital Viewer',
        publisher: 'Center for the Study of New Testament Manuscripts (CSNTM)',
        url: 'https://manuscripts.csntm.org/manuscript/View/GA_P1',
        type: 'primary-source',
        note: 'High-resolution photography of P.Oxy. 2, the first NT papyrus cataloged in the Gregory-Aland list.',
      },
      {
        title: 'Oxyrhynchus / Pemdje (Place 736983)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/736983',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Oxyrhynchus (modern El-Bahnasa).',
      },
    ],
  },

  'chester-beatty-gospels-acts-p45': {
    keyFacts: [
      {
        label: 'Codex Scope',
        value: 'Earliest single codex uniting all Four Gospels + Book of Acts',
      },
      {
        label: 'Preservation',
        value: '30 surviving leaves of ~110 (~25 × 20 cm, bifolio quires)',
      },
      {
        label: 'Oldest Mark',
        value: 'Oldest extant Greek manuscript witness to the Gospel of Mark',
      },
      {
        label: 'Date & Origin',
        value: 'c. AD 250, Middle Egypt (acquired 1930–1931; edited Kenyon)',
      },
      {
        label: 'Repositories',
        value: 'Chester Beatty, Dublin (29 leaves) & Vienna ONB (1 leaf)',
      },
    ],
    externalSources: [
      {
        title: 'Papyrus 45',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Papyrus_45',
        type: 'encyclopedia',
        note: 'Leaf inventory, codicology, and textual character of P. Chester Beatty I across the Gospels and Acts.',
      },
      {
        title: 'Manuscript GA P45 (Chester Beatty I) Digital Viewer',
        publisher: 'Center for the Study of New Testament Manuscripts (CSNTM)',
        url: 'https://manuscripts.csntm.org/manuscript/View/GA_P45',
        type: 'primary-source',
        note: 'High-resolution archival digital photographs of the surviving mid-3rd-century leaves of P45.',
      },
      {
        title: 'Sacred Traditions Exhibition (Biblical Papyri)',
        publisher: 'Chester Beatty, Dublin',
        url: 'https://chesterbeatty.ie/exhibitions/sacred-traditions/',
        type: 'museum',
        note: 'Official Dublin museum gallery showcasing the Chester Beatty Biblical Papyri (P45, P46, P47).',
      },
      {
        title: 'Department of Papyri (Papyrus Collection)',
        publisher: 'Austrian National Library, Vienna',
        url: 'https://www.onb.ac.at/en/departments/papyrussammlung',
        type: 'museum',
        note: 'Repository safeguarding the matching Matthew 25–26 leaf of P45 (P.Vindob. G 31974).',
      },
    ],
  },

  'magdalen-papyrus-p64-p67': {
    keyFacts: [
      {
        label: 'Contents',
        value: 'Matthew 3, 5 & 26 (Passion & Sermon on the Mount fragments)',
      },
      {
        label: 'Format',
        value: 'Early 2-column Greek papyrus codex with nomina sacra (ΙΣ, ΚΣ)',
      },
      {
        label: 'Consensus Date',
        value: 'c. AD 175–200 (1st-c. redating thesis rejected by consensus)',
      },
      {
        label: 'Provenance',
        value: 'Purchased in Luxor, Egypt (1901) by Rev. C. B. Huleatt',
      },
      {
        label: 'Repositories',
        value: 'Magdalen College, Oxford (P64) & Montserrat Abbey (P67)',
      },
    ],
    externalSources: [
      {
        title: 'Magdalen Papyrus',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Magdalen_papyrus',
        type: 'encyclopedia',
        note: 'Overview of P64/P67 (and linked P4), Greek transcriptions, and the 1994 Thiede dating controversy.',
      },
      {
        title: 'The Magdalen Papyrus (P64): Early Fragments of the New Testament',
        publisher: 'Magdalen College, University of Oxford',
        url: 'https://www.magd.ox.ac.uk/blog/the-magdalen-papyrus-p64-possibly-the-earliest-known-fragments-of-the-new-testament-or-of-a-book/',
        type: 'museum',
        note: 'Official Oxford college curatorial essay on P.Magdalen Gr. 17 and its early codex structure.',
      },
      {
        title: 'Manuscript GA P64 Digital Viewer',
        publisher: 'Center for the Study of New Testament Manuscripts (CSNTM)',
        url: 'https://manuscripts.csntm.org/manuscript/View/GA_P64',
        type: 'primary-source',
        note: 'High-resolution archival images of the Matthew 26 papyrus fragments.',
      },
      {
        title: 'Museum of Montserrat',
        publisher: 'Abbey of Montserrat, Catalonia',
        url: 'https://www.museudemontserrat.cat/en/',
        type: 'museum',
        note: 'Repository associated with the Montserrat papyrus collection holding twin fragments P67.',
      },
    ],
  },

  // =========================================================================
  // APOSTOLIC & EARLY CHRISTIAN ARTIFACTS + CHURCH SITES (18–28)
  // =========================================================================
  'alexamenos-graffito-palatine': {
    keyFacts: [
      {
        label: 'Medium & Size',
        value: 'Incised wall plaster panel, ~38 × 34 cm (Palatine Paedagogium)',
      },
      {
        label: 'Greek Caption',
        value: '“ΑΛΕΞΑΜΕΝΟΣ ΣΕΒΕΤΕ ΘΕΟΝ” (“Alexamenos worships his god”)',
      },
      {
        label: 'Companion Note',
        value: 'Adjacent room reads “Alexamenos fidelis” (“is faithful”)',
      },
      {
        label: 'Date & Find',
        value: 'c. AD 200 (Severan Rome); unearthed 1857 on Palatine Hill',
      },
      {
        label: 'Collection',
        value: 'Palatine Museum (Museo Palatino), Rome, Italy',
      },
    ],
    externalSources: [
      {
        title: 'Alexamenos Graffito',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Alexamenos_graffito',
        type: 'encyclopedia',
        note: 'Historical context, Greek transcription, Tertullian parallels, and the adjacent “Alexamenos fidelis” find.',
      },
      {
        title: 'Alexamenos and Pagan Perceptions of Christians',
        publisher: 'Encyclopaedia Romana, University of Chicago',
        url: 'https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/graffito.html',
        type: 'reference',
        note: 'Classic scholarly commentary on the Palatine Paedagogium graffito and Roman onolatry libels.',
      },
      {
        title: 'The Crucifixion in Paul',
        publisher: 'Bible Odyssey (Society of Biblical Literature)',
        url: 'https://www.bibleodyssey.org/articles/the-crucifixion-in-paul/',
        type: 'reference',
        note: 'Explores the social scandal of proclaiming a crucified Messiah across the Greco-Roman world.',
      },
      {
        title: 'Palatium / Palatine Hill (Place 971691208)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/971691208',
        type: 'reference',
        note: 'Georeferenced gazetteer record for Rome’s imperial Palatine Hill.',
      },
    ],
  },

  'abercius-inscription-phrygia': {
    keyFacts: [
      {
        label: 'Material & Text',
        value: 'Carved marble pillar; 22 Greek hexameter lines (c. AD 190)',
      },
      {
        label: 'Pauline Note',
        value: 'Recounts journey to Rome & Nisibis “with Paul as companion”',
      },
      {
        label: 'Symbols',
        value: '“Pure Fish” (ICHTHYS), “shining seal” (baptism) & Eucharist',
      },
      {
        label: 'Discovery',
        value: 'Hieropolis in Phrygia (W. M. Ramsay, 1883; gifted to Rome 1892)',
      },
      {
        label: 'Collection',
        value: 'Pio-Christian Museum, Vatican Museums, Vatican City',
      },
    ],
    externalSources: [
      {
        title: 'Inscription of Abercius',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Inscription_of_Abercius',
        type: 'encyclopedia',
        note: 'Greek text, English translation, Ramsay’s 1883 discovery, and early Christian symbolic commentary.',
      },
      {
        title: 'Pio-Christian Museum',
        publisher: 'Vatican Museums',
        url: 'https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/museo-pio-cristiano.html',
        type: 'museum',
        note: 'Official Vatican Museums gallery housing the original Phrygian marble fragments of Abercius’s stele.',
      },
      {
        title: 'The Inscription of Abercius — Primary Text & Translation',
        publisher: 'Early Christian Writings',
        url: 'https://www.earlychristianwritings.com/abercius.html',
        type: 'primary-source',
        note: 'Complete English translation of all 22 lines with scholarly references and historical introduction.',
      },
      {
        title: 'Inscription of Abercius (Catholic Encyclopedia)',
        publisher: 'New Advent',
        url: 'https://www.newadvent.org/cathen/01040a.htm',
        type: 'encyclopedia',
        note: 'Detailed epigraphic comparison with the AD 216 Alexander epitaph and the Vita Abercii.',
      },
    ],
  },

  'pompeii-sator-and-herculaneum-cross': {
    keyFacts: [
      {
        label: 'Terminus Date',
        value: 'Sealed by Mount Vesuvius eruption in AD 79 (Bay of Naples)',
      },
      {
        label: 'Pompeii Square',
        value: '25-letter ROTAS–SATOR palindrome (Palaestra Grande, 1936)',
      },
      {
        label: 'Herculaneum',
        value: '43 × 36.5 cm wall cross recess (House of Bicentenary, 1938)',
      },
      {
        label: 'Nearby Church',
        value: 'Less than 30 km across bay from Puteoli church (Acts 28:13–14)',
      },
      {
        label: 'Consensus',
        value: 'Debated: likely shelf bracket & pre-Christian word square',
      },
    ],
    externalSources: [
      {
        title: 'Sator Square',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Sator_Square',
        type: 'encyclopedia',
        note: 'Analysis of the pre-AD 79 Pompeii ROTAS squares and scholarly debate over the Pater Noster anagram.',
      },
      {
        title: 'Il Quadrato del Sator dalla Palestra Grande',
        publisher: 'Pompeii Commitment (Archaeological Park of Pompeii)',
        url: 'https://pompeiicommitment.org/il-quadrato-del-sator-dalla-palestra-grande/',
        type: 'excavation-report',
        note: 'Curatorial study of the 1936 Palaestra Grande graffito from Pompeii’s official archaeological portal.',
      },
      {
        title: 'Parco Archeologico di Ercolano',
        publisher: 'Italian Ministry of Culture (Herculaneum Archaeological Park)',
        url: 'https://ercolano.cultura.gov.it/',
        type: 'museum',
        note: 'Official site portal for the Herculaneum excavations including the House of the Bicentenary.',
      },
      {
        title: 'Herculaneum (Place 432873)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/432873',
        type: 'reference',
        note: 'Georeferenced gazetteer entry for Roman Herculaneum on the Bay of Naples.',
      },
    ],
  },

  'miletus-theatre-god-fearers-inscription': {
    keyFacts: [
      {
        label: 'Greek Text',
        value: '“Place of the Jews, who are also called God-fearers” (theosebeis)',
      },
      {
        label: 'Findspot',
        value: '5th marble bench row, central-west section of Great Theatre',
      },
      {
        label: 'Theatre Scale',
        value: '15,000-seat Roman civic theatre overlooking Lion Harbor',
      },
      {
        label: 'Date & Find',
        value: '2nd–3rd c. AD inscription; dug by Theodor Wiegand (1906)',
      },
      {
        label: 'Location',
        value: 'In situ at Miletus Archaeological Site, Balat, Turkey',
      },
    ],
    externalSources: [
      {
        title: 'Miletus',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Miletus',
        type: 'encyclopedia',
        note: 'Historical and archaeological overview of the Ionian port, its Great Theatre, and harbor topography.',
      },
      {
        title: 'Miletus Excavation Project',
        publisher: 'University of Hamburg (Miletgrabung)',
        url: 'https://www.miletgrabung.uni-hamburg.de/en.html',
        type: 'excavation-report',
        note: 'Official German archaeological mission continuing fieldwork and epigraphic study at Miletus.',
      },
      {
        title: 'Miletus — Ancient Ionian Port',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/miletus/',
        type: 'reference',
        note: 'Illustrated historical guide to Miletus’s harbors, Great Theatre, and Roman civic monuments.',
      },
      {
        title: 'Miletos / Miletus (Place 599799)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/599799',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer record for Miletus in Caria/Ionia.',
      },
    ],
  },

  'damascus-straight-street-roman-arch': {
    keyFacts: [
      {
        label: 'Street Plan',
        value: '1.5 km east–west Roman decumanus (~26 m wide colonnade)',
      },
      {
        label: 'Roman Arch',
        value: '2nd-c. triple-bay arch found 4.5 m below grade; restored 1947',
      },
      {
        label: 'Eastern Gate',
        value: 'Bab Sharqi: only intact monumental triple-arch Roman gate',
      },
      {
        label: 'Tradition',
        value: 'Subterranean Chapel of St. Ananias near Bab Sharqi quarter',
      },
      {
        label: 'Heritage',
        value: 'UNESCO World Heritage Old City of Damascus (inscribed 1979)',
      },
    ],
    externalSources: [
      {
        title: 'Straight Street',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Straight_Street',
        type: 'encyclopedia',
        note: 'Urban history of Damascus’s Via Recta, Bab Sharqi gate, restored Roman arch, and Acts 9 setting.',
      },
      {
        title: 'Ancient City of Damascus (World Heritage List No. 20)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/20/',
        type: 'unesco',
        note: 'Official UNESCO listing preserving the Hellenistic-Roman street grid of Old Damascus.',
      },
      {
        title: 'Damascus — Ancient City History',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/damascus/',
        type: 'reference',
        note: 'Historical overview of Seleucid, Nabataean, and Roman Damascus.',
      },
      {
        title: 'Damascus (Place 678106)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/678106',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Damascus.',
      },
    ],
  },

  'tyre-roman-hippodrome-basilica': {
    keyFacts: [
      {
        label: 'Hippodrome',
        value: '480 m long, 20,000-seat stone arena (2nd c. AD, Al-Bass)',
      },
      {
        label: 'Monuments',
        value: '20-m triumphal arch, aqueduct, necropolis & mosaic avenues',
      },
      {
        label: 'Basilica Site',
        value: 'Cathedral ruins overlying historic early Byzantine church zone',
      },
      {
        label: 'Excavator',
        value: 'Emir Maurice Chéhab (Lebanese Antiquities, 1947–1975)',
      },
      {
        label: 'Heritage',
        value: 'UNESCO World Heritage Site of Tyre (inscribed 1984)',
      },
    ],
    externalSources: [
      {
        title: 'Tyre Hippodrome',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Tyre_Hippodrome',
        type: 'encyclopedia',
        note: 'Architectural survey of the Al-Bass Roman hippodrome, triumphal arch, and necropolis.',
      },
      {
        title: 'Tyre (World Heritage List No. 299)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/299/',
        type: 'unesco',
        note: 'Official UNESCO documentation for Tyre’s Al-Bass and Al-Mina Roman-Byzantine archaeological zones.',
      },
      {
        title: 'Tyre — Ancient Phoenician & Roman Port',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/tyre/',
        type: 'reference',
        note: 'Illustrated historical overview of Tyre’s harbors, Roman monuments, and Al-Bass ruins.',
      },
      {
        title: 'Tyros / Tyre (Place 678437)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/678437',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for ancient Tyre.',
      },
    ],
  },

  'gortyn-basilica-st-titus': {
    keyFacts: [
      {
        label: 'Civic Status',
        value: 'Provincial capital of Roman Creta et Cyrenaica (Messara Plain)',
      },
      {
        label: 'Basilica',
        value: '6th-c. domed limestone Basilica of St. Titus over early shrine',
      },
      {
        label: 'Site Features',
        value: 'Roman Praetorium, Odeon (Law Code), baths & Mitropolis church',
      },
      {
        label: 'Excavators',
        value: 'Federico Halbherr & Italian School at Athens (1884–present)',
      },
      {
        label: 'Location',
        value: 'In situ at Gortyn Archaeological Site, Agioi Deka, Crete',
      },
    ],
    externalSources: [
      {
        title: 'Gortyn',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Gortyn',
        type: 'encyclopedia',
        note: 'Overview of Roman Gortyn’s provincial capital monuments, Praetorium, and Basilica of St. Titus.',
      },
      {
        title: 'Gortyna Excavations Archive',
        publisher: 'Italian Archaeological School at Athens (SAIA)',
        url: 'https://www.scuoladiatene.it/index.php?option=com_content&view=article&id=14',
        type: 'excavation-report',
        note: 'Official archaeological mission documenting Gortyn’s Roman capital and early Christian basilicas.',
      },
      {
        title: 'Gortyn / Gortyna (Place 589796)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/589796',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer record for Gortyn on Crete.',
      },
    ],
  },

  'nicopolis-early-christian-basilicas': {
    keyFacts: [
      {
        label: 'Foundation',
        value: 'Founded 29 BC by Augustus celebrating Actium victory (31 BC)',
      },
      {
        label: 'Basilicas',
        value: '6 early Christian churches; Basilicas A (Doumetios) & B (Alkyson)',
      },
      {
        label: 'Mosaics',
        value: '5th–6th c. creation, ocean, Edenic trees & donor inscriptions',
      },
      {
        label: 'Pauline Link',
        value: 'Paul planned to winter at this Adriatic port hub (Titus 3:12)',
      },
      {
        label: 'Location',
        value: 'Nicopolis Archaeological Park & Museum, Preveza, Greece',
      },
    ],
    externalSources: [
      {
        title: 'Nicopolis',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Nicopolis',
        type: 'encyclopedia',
        note: 'History of Augustus’s Actium victory city and detailed survey of Basilicas A through F.',
      },
      {
        title: 'Archaeological Museum of Nicopolis',
        publisher: 'Hellenic Ministry of Culture (Nicopolis Museum)',
        url: 'https://nicopolismuseum.gr/en/homepage/',
        type: 'museum',
        note: 'Official museum portal exhibiting Nicopolis’s Augustan monuments and early Christian finds.',
      },
      {
        title: 'Archaeological Site of Nikopolis (Tentative List No. 5861)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/tentativelists/5861/',
        type: 'unesco',
        note: 'Official UNESCO dossier summarizing Nicopolis’s Roman urban plan and early Christian basilicas.',
      },
      {
        title: 'Nikopolis / Actia Nicopolis (Place 531013)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/531013',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Nicopolis in Epirus.',
      },
    ],
  },

  'tarsus-roman-road-pauls-well': {
    keyFacts: [
      {
        label: 'Roman Street',
        value: '6.5-m-wide 1st-c. basalt road with subterranean drainage (1993)',
      },
      {
        label: 'Well Complex',
        value: 'Traditional 38-m stone-lined Well of St. Paul (dug 1999)',
      },
      {
        label: 'Civic Fame',
        value: 'Capital of Cilicia; famed Stoic university center (Strabo)',
      },
      {
        label: 'Landmarks',
        value: 'Cleopatra Gate, Donuktaş Roman temple & historic quarters',
      },
      {
        label: 'Heritage',
        value: 'In situ in Tarsus, Turkey (UNESCO Tentative List No. 1409)',
      },
    ],
    externalSources: [
      {
        title: 'Ancient Road in Tarsus',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Ancient_road_in_Tarsus',
        type: 'encyclopedia',
        note: 'Details the 1993 discovery, 6.5 m basalt paving, colonnade curb, and covered sewer channel.',
      },
      {
        title: 'Tarsus — Ancient Metropolis of Cilicia',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/tarsus/',
        type: 'reference',
        note: 'Historical overview of Hellenistic and Roman Tarsus, birthplace of the Apostle Paul.',
      },
      {
        title: 'St. Paul Church, St. Paul’s Well and Historic Quarters (Tentative List No. 1409)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/tentativelists/1409/',
        type: 'unesco',
        note: 'Official UNESCO tentative heritage dossier covering Tarsus’s Pauline landmarks and ancient street.',
      },
      {
        title: 'Tarsos / Tarsus (Place 648789)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/648789',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Tarsus in Cilicia.',
      },
    ],
  },

  'alexandria-troas-harbor-and-assos': {
    keyFacts: [
      {
        label: 'Troas Footprint',
        value: '400-hectare Roman colony port with double-basin harbor',
      },
      {
        label: 'Coastal Road',
        value: '~32 km paved Roman route & Tuzla bridge linking Troas to Assos',
      },
      {
        label: 'Assos Harbor',
        value: 'Fortified acropolis, Athena temple & breakwater port (AIA 1881)',
      },
      {
        label: 'Acts Events',
        value: 'Macedonian vision (16:9), Eutychus raised (20:9), Assos walk',
      },
      {
        label: 'Locations',
        value: 'Dalyan (Alexandria Troas) & Behramkale (Assos), Turkey',
      },
    ],
    externalSources: [
      {
        title: 'Alexandria Troas',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Alexandria_Troas',
        type: 'encyclopedia',
        note: 'Overview of the Roman colony harbor, Herodes Atticus Baths, forum, and Pauline voyages.',
      },
      {
        title: 'Forschungsstelle Asia Minor (Alexandria Troas Excavations)',
        publisher: 'University of Münster',
        url: 'https://www.uni-muenster.de/AsiaMinor/index.shtml',
        type: 'excavation-report',
        note: 'Official research institute directing modern archaeological fieldwork at Alexandria Troas.',
      },
      {
        title: 'Archaeological Site of Assos (Tentative List No. 6242)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/tentativelists/6242/',
        type: 'unesco',
        note: 'Official UNESCO heritage dossier for the fortified port city of Assos in the Troad.',
      },
      {
        title: 'Alexandria Troas (Place 550434)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/550434',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for Alexandria Troas.',
      },
    ],
  },

  'perga-hellenistic-gate-and-colonade': {
    keyFacts: [
      {
        label: 'City Gate',
        value: 'Iconic twin circular 3rd-c. BC Hellenistic South Gate towers',
      },
      {
        label: 'Colonnade',
        value: '300-m marble cardo maximus split by cascading water canal',
      },
      {
        label: 'Monuments',
        value: '12,000-seat stadium, theatre, Roman agora & South Basilica',
      },
      {
        label: 'Excavators',
        value: 'Istanbul University (Mansel, İnan & Abbasoğlu, 1946–present)',
      },
      {
        label: 'Heritage',
        value: 'Perge Site, Aksu/Antalya (UNESCO Tentative List No. 5411)',
      },
    ],
    externalSources: [
      {
        title: 'Perga',
        publisher: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Perga',
        type: 'encyclopedia',
        note: 'Overview of Perga’s Hellenistic gate, water-channel avenue, Plancia Magna court, and Acts 13–14 visits.',
      },
      {
        title: 'Perge — Ancient Pamphylian City',
        publisher: 'Livius.org',
        url: 'https://www.livius.org/articles/place/perge/',
        type: 'reference',
        note: 'Illustrated archaeological guide to Perga’s twin gate towers, colonnaded avenue, and stadium.',
      },
      {
        title: 'Archaeological Site of Perge (Tentative List No. 5411)',
        publisher: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/tentativelists/5411/',
        type: 'unesco',
        note: 'Official UNESCO tentative listing documenting Perga’s Hellenistic-Roman urban architecture.',
      },
      {
        title: 'Perge / Perga (Place 639048)',
        publisher: 'Pleiades Gazetteer of the Ancient World',
        url: 'https://pleiades.stoa.org/places/639048',
        type: 'reference',
        note: 'Georeferenced ancient-world gazetteer entry for ancient Perge in Pamphylia.',
      },
    ],
  },
};
