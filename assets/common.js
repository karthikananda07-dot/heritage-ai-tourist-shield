/**
 * Heritage AI - Shared Offline Utilities & Fallback Manifest
 */
(function (global) {
  'use strict';

  const FALLBACK_DATABASE = {
    "app": {
      "name": "Heritage AI: Offline Reconstruction & Tourist Shield",
      "version": "1.1.0",
      "offline_ready": true
    },
    "monuments": [
      {
        "id": "sanchi-stupa",
        "name": "Sanchi Stupa - Great Stupa #1",
        "location": "Sanchi, Madhya Pradesh, India",
        "period": "3rd Century BCE - 1st Century CE (Mauryan / Satavahana)",
        "architectural_style": "Buddhist Stupa with Ornate Torana Gateways",
        "preservation_score": 88,
        "ruin_description": "Weathered hemispherical stone dome with partially eroded stone railings and missing upper parasol structural elements.",
        "reconstructed_description": "Pristine white polished plaster finish adorned with gold harmika, triple chatra umbrella, fully carved 4 cardinal Torana gateways showing Jataka tales, and vibrant monks circumambulating the pradakshina path.",
        "decade_milestones": [
          {
            "year": "3rd BCE",
            "title": "Ashokan Foundation",
            "desc": "Original brick mound commissioned by Emperor Ashoka."
          },
          {
            "year": "1st BCE",
            "title": "Satavahana Golden Era",
            "desc": "Addition of four intricately carved stone Toranas (gateways)."
          },
          {
            "year": "1818 AD",
            "title": "British Rediscovery",
            "desc": "General Taylor finds ruins overgrown by jungle, damaged by treasure hunters."
          },
          {
            "year": "2026 AD",
            "title": "AI Restored Digital Twin",
            "desc": "3D volumetric restoration with acoustic frequency mapping."
          }
        ],
        "materials": [
          "Sandstone",
          "Brick Core",
          "Lime Plaster",
          "Bronze Umbrella Finials"
        ],
        "threats": [
          "Acid Rain",
          "Bio-vegetation root stress",
          "Micro-cracking from seismic tremor"
        ],
        "coordinates": {
          "lat": 23.4793,
          "lng": 77.7397
        }
      },
      {
        "id": "konark-sun-temple",
        "name": "Konark Sun Temple - Surya Devalaya",
        "location": "Konark, Puri, Odisha, India",
        "period": "13th Century CE (Eastern Ganga Dynasty)",
        "architectural_style": "Kalinga Architecture - Stone Chariot Design",
        "preservation_score": 62,
        "ruin_description": "The main Vimana sanctuary spire collapsed in the 19th century. The surviving Jagamohana hall is filled with sand for structural support.",
        "reconstructed_description": "Majestic 227-foot stone vimana soaring over the Bay of Bengal, pulled by 7 rearing stone horses and 24 carved solar wheels acting as precise sundials.",
        "decade_milestones": [
          {
            "year": "1250 CE",
            "title": "Consecration by King Narasimhadeva I",
            "desc": "1,200 artisans spent 12 years erecting the colossal solar chariot."
          },
          {
            "year": "1627 CE",
            "title": "De-consecration",
            "desc": "Sun idol moved to Puri Jagannath temple after sanctuary structural shifts."
          },
          {
            "year": "1903 AD",
            "title": "Sand Infill",
            "desc": "British administration fills Jagamohana with sand to prevent total collapse."
          },
          {
            "year": "2026 AD",
            "title": "Full Volumetric AI Reconstruction",
            "desc": "Virtual skyward Vimana replacement based on palm-leaf architectural manuscripts."
          }
        ],
        "materials": [
          "Khondalite Stone",
          "Chlorite Relief Sculptures",
          "Iron Beams"
        ],
        "threats": [
          "Saline sea air corrosion",
          "Sandstone exfoliation",
          "Groundwater seepage"
        ],
        "coordinates": {
          "lat": 19.8876,
          "lng": 86.0945
        }
      },
      {
        "id": "hampi-stone-chariot",
        "name": "Hampi Vittala Temple & Stone Chariot",
        "location": "Hampi, Vijayanagara, Karnataka, India",
        "period": "15th-16th Century CE (Vijayanagara Empire)",
        "architectural_style": "Dravidian Vijayanagara Imperial Style",
        "preservation_score": 75,
        "ruin_description": "Chariot brick spire lost; surrounding musical pillars show fractures from 1565 Battle of Talikota and centuries of weathering.",
        "reconstructed_description": "Glorious gilded brick superstructure atop the Garuda stone chariot, surrounded by 56 resonant granite Saptaswara pillars chiming in harmonic scale.",
        "decade_milestones": [
          {
            "year": "1513 CE",
            "title": "Krishna Deva Raya Expansion",
            "desc": "Vittala temple complex expanded with musical pillared halls."
          },
          {
            "year": "1565 CE",
            "title": "Fall of Vijayanagara",
            "desc": "Sack of Hampi by Deccan Sultanates; structural fires burn timber roofs."
          },
          {
            "year": "1986 AD",
            "title": "UNESCO World Heritage Status",
            "desc": "Global preservation effort begins for 4,100 hectares of Hampi monuments."
          },
          {
            "year": "2026 AD",
            "title": "Resonance & 3D Spatial Twin",
            "desc": "Acoustic modeling of musical pillar harmonics."
          }
        ],
        "materials": [
          "Granite",
          "Stucco",
          "Burnt Brick Spire",
          "Pigmented Plaster"
        ],
        "threats": [
          "Tourist physical contact vibration",
          "Thermal expansion shock",
          "Monsoon runoff stress"
        ],
        "coordinates": {
          "lat": 15.335,
          "lng": 76.46
        }
      },
      {
        "id": "ajanta-cave-1",
        "name": "Ajanta Caves - Cave 1 Monastic Sanctuary",
        "location": "Sambhaji Nagar, Maharashtra, India",
        "period": "2nd Century BCE - 5th Century CE (Satavahana / Vakataka)",
        "architectural_style": "Rock-cut Buddhist Vihara with Tempera Frescoes",
        "preservation_score": 81,
        "ruin_description": "Faded mural pigment due to historic soot, varnish yellowing, moisture leaks, and micro-flaking of organic plaster layers.",
        "reconstructed_description": "Radiant lapis lazuli, malachite, and gold leaf murals of Bodhisattva Padmapani & Vajrapani illuminated under authentic oil-lamp warmth.",
        "decade_milestones": [
          {
            "year": "480 CE",
            "title": "Vakataka Royal Patrons",
            "desc": "Harisena court artists complete master murals using mineral pigments."
          },
          {
            "year": "1819 AD",
            "title": "John Smith Rediscovery",
            "desc": "British hunting party stumbles upon hidden cliffside caves above Waghora river."
          },
          {
            "year": "1920 AD",
            "title": "Shellac Varnish Application",
            "desc": "Early restoration attempts inadvertently darken original pigments."
          },
          {
            "year": "2026 AD",
            "title": "Multispectral AI Pigment Retrieval",
            "desc": "Non-destructive digital restoration of lost mineral layers."
          }
        ],
        "materials": [
          "Basalt Rock",
          "Clay & Cow Dung Plaster",
          "Lapis Lazuli",
          "Malachite",
          "Red Ochre"
        ],
        "threats": [
          "Relative humidity fluctuation",
          "Microbial biofilm",
          "Varnish oxidation"
        ],
        "coordinates": {
          "lat": 20.5519,
          "lng": 75.7033
        }
      },
      {
        "id": "taj-mahal",
        "name": "Taj Mahal - Ivory-White Marble Mausoleum",
        "location": "Agra, Uttar Pradesh, India",
        "period": "1632-1653 CE (Mughal Empire)",
        "architectural_style": "Mughal Architecture with Persian & Timurid Influences",
        "preservation_score": 91,
        "ruin_description": "Weathered marble with discoloration from pollution, minor inlay loss, and surrounding garden wear from heavy visitation.",
        "reconstructed_description": "Pristine ivory-white Makrana marble gleaming at dawn, fully restored pietra dura inlay, symmetrical charbagh gardens, reflecting pools, and four minarets framing the luminous central dome.",
        "decade_milestones": [
          {
            "year": "1632 CE",
            "title": "Commissioned by Shah Jahan",
            "desc": "Construction begins in memory of Mumtaz Mahal on the Yamuna riverbank."
          },
          {
            "year": "1653 CE",
            "title": "Complex Completion",
            "desc": "Main mausoleum, mosque, guest house, and charbagh gardens completed."
          },
          {
            "year": "1998 AD",
            "title": "Pollution Mitigation",
            "desc": "Conservation efforts begin to counter yellowing from industrial emissions."
          },
          {
            "year": "2026 AD",
            "title": "AI Heritage Twin",
            "desc": "High-fidelity 3D twin tracks marble aging, inlay condition, and visitor impact."
          }
        ],
        "materials": [
          "Makrana Marble",
          "Red Sandstone",
          "Jade & Jasper Inlay",
          "Lapis Lazuli"
        ],
        "threats": [
          "Air pollution discoloration",
          "Yamuna river pollution",
          "Visitor footfall stress"
        ],
        "coordinates": {
          "lat": 27.1751,
          "lng": 78.0421
        }
      },
      {
        "id": "qutub-minar",
        "name": "Qutub Minar - Victory Tower of Delhi",
        "location": "Mehrauli, Delhi, India",
        "period": "1199-1220 CE (Delhi Sultanate)",
        "architectural_style": "Indo-Islamic Afghan Architecture",
        "preservation_score": 84,
        "ruin_description": "Tall fluted sandstone tower with weathered carvings, historic quake damage repairs, and fenced perimeter restricting close access.",
        "reconstructed_description": "Restored red sandstone and marble bands glowing at sunset, crisp Quranic calligraphy bands, intact balcony muqarnas, and the original minaret silhouette against the Qutb complex skyline.",
        "decade_milestones": [
          {
            "year": "1199 CE",
            "title": "Foundation by Qutb ud-Din Aibak",
            "desc": "First storey erected to mark the establishment of Delhi Sultanate."
          },
          {
            "year": "1220 CE",
            "title": "Iltutmish Expansion",
            "desc": "Three additional storeys added, refining the tapering tower form."
          },
          {
            "year": "1369 CE",
            "title": "Firoz Shah Repairs",
            "desc": "Lightning-damaged upper storeys repaired with marble additions."
          },
          {
            "year": "2026 AD",
            "title": "Structural Digital Monitoring",
            "desc": "AI model monitors tilt, stone decay, and seismic resilience."
          }
        ],
        "materials": [
          "Red Sandstone",
          "Buff Sandstone",
          "Marble",
          "Iron Dowels"
        ],
        "threats": [
          "Airborne soot",
          "Seismic vibration",
          "Rainwater ingress in joints"
        ],
        "coordinates": {
          "lat": 28.5245,
          "lng": 77.1855
        }
      }
    ],
    "translations": [
      {
        "id": "tr-01",
        "monument_id": "sanchi-stupa",
        "script_name": "Ashokan Brahmi (3rd Century BCE)",
        "original_sample": "𑀲𑀁𑀘𑀺 𑀤𑀸𑀦𑀁 𑀥𑀫𑀼𑀓𑀲 𑀪𑀺𑀔𑀼𑀦𑀺𑀬𑀸",
        "latin_transliteration": "Sanchi danam Dhammakasa bhikkhuniya",
        "target_languages": {
          "English": "Gift of the nun Dhammaka to the sacred Sanchi Stupa sanctuary for the accumulation of merit.",
          "Hindi": "सांची स्तूप के लिए भिक्षुणी धम्मका का पवित्र दान।",
          "Tamil": "சாஞ்சி ஸ்தூபிக்கு பிக்சுணி தம்மகாவின் புனித கொடை.",
          "Telugu": "సాంచి స్థూపానికి భిక్షుణి ధమ్మకా చేసిన పవిత్ర విరాళం."
        },
        "historical_context": "Found on the southern balustrade stone rail. Proves democratic crowd-funding of ancient Buddhist monuments by ordinary citizens & nuns.",
        "glyphs": [
          {
            "symbol": "𑀲𑀁",
            "read": "Sa-m",
            "meaning": "Sacred / Harmony"
          },
          {
            "symbol": "𑀘𑀺",
            "read": "Chi",
            "meaning": "Gathering place"
          },
          {
            "symbol": "𑀤𑀸𑀦𑀁",
            "read": "Danam",
            "meaning": "Charitable Gift"
          },
          {
            "symbol": "𑀪𑀺𑀔𑀼𑀦𑀺𑀬𑀸",
            "read": "Bhikkhuniya",
            "meaning": "Buddhist Nun"
          }
        ]
      },
      {
        "id": "tr-02",
        "monument_id": "konark-sun-temple",
        "script_name": "Proto-Odia / Kalinga Script (13th Century CE)",
        "original_sample": "𑀲𑀽𑀭𑁆𑀬 𑀲𑀳𑀲𑁆𑀭 𑀲𑁆𑀭𑀱𑁆𑀝𑀸 𑀦𑀭𑀲𑀺𑀁𑀳",
        "latin_transliteration": "Surya Sahasra Srashta Narasimha",
        "target_languages": {
          "English": "King Narasimhadeva dedicates the 1,000-ray solar temple to Surya, commander of light and health.",
          "Hindi": "राजा नरसिंहदेव ने प्रकाश और आरोग्य के देव सूर्य को १००० किरणों वाला मंदिर समर्पित किया।",
          "Tamil": "அரசர் நரசிம்மதேவர் 1,000 கதிர்களை உடைய சூரிய தேவனுக்கு இக்கோயிலை அர்ப்பணித்தார்.",
          "Telugu": "రాజా నరసింహదేవ వెలుగు మరియు ఆరోగ్య అధిపతి సూర్యునికి ఈ ఆలయాన్ని అంకితం చేశారు."
        },
        "historical_context": "Engraved near the base of the southern solar wheel. Commemorates solar devotion and Kalinga architectural mastery.",
        "glyphs": [
          {
            "symbol": "𑀲𑀽𑀭𑁆𑀬",
            "read": "Surya",
            "meaning": "Sun God"
          },
          {
            "symbol": "𑀲𑀳𑀲𑁆𑀭",
            "read": "Sahasra",
            "meaning": "Thousand Rays"
          },
          {
            "symbol": "𑀲𑁆𑀭𑀱𑁆𑀝𑀸",
            "read": "Srashta",
            "meaning": "Creator / Builder"
          },
          {
            "symbol": "𑀦𑀭𑀲𑀺𑀁𑀳",
            "read": "Narasimha",
            "meaning": "King Narasimhadeva I"
          }
        ]
      },
      {
        "id": "tr-03",
        "monument_id": "hampi-stone-chariot",
        "script_name": "Medieval Kannada-Grantha (16th Century CE)",
        "original_sample": "శ్రీ కృష్ణదేవరాయ మహారాయర ధర్మసదన",
        "latin_transliteration": "Sri Krishnadevaraya Maharayara Dharmasadana",
        "target_languages": {
          "English": "The abode of righteousness established under Emperor Krishnadevaraya of Vijayanagara.",
          "Hindi": "विजयनगर के सम्राट कृष्णदेवराय द्वारा स्थापित धर्म और कला का पावन धाम।",
          "Tamil": "விஜயநகர பேரரசர் கிருஷ்ணதேவராயரால் நிறுவப்பட்ட அறத்தின் உறைவிடம்.",
          "Telugu": "విజయనగర సామ్రాట్ కృష్ణదేవరాయల పాలనలో నిర్మితమైన ధర్మ నిలయం."
        },
        "historical_context": "Found on the granite plinth of Vittala Temple hall. Highlights imperial patronage of music and architecture.",
        "glyphs": [
          {
            "symbol": "శ్రీ",
            "read": "Sri",
            "meaning": "Auspicious / Glorious"
          },
          {
            "symbol": "కృష్ణదేవ",
            "read": "Krishnadeva",
            "meaning": "Emperor Name"
          },
          {
            "symbol": "మహారాయర",
            "read": "Maharayara",
            "meaning": "Great Sovereign"
          },
          {
            "symbol": "ధర్మసదన",
            "read": "Dharmasadana",
            "meaning": "Hall of Cosmic Order"
          }
        ]
      },
      {
        "id": "tr-04",
        "monument_id": "ajanta-cave-1",
        "script_name": "Vakataka Box-Headed Brahmi (5th Century CE)",
        "original_sample": "𑀩𑀼𑀤𑁆𑀥𑀲𑁆𑀬 𑀓𑀭𑀼𑀡𑀸 𑀯𑀺𑀳𑀸𑀭 𑀤𑀸𑀦𑀁",
        "latin_transliteration": "Buddhassya Karuna Vihara Danam",
        "target_languages": {
          "English": "Donation of this monastic vihara dedicated to the infinite compassion of the Buddha.",
          "Hindi": "बुद्ध की अनंत करुणा को समर्पित इस मठ विहार का पावन दान।",
          "Tamil": "புத்தரின் எல்லையற்ற கருணைக்கு அர்ப்பணிக்கப்பட்ட இந்த விகாரத்தின் கொடை.",
          "Telugu": "బుద్ధుని అనంత కరుణకు అంకితం చేయబడిన ఈ విహార దానం."
        },
        "historical_context": "Inscribed in Box-Headed Gupta/Vakataka script near the Cave 1 portico under the reign of Emperor Harisena.",
        "glyphs": [
          {
            "symbol": "𑀩𑀼𑀤𑁆𑀥𑀲𑁆𑀬",
            "read": "Buddhassya",
            "meaning": "Of the Enlightened One"
          },
          {
            "symbol": "𑀓𑀭𑀼𑀡𑀸",
            "read": "Karuna",
            "meaning": "Compassion"
          },
          {
            "symbol": "𑀯𑀺𑀳𑀸𑀭",
            "read": "Vihara",
            "meaning": "Monastic Hall"
          },
          {
            "symbol": "𑀤𑀸𑀦𑀁",
            "read": "Danam",
            "meaning": "Sacred Offering"
          }
        ]
      },
      {
        "id": "tr-05",
        "monument_id": "taj-mahal",
        "script_name": "Persian Nastaliq (17th Century CE)",
        "original_sample": "باغ فردوس بر روے زمین است",
        "latin_transliteration": "Bagh-e firdaus bar ru-ye zamin ast",
        "target_languages": {
          "English": "A garden of paradise lies upon this earth.",
          "Hindi": "धरती पर स्वर्ग का एक बाग़ यहीं स्थित है।",
          "Tamil": "இந்த பூமியில் சொர்க்கத்தின் தோட்டம் உள்ளது.",
          "Telugu": "ఈ భూమిపై స్వర్గపు ఉద్యానవనం ఉంది."
        },
        "historical_context": "A poetic Persian inscription tradition associated with Mughal garden-tomb symbolism, reflecting the Taj Mahal's charbagh paradise design.",
        "glyphs": [
          {
            "symbol": "باغ",
            "read": "Bagh",
            "meaning": "Garden"
          },
          {
            "symbol": "فردوس",
            "read": "Firdaus",
            "meaning": "Paradise"
          },
          {
            "symbol": "روے",
            "read": "Ru-ye",
            "meaning": "Upon / Face of"
          },
          {
            "symbol": "زمین",
            "read": "Zamin",
            "meaning": "Earth"
          }
        ]
      },
      {
        "id": "tr-06",
        "monument_id": "qutub-minar",
        "script_name": "Kufic / Early Arabic Calligraphy (13th Century CE)",
        "original_sample": "لا إله إلا الله محمد رسول الله",
        "latin_transliteration": "La ilaha illallah Muhammadur Rasulullah",
        "target_languages": {
          "English": "There is no god but Allah, and Muhammad is the messenger of Allah.",
          "Hindi": "अल्लाह के सिवा कोई इबादत के योग्य नहीं, और मुहम्मद उसके रसूल हैं।",
          "Tamil": "அல்லாஹ்வைத் தவிர வணக்கத்திற்குரியவர் இல்லை, முஹம்மது அல்லாஹ்வின் தூதர்.",
          "Telugu": "అల్లాహ్ తప్ప మరొక ఆరాధ్యుడు లేడు, ముహమ్మద్ అల్లాహ్ ప్రవక్త."
        },
        "historical_context": "Quranic calligraphic bands on the Qutub Minar proclaim faith and authority, integrating sacred text into Indo-Islamic architectural ornament.",
        "glyphs": [
          {
            "symbol": "لا",
            "read": "La",
            "meaning": "No / Negation"
          },
          {
            "symbol": "إله",
            "read": "Ilaha",
            "meaning": "Deity"
          },
          {
            "symbol": "الله",
            "read": "Allah",
            "meaning": "God"
          },
          {
            "symbol": "رسول",
            "read": "Rasul",
            "meaning": "Messenger"
          }
        ]
      }
    ],
    "souvenirs": [
      {
        "id": "sov-01",
        "monument_id": "konark-sun-temple",
        "name": "Hand-Carved Stone Konark Wheel Replica (8 inch)",
        "category": "Stone Sculpture",
        "typical_fair_min": 450,
        "typical_fair_max": 850,
        "tourist_trap_price": 2800,
        "material_variants": {
          "Genuine Soapstone / Khondalite Hand-carved": {
            "min": 650,
            "max": 1100
          },
          "Resin Mold / Machine Cast Plastic": {
            "min": 250,
            "max": 450
          }
        },
        "bargain_phrases": [
          {
            "language": "Odia",
            "native": "ଭାଇ, ସଠିକ୍ ଦାମ୍ କୁହନ୍ତୁ (Bhai, sathika dama kuhantu)",
            "translation": "Brother, tell me the fair price!"
          },
          {
            "language": "Hindi",
            "native": "भैया, सही दाम लगाओ, ₹600 दूंगा।",
            "translation": "Brother, fix a reasonable price, I'll pay ₹600."
          },
          {
            "language": "English",
            "native": "Local baseline shows fair value is around ₹650. Let's settle at ₹700.",
            "translation": "Direct polite negotiation."
          }
        ]
      },
      {
        "id": "sov-02",
        "monument_id": "hampi-stone-chariot",
        "name": "Bronze Vittala Musical Chariot Miniature",
        "category": "Metal Handicraft",
        "typical_fair_min": 600,
        "typical_fair_max": 1200,
        "tourist_trap_price": 3500,
        "material_variants": {
          "Lost-Wax Solid Brass / Bronze": {
            "min": 850,
            "max": 1500
          },
          "Hollow Aluminum Alloy Paint": {
            "min": 300,
            "max": 500
          }
        },
        "bargain_phrases": [
          {
            "language": "Kannada",
            "native": "ಅಣ್ಣಾ, ಇದು ತುಂಬಾ ಜಾಸ್ತಿ ಆಯ್ತು, ನ್ಯಾಯವಾದ ಬೆಲೆ ಹೇಳಿ (Anna, idu tumba jaasthi aithu)",
            "translation": "Brother, this is too high, give me a just price."
          },
          {
            "language": "Hindi",
            "native": "लोकल रेट ₹800 है, आप ₹3000 क्यों मांग रहे हैं?",
            "translation": "Local rate is ₹800, why ₹3000?"
          },
          {
            "language": "English",
            "native": "Is this solid bronze or hollow metal alloy? ₹900 maximum.",
            "translation": "Quality check negotiation."
          }
        ]
      },
      {
        "id": "sov-03",
        "monument_id": "sanchi-stupa",
        "name": "Teak Wood Carved Torana Gateway Arch",
        "category": "Woodcraft",
        "typical_fair_min": 350,
        "typical_fair_max": 750,
        "tourist_trap_price": 2200,
        "material_variants": {
          "Pure Sheesham / Teak Wood": {
            "min": 500,
            "max": 900
          },
          "MDF Pressed Plywood": {
            "min": 200,
            "max": 350
          }
        },
        "bargain_phrases": [
          {
            "language": "Hindi",
            "native": "भाई साहब, सांची मार्केट में इसका सही रेट ₹500 है।",
            "translation": "Brother, in Sanchi market fair price is ₹500."
          },
          {
            "language": "English",
            "native": "I am looking for genuine handcraft. ₹550 is fair for both of us.",
            "translation": "Mutual fair offer."
          }
        ]
      },
      {
        "id": "sov-04",
        "monument_id": "ajanta-cave-1",
        "name": "Padmapani Fresco Canvas Painting (Hand Pigment)",
        "category": "Traditional Art",
        "typical_fair_min": 500,
        "typical_fair_max": 1400,
        "tourist_trap_price": 4500,
        "material_variants": {
          "Hand-painted Mineral Pigment on Cloth": {
            "min": 900,
            "max": 1800
          },
          "Digital Poster Print on Synthetic Canvas": {
            "min": 250,
            "max": 450
          }
        },
        "bargain_phrases": [
          {
            "language": "Marathi",
            "native": "भाऊ, योग्य किंमत सांगा, ₹800 मध्ये द्या (Bhau, yogya kimat sanga)",
            "translation": "Brother, tell proper price, give for ₹800."
          },
          {
            "language": "Hindi",
            "native": "असली मिनरल पेंटिंग का ₹1000 सही है।",
            "translation": "For genuine mineral painting ₹1000 is fair."
          }
        ]
      },
      {
        "id": "sov-05",
        "monument_id": "taj-mahal",
        "name": "Marble Pietra Dura Inlay Coaster (4 inch)",
        "category": "Stone Inlay Craft",
        "typical_fair_min": 350,
        "typical_fair_max": 900,
        "tourist_trap_price": 3000,
        "material_variants": {
          "Real Marble with Semi-precious Inlay": {
            "min": 700,
            "max": 1400
          },
          "Soapstone / Resin Printed Imitation": {
            "min": 150,
            "max": 350
          }
        },
        "bargain_phrases": [
          {
            "language": "Hindi",
            "native": "भैया, ये असली पत्थर की जड़ाई है या प्रिंट? सही दाम लगाओ।",
            "translation": "Brother, is this real stone inlay or print? Give a fair price."
          },
          {
            "language": "English",
            "native": "For genuine marble inlay, ₹800 is fair. I can pay that now.",
            "translation": "Direct fair offer."
          }
        ]
      },
      {
        "id": "sov-06",
        "monument_id": "qutub-minar",
        "name": "Qutub Minar Sandstone Miniature Model",
        "category": "Stone Souvenir",
        "typical_fair_min": 300,
        "typical_fair_max": 800,
        "tourist_trap_price": 2500,
        "material_variants": {
          "Hand-carved Sandstone": {
            "min": 500,
            "max": 1000
          },
          "Molded Plaster / Resin": {
            "min": 150,
            "max": 350
          }
        },
        "bargain_phrases": [
          {
            "language": "Hindi",
            "native": "दिल्ली हाट में इसका दाम कम है, ₹600 ठीक है।",
            "translation": "In Dilli Haat this is cheaper, ₹600 is fair."
          },
          {
            "language": "English",
            "native": "This looks machine-molded. I can offer ₹500.",
            "translation": "Quality-based negotiation."
          }
        ]
      }
    ],
    "audio_layers": [
      {
        "monument_id": "sanchi-stupa",
        "environment_name": "Monastery Courtyard Wind & Singing Bowls",
        "base_freq": 432,
        "reverb_decay": 2.8,
        "echo_delay": 0.35,
        "layers": [
          "Tibetan Singing Bowl 432Hz Drone",
          "Monk Om Chanting (Bhoopali Raga)",
          "Hilltop Breeze & Monastery Bell"
        ],
        "acoustic_secret": "The hemispherical dome reflects sound waves into the center Harmika apex, creating a natural standing wave of 432Hz."
      },
      {
        "monument_id": "konark-sun-temple",
        "environment_name": "Oceanic Solar Chariot & Dawn Conches",
        "base_freq": 528,
        "reverb_decay": 4.2,
        "echo_delay": 0.45,
        "layers": [
          "Bay of Bengal Sea Waves",
          "Morning Solar Shankh (Conch Shell)",
          "Bronze Bell Chime 528Hz Solfeggio"
        ],
        "acoustic_secret": "The lost Jagamohana hall used iron beams aligned with magnetic solar azimuth to produce resonant acoustic hums."
      },
      {
        "monument_id": "hampi-stone-chariot",
        "environment_name": "Saptaswara 7-Note Musical Granite Pillars",
        "base_freq": 440,
        "reverb_decay": 3.5,
        "echo_delay": 0.25,
        "layers": [
          "Granite Tapping Harmonics (Sa Re Ga Ma Pa Dha Ni)",
          "Tungabhadra River Water Flow",
          "Vedic Chanting Resonance"
        ],
        "acoustic_secret": "The 56 pillars in Vittala temple are hollowed granite shafts tuned precisely to Indian classical swaras."
      },
      {
        "monument_id": "ajanta-cave-1",
        "environment_name": "Deep Cave Echo & Monastic Drone",
        "base_freq": 108,
        "reverb_decay": 6.0,
        "echo_delay": 0.6,
        "layers": [
          "Cave Water Droplet Echo",
          "Deep Sub-bass Monk Throat Drone",
          "Ancient Bamboo Flute Melody"
        ],
        "acoustic_secret": "Basalt rock-cut ceiling curves act as parabolic acoustic mirrors focused on the central Buddha shrine."
      },
      {
        "monument_id": "taj-mahal",
        "environment_name": "Yamuna Dawn Garden & Marble Dome Ambience",
        "base_freq": 396,
        "reverb_decay": 3.8,
        "echo_delay": 0.42,
        "layers": [
          "Dawn Birdsong over Charbagh",
          "Soft Yamuna Breeze",
          "Distant Mughal Flute Drone"
        ],
        "acoustic_secret": "The Taj's marble dome creates a long, smooth reverberation tail that softens voices and music into a serene, lingering echo."
      },
      {
        "monument_id": "qutub-minar",
        "environment_name": "Qutb Complex Courtyard Call & Wind",
        "base_freq": 256,
        "reverb_decay": 2.4,
        "echo_delay": 0.28,
        "layers": [
          "Courtyard Wind through Arches",
          "Distant Call Echo",
          "Stone Step Resonance Pulse"
        ],
        "acoustic_secret": "The minaret's tapering cylindrical shaft and surrounding arches produce distinct slap echoes that once carried calls across the complex."
      }
    ]
  };

  async function loadDatabase() {
    if (window.location.protocol === 'file:') {
      return structuredClone(FALLBACK_DATABASE);
    }
    try {
      const response = await fetch('assets/database.json', { cache: 'no-cache' });
      if (!response.ok) {
        throw new Error('HTTP ' + response.status);
      }
      return await response.json();
    } catch (err) {
      console.warn('Using embedded offline fallback database:', err.message);
      return structuredClone(FALLBACK_DATABASE);
    }
  }

  let toastTimer = null;
  function showToast(message, variant) {
    let toast = document.getElementById('heritageToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'heritageToast';
      toast.setAttribute('role', 'status');
      toast.className =
        'fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:max-w-sm z-[100] px-4 py-3 rounded-xl border text-xs font-semibold shadow-2xl transition-all duration-300 pointer-events-none opacity-0 translate-y-2';
      document.body.appendChild(toast);
    }

    const styles = {
      success: 'bg-emerald-950/95 border-emerald-500/50 text-emerald-200',
      warning: 'bg-amber-950/95 border-amber-500/50 text-amber-200',
      error: 'bg-rose-950/95 border-rose-500/50 text-rose-200',
      info: 'bg-slate-900/95 border-indigo-500/50 text-indigo-200'
    };

    toast.className =
      'fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:max-w-sm z-[100] px-4 py-3 rounded-xl border text-xs font-semibold shadow-2xl transition-all duration-300 pointer-events-none ' +
      (styles[variant] || styles.info);
    toast.textContent = message;

    requestAnimationFrame(() => {
      toast.classList.remove('opacity-0', 'translate-y-2');
      toast.classList.add('opacity-100', 'translate-y-0');
    });

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('opacity-100', 'translate-y-0');
      toast.classList.add('opacity-0', 'translate-y-2');
    }, 3400);
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('Service worker registration skipped:', err.message);
      });
    });
  }

  function speakText(text, rate) {
    if (!('speechSynthesis' in window)) {
      showToast('Speech synthesis is unavailable in this browser.', 'warning');
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const cleaned = String(text || '').replace(/\(.*?\)/g, '').trim();
      if (!cleaned) return false;
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.rate = rate || 0.95;
      window.speechSynthesis.speak(utterance);
      return true;
    } catch (err) {
      showToast('Unable to play audio pronunciation.', 'warning');
      return false;
    }
  }

  function stopMediaStream(stream) {
    if (!stream) return;
    try {
      stream.getTracks().forEach((track) => track.stop());
    } catch (err) {
      // Ignore cleanup errors
    }
  }

  global.HeritageApp = {
    loadDatabase,
    showToast,
    registerServiceWorker,
    speakText,
    stopMediaStream
  };
})(window);
