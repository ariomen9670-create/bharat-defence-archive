/**
 * BHARAT DEFENCE ARCHIVE — Centralized Data Layer (v2)
 * ------------------------------------------------------------------
 * Clean, plain-English, publicly documented information from official
 * Indian sources (MoD, PIB, DRDO, HAL, Indian Army, Indian Air Force,
 * Indian Navy). Specifications may vary by variant and configuration.
 *
 * IMPORTANT: GALLERY_ORDER holds the EXACT 10 homepage WebGL motion
 * posters — untouched as requested. All 29 additional platforms use
 * their own distinct real photographs inside assets/images/equipment/.
 */

window.BDA_DATA = (function () {
  /**
   * Verified Official X (Twitter) Handles & Current Chiefs (as of Dec 2026)
   */
  const OFFICIAL_SOCIALS = {
    army: {
      service: 'Indian Army',
      orgName: 'ADG PI — Indian Army',
      handle: '@adgpi',
      url: 'https://x.com/adgpi',
      chiefTitle: 'Chief of the Army Staff',
      chiefName: 'General Dhiraj Seth',
      since: 'Since 30 June 2026',
      desc: 'Official updates, exercises, humanitarian missions, and stories from the Indian Army.'
    },
    airforce: {
      service: 'Indian Air Force',
      orgName: 'Indian Air Force (MCC)',
      handle: '@IAF_MCC',
      url: 'https://x.com/IAF_MCC',
      chiefTitle: 'Chief of the Air Staff',
      chiefName: 'Air Chief Marshal Ashutosh Dixit',
      since: 'Since 31 October 2026',
      desc: 'Official media feed for air operations, rescue airlifts, aircraft trials, and IAF heritage.'
    },
    navy: {
      service: 'Indian Navy',
      orgName: 'Spokesperson Indian Navy',
      handle: '@indiannavy',
      url: 'https://x.com/indiannavy',
      chiefTitle: 'Chief of the Naval Staff',
      chiefName: 'Admiral Krishna Swaminathan',
      since: 'Since 31 May 2026',
      desc: 'Official updates on ship commissioning, maritime security, naval exercises, and rescues.'
    },
    extra: [
      {
        label: 'CDS / HQ IDS',
        handle: '@HQ_IDS_India',
        url: 'https://x.com/HQ_IDS_India',
        note: 'CDS: Gen. N. S. Raja Subramani (since 31 May 2026)'
      },
      {
        label: 'Ministry of Defence',
        handle: '@SpokespersonMoD',
        url: 'https://x.com/SpokespersonMoD',
        note: 'Official MoD Spokesperson'
      },
      {
        label: 'DRDO India',
        handle: '@DRDO_India',
        url: 'https://x.com/DRDO_India',
        note: 'Missile tests, radars & defence R&D'
      },
      {
        label: 'Raksha Mantri Office',
        handle: '@DefenceMinIndia',
        url: 'https://x.com/DefenceMinIndia',
        note: 'Official policy announcements'
      }
    ]
  };

  /**
   * Cleanly grouped categories shown as separate visual sections on each service page.
   */
  const CATEGORY_META = {
    'Tanks': { desc: 'Heavy armoured fighting tanks built for frontline land battles.' },
    'Small Arms & Guns': { desc: 'Verified rifles, carbines, SMGs, pistols, shotguns, machine guns, and sniper / anti-materiel rifles.' },
    'Launchers': { desc: 'Verified shoulder-launched anti-armour systems and under-barrel grenade launchers (separate from guns).' },
    'Armoured Vehicles': { desc: 'Protected troop carriers that move soldiers safely through combat zones.' },
    'Artillery & Rockets': { desc: 'Long-range cannons, self-propelled howitzers, and rocket launchers.' },
    'Missile Systems': { desc: 'Cruise, ballistic, anti-tank, and air-to-air guided missiles.' },
    'Air Defence Systems': { desc: 'Surface-to-air missile shields that protect skies from aircraft and drones.' },
    'Drones & UAVs': { desc: 'Unmanned aircraft used for surveillance, mapping, and border watch.' },
    'Military Transport': { desc: 'Heavy trucks and tactical vehicles used to move troops and supplies.' },
    'Fighter Aircraft': { desc: 'High-speed jets for air defence, interception, and precision strike.' },
    'Transport Aircraft': { desc: 'Cargo planes that fly soldiers, tanks, and rescue teams anywhere in India.' },
    'Helicopters': { desc: 'Attack and heavy-lift helicopters built for high Himalayan mountains.' },
    'Airborne Surveillance & Radar': { desc: 'Flying radar aircraft that spot distant threats early.' },
    'Aircraft Carriers': { desc: 'Floating airbases that launch fighter jets across the ocean.' },
    'Destroyers': { desc: 'Large guided-missile warships defending the naval fleet.' },
    'Frigates & Corvettes': { desc: 'Fast stealth warships for coastal patrol and submarine hunting.' },
    'Submarines': { desc: 'Stealth underwater vessels for patrol and strategic deterrence.' },
    'Naval Aircraft & Helicopters': { desc: 'Maritime patrol planes and anti-submarine helicopters at sea.' }
  };

  const SERVICE_CATEGORIES = {
    army: [
      'Small Arms & Guns',
      'Launchers',
      'Tanks',
      'Armoured Vehicles',
      'Artillery & Rockets',
      'Missile Systems',
      'Air Defence Systems',
      'Drones & UAVs',
      'Military Transport'
    ],
    airforce: [
      'Fighter Aircraft',
      'Transport Aircraft',
      'Helicopters',
      'Airborne Surveillance & Radar',
      'Missile Systems'
    ],
    navy: [
      'Aircraft Carriers',
      'Destroyers',
      'Frigates & Corvettes',
      'Submarines',
      'Naval Aircraft & Helicopters'
    ]
  };

  /**
   * EXACT 10 Homepage WebGL Curved-Gallery Items — DO NOT CHANGE COUNT OR IMAGES
   */
  const GALLERY_ORDER = [
    'tejas',
    'vikrant',
    'arjun',
    'su30mki',
    'akash',
    'arihant',
    'rafale',
    't90',
    'prachand',
    'pinaka'
  ];

  /**
   * Full Equipment Archive (66 platforms: 39 with local real photos + 27 verified Batch 1 Army guns & launchers with SVG placeholders)
   */
  const EQUIPMENT = [
    // ======================== HOMEPAGE 10 HERO CARDS ========================
    {
      id: 'tejas',
      code: 'LCA TEJAS',
      name: 'HAL Tejas (Light Combat Aircraft)',
      service: 'airforce',
      serviceLabel: 'Indian Air Force',
      category: 'Fighter Aircraft',
      origin: 'India',
      manufacturer: 'HAL / ADA',
      yearIntroduced: 2015,
      status: 'In Active Service (Mk1A in production)',
      role: 'Light multirole fighter jet made in India',
      image: 'assets/images/tejas.jpg',
      shortDesc: 'India’s own compact delta-wing fighter jet, built by HAL for fast air defence and precision strikes.',
      capabilities: [
        'Light, fast delta-wing design that turns quickly in air combat',
        'Digital fly-by-wire controls for smooth and safe flying',
        'Modern glass cockpit with helmet-mounted display',
        'Carries Indian Astra missiles and guided bombs'
      ],
      specs: {
        'Crew': '1 pilot (2 in trainer)',
        'Length': '13.2 m (approx.)',
        'Wingspan': '8.2 m (approx.)',
        'Engine': '1 × GE F404-GE-IN20 turbofan',
        'Top Speed': 'Mach 1.6 (approx., public data)',
        'Weapon Mounts': '8 external pylons'
      },
      history: 'Started in the 1980s to replace older MiG-21 jets, the Tejas joined IAF No. 45 Squadron ("Flying Daggers") in 2016.',
      related: ['su30mki', 'rafale', 'astra'],
      sources: ['HAL Official Product Profile', 'Ministry of Defence / PIB India']
    },
    {
      id: 'su30mki',
      code: 'SU-30MKI',
      name: 'Sukhoi Su-30MKI',
      service: 'airforce',
      serviceLabel: 'Indian Air Force',
      category: 'Fighter Aircraft',
      origin: 'Russia / India',
      manufacturer: 'Sukhoi / HAL',
      yearIntroduced: 2002,
      status: 'In Active Service (Core Fleet)',
      role: 'Heavy twin-engine air superiority fighter',
      image: 'assets/images/su30mki.jpg',
      shortDesc: 'Backbone heavy fighter jet of the IAF, built in India under licence by HAL with super-agile engines.',
      capabilities: [
        'Thrust-vectoring engines allow sharp, tight air manoeuvres',
        'Long flying range with mid-air refuelling',
        'Selected jets carry the air-launched BrahMos supersonic missile',
        'Two-seat cockpit splits flying and weapon duties'
      ],
      specs: {
        'Crew': '2 (pilot + weapon officer)',
        'Length': '21.9 m (approx.)',
        'Wingspan': '14.7 m (approx.)',
        'Engines': '2 × AL-31FP turbofans',
        'Top Speed': 'Mach 2.0 (at altitude)',
        'Weapon Mounts': '12 external pylons'
      },
      history: 'Developed in 1996 and licence-built at HAL Nashik, over 220 Su-30MKI fighters form the core of the Air Force.',
      related: ['rafale', 'tejas', 'brahmos'],
      sources: ['Indian Air Force Fleet Overview', 'HAL Nashik Records']
    },
    {
      id: 'rafale',
      code: 'RAFALE',
      name: 'Dassault Rafale',
      service: 'airforce',
      serviceLabel: 'Indian Air Force',
      category: 'Fighter Aircraft',
      origin: 'France',
      manufacturer: 'Dassault Aviation',
      yearIntroduced: 2020,
      status: 'In Active Service (36 IAF jets)',
      role: 'Omnirole twin-engine combat jet',
      image: 'assets/images/rafale.jpg',
      shortDesc: 'Modern French fighter jet customized for Indian conditions with strong radar and electronic warfare gear.',
      capabilities: [
        'RBE2 AESA radar and SPECTRA self-protection suite',
        'Built-in cold-start capability for high mountain airbases',
        'Carries long-range air-to-air and deep-strike missiles',
        'Handles air defence, scouting, and strike in one sortie'
      ],
      specs: {
        'Crew': '1 (EH) / 2 (DH)',
        'Length': '15.27 m (approx.)',
        'Wingspan': '10.90 m (approx.)',
        'Engines': '2 × Safran M88 turbofans',
        'Top Speed': 'Mach 1.8 (at altitude)',
        'Weapon Mounts': '14 external stations'
      },
      history: 'India bought 36 Rafales under a 2016 deal; they serve with No. 17 Squadron (Ambala) and No. 101 Squadron (Hasimara).',
      related: ['su30mki', 'tejas', 'mirage2000'],
      sources: ['PIB India Induction Releases', 'Dassault Aviation']
    },
    {
      id: 'vikrant',
      code: 'INS VIKRANT',
      name: 'INS Vikrant (IAC-1)',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Aircraft Carriers',
      origin: 'India',
      manufacturer: 'Cochin Shipyard Limited',
      yearIntroduced: 2022,
      status: 'In Active Service',
      role: 'First aircraft carrier designed & built in India',
      image: 'assets/images/vikrant.jpg',
      shortDesc: 'India’s pride on the sea — a giant floating airbase built in Kochi to launch fighters and helicopters.',
      capabilities: [
        'Ski-jump flight deck launches fighter jets safely',
        'Designed in India with about 76% Indian-made content (public reports)',
        'Carries ~30 fighter jets and maritime helicopters',
        'Protected by modern naval radars and surface-to-air missiles'
      ],
      specs: {
        'Weight': '~45,000 tonnes (full load)',
        'Length': '262 m (approx.)',
        'Deck Width': '62 m (approx.)',
        'Engines': '4 × LM2500 gas turbines',
        'Top Speed': '28 knots (public data)',
        'Aircraft Capacity': 'Approx. 30 aircraft'
      },
      history: 'Named after India’s famous 1971 war carrier, INS Vikrant was commissioned into the Indian Navy on 2 September 2022 at Kochi.',
      related: ['vikramaditya', 'visakhapatnam', 'arihant'],
      sources: ['Indian Navy Official Commissioning Dossier (2022)', 'PIB India']
    },
    {
      id: 'arihant',
      code: 'INS ARIHANT',
      name: 'INS Arihant (SSBN)',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Submarines',
      origin: 'India',
      manufacturer: 'Ship Building Centre, Visakhapatnam',
      yearIntroduced: 2016,
      status: 'In Active Service',
      role: 'Nuclear-powered ballistic missile submarine',
      image: 'assets/images/arihant.jpg',
      shortDesc: 'India’s first home-built nuclear submarine, able to stay underwater for very long patrols.',
      capabilities: [
        'Nuclear reactor lets it operate submerged far longer than diesel subs',
        'Quiet hull design and Indian sonar suite for stealth',
        'Vertical launch tubes for submarine-launched ballistic missiles',
        'Forms the sea-based leg of India’s minimum deterrence policy'
      ],
      specs: {
        'Weight': '~6,000 tonnes (submerged)',
        'Length': '111 m (approx., public sources)',
        'Power': '83 MW nuclear reactor (publicly cited)',
        'Crew': 'Approx. 95 sailors',
        'Launch Tubes': '4 vertical tubes (public data)'
      },
      history: 'Built under India’s ATV programme, INS Arihant was commissioned in 2016 and finished its first deterrence patrol in November 2018.',
      related: ['scorpene', 'vikrant', 'visakhapatnam'],
      sources: ['PIB India (2018)', 'MoD Annual Reports']
    },
    {
      id: 'arjun',
      code: 'ARJUN MBT',
      name: 'Arjun Main Battle Tank',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Tanks',
      origin: 'India',
      manufacturer: 'DRDO (CVRDE) / AVNL (HVF Avadi)',
      yearIntroduced: 2004,
      status: 'In Active Service (Mk1A ordered)',
      role: 'Heavy Indian-made main battle tank',
      image: 'assets/images/arjun.jpg',
      shortDesc: 'Strong Indian desert tank built with Kanchan composite armour and a stabilized 120 mm main gun.',
      capabilities: [
        'Modular Kanchan composite armour built by DRDO',
        '120 mm rifled gun with day/night thermal sighting',
        'Hydro-pneumatic suspension gives smooth ride on sand dunes',
        'Mk1A upgrade adds 70+ publicly documented improvements'
      ],
      specs: {
        'Crew': '4 soldiers',
        'Weight': '58.5 t (Mk1) / ~68 t (Mk1A)',
        'Main Gun': '120 mm rifled tank gun',
        'Engine': '1,400 hp MTU diesel',
        'Road Speed': '67–70 km/h (Mk1)'
      },
      history: 'Designed by DRDO CVRDE and built at HVF Avadi, Arjun Mk1 joined the Army in 2004; 118 upgraded Mk1A tanks were ordered in 2021.',
      related: ['t90', 'bmp2', 'kestrel'],
      sources: ['DRDO CVRDE Fact Sheet', 'MoD Press Release (2021)']
    },
    {
      id: 't90',
      code: 'T-90 BHISHMA',
      name: 'T-90S Bhishma',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Tanks',
      origin: 'Russia / India',
      manufacturer: 'Uralvagonzavod / HVF Avadi (AVNL)',
      yearIntroduced: 2001,
      status: 'In Active Service (Primary MBT)',
      role: 'Main battle tank of frontline regiments',
      image: 'assets/images/t90.jpg',
      shortDesc: 'Fast, low-profile main battle tank with reactive armour, widely manufactured in India as Bhishma.',
      capabilities: [
        'Low silhouette makes it harder to spot and hit',
        'Kontakt-5 explosive reactive armour protects the turret and hull',
        '125 mm smoothbore gun with automatic shell loader',
        'Night-vision thermal sights suited for desert heat'
      ],
      specs: {
        'Crew': '3 (autoloader)',
        'Weight': '~46.5 tonnes',
        'Main Gun': '125 mm smoothbore gun',
        'Engine': '1,000 hp V-92S2 diesel',
        'Road Speed': '60 km/h (approx.)'
      },
      history: 'First inducted in 2001 and built under licence at HVF Avadi, the T-90S Bhishma is the backbone of India’s armoured corps.',
      related: ['arjun', 'bmp2', 'pinaka'],
      sources: ['MoD Annual Reports', 'AVNL Public Catalogue']
    },
    {
      id: 'prachand',
      code: 'PRACHAND LCH',
      name: 'HAL Prachand (Light Combat Helicopter)',
      service: 'airforce',
      serviceLabel: 'IAF / Indian Army',
      category: 'Helicopters',
      origin: 'India',
      manufacturer: 'Hindustan Aeronautics Limited (HAL)',
      yearIntroduced: 2022,
      status: 'In Active Service',
      role: 'High-altitude mountain attack helicopter',
      image: 'assets/images/prachand.jpg',
      shortDesc: 'World-class Indian attack helicopter specially built to fly and fight on freezing Himalayan peaks.',
      capabilities: [
        'Capable of landing and taking off at very high altitudes like Siachen',
        'Slim two-seat body with low radar and heat visibility',
        'Armoured cabin and crash-resistant landing gear',
        'Armed with a 20 mm cannon, rockets, and guided missiles'
      ],
      specs: {
        'Crew': '2 (tandem seats)',
        'Max Weight': '5.8 tonnes (approx.)',
        'Engines': '2 × HAL/Safran Shakti turboshafts',
        'Max Altitude': '6,500 m / ~21,300 ft',
        'Top Speed': '268 km/h (approx.)'
      },
      history: 'Planned after the 1999 Kargil War showed the need for a mountain attack chopper, LCH Prachand joined the IAF in October 2022.',
      related: ['apache', 'chinook', 'tejas'],
      sources: ['HAL LCH Specifications', 'PIB India (2022)']
    },
    {
      id: 'akash',
      code: 'AKASH SAM',
      name: 'Akash Air Defence System',
      service: 'army',
      serviceLabel: 'Indian Army / IAF',
      category: 'Air Defence Systems',
      origin: 'India',
      manufacturer: 'DRDO / BDL / BEL',
      yearIntroduced: 2009,
      status: 'In Active Service (Also Exported)',
      role: 'Mobile medium-range air defence missile shield',
      image: 'assets/images/akash.jpg',
      shortDesc: 'Indigenous mobile missile launcher that tracks and shoots down enemy jets, drones, and missiles.',
      capabilities: [
        'Uses Rajendra 3D radar to track multiple targets at once',
        'Fast ramjet-powered missile intercepts agile aircraft',
        'Mounted on tracked vehicles (Army) and wheeled trucks (IAF)',
        'Connected cleanly into India’s national air defence grid'
      ],
      specs: {
        'Range': '~25–30 km (Mk1 / Prime)',
        'Speed': 'Mach 2.5 (approx.)',
        'Propulsion': 'Solid integral ramjet motor',
        'Radar': 'Rajendra 3D Phased Array'
      },
      history: 'Built under Dr. APJ Abdul Kalam’s IGMDP missile programme, Akash protects Indian skies and is also exported to friendly nations.',
      related: ['s400', 'brahmos', 'pinaka'],
      sources: ['DRDO Fact Sheet', 'BEL / BDL Public Sheets']
    },
    {
      id: 'pinaka',
      code: 'PINAKA MBRL',
      name: 'Pinaka Multi-Barrel Rocket System',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Artillery & Rockets',
      origin: 'India',
      manufacturer: 'DRDO (ARDE) / Indian Industry',
      yearIntroduced: 1998,
      status: 'In Active Service (Guided variants added)',
      role: 'Rapid-fire 214 mm rocket artillery launcher',
      image: 'assets/images/pinaka.jpg',
      shortDesc: 'Truck-mounted rocket launcher that fires 12 heavy rockets in 44 seconds and moves fast before reply.',
      capabilities: [
        'Fires a full salvo of 12 rockets in ~44 seconds',
        'Shoot-and-scoot truck chassis for quick relocation',
        'Newer Guided Pinaka rockets hit targets much further with high accuracy',
        'Built jointly by Indian public and private defence companies'
      ],
      specs: {
        'Calibre': '214 mm',
        'Launch Tubes': '12 (two 6-rocket pods)',
        'Salvo Time': '~44 seconds',
        'Range': '~38–40 km (Mk1); extended in ER/Guided'
      },
      history: 'Developed by DRDO ARDE Pune, Pinaka served during the 1999 Kargil conflict and continues to expand across new regiments.',
      related: ['atags', 'k9vajra', 'm777'],
      sources: ['DRDO ARDE Overview', 'PIB India Guided Pinaka Releases']
    },

    // ======================== INDIAN ARMY: SMALL ARMS & GUNS (26 VERIFIED ITEMS) ========================
    {
      id: 'insas',
      code: 'INSAS 5.56',
      name: 'INSAS 5.56 mm Assault Rifle',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Assault Rifle',
      origin: 'India',
      manufacturer: 'ARDE / AWEIL (Rifle Factory Ishapore)',
      yearIntroduced: 1998,
      statusTag: 'In service',
      status: 'In service (gradually being replaced)',
      role: 'Standard Indian infantry assault rifle',
      image: 'assets/images/equipment/insas.jpg',
      quantityNote: 'Factory output (2012): 1,00,000/yr — total Army inventory public nahi',
      sourceInfo: {
        type: 'Official',
        label: 'PIB',
        year: 2012,
        url: 'https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=84268'
      },
      shortDesc: 'India’s home-developed 5.56 mm rifle that served frontline soldiers from the 1999 Kargil War onward.',
      capabilities: [
        'Fires single shot or 3-round burst for controlled accuracy',
        'Lightweight translucent 20-round magazine lets soldiers check ammo',
        'Includes LMG (light machine gun) version with bipod',
        'Being gradually replaced by 7.62 mm AK-203 and SIG 716i rifles'
      ],
      specs: {
        'Calibre': '5.56×45 mm NATO',
        'Action': 'Gas-operated, rotating bolt',
        'Weight': '~4.15 kg (unloaded)',
        'Magazine': '20 rounds (rifle)'
      },
      history: 'Designed by DRDO ARDE and produced at Indian ordnance factories. A 2012 PIB reply listed average annual factory output at 1,00,000/yr (NOT total Army stock). INSAS 1C was later not inducted after the Army shifted calibre requirements to 7.62×51 mm in 2016.',
      related: ['ak203', 'sig716', 'insas-lmg'],
      sources: [
        { type: 'Official', label: 'PIB — Ordnance Factory Annual Production', year: 2012, url: 'https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=84268' },
        { type: 'Official', label: 'PIB — Lok Sabha Reply (INSAS 1C / Calibre Shift)', year: 2017, url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1499336' },
        { type: 'Media report', label: 'ThePrint — AK-203 Replacing INSAS', year: 2023, url: 'https://theprint.in/defence/india-russia-begin-joint-manufacturing-of-ak-203-rifles-in-up-might-export-them-too/1319147/' }
      ]
    },
    {
      id: 'ak203',
      code: 'AK-203',
      name: 'AK-203 Assault Rifle ("SHER")',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Assault Rifle',
      origin: 'India / Russia',
      manufacturer: 'IRRPL (Amethi, Uttar Pradesh)',
      yearIntroduced: 2023,
      yearLabel: '2023 (SHER trials 2026)',
      statusTag: 'In service',
      status: 'Active production & induction; 100% indigenous "SHER" variant in Army trials (Dec 2026)',
      role: 'Next-generation standard soldier rifle',
      image: 'assets/images/equipment/ak203.jpg',
      quantityNote: '6,01,427 contracted (Dec 2021; PIB 2026: over 6 lakh envisaged — multi-service programme)',
      sourceInfo: {
        type: 'Official',
        label: 'PIB',
        year: 2026,
        url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348740'
      },
      shortDesc: 'Licensed Kalashnikov 7.62×39 mm assault rifle manufactured in India at Korwa (Amethi). The first 100% domestically sourced unit ("SHER") entered Army trials in Dec 2026.',
      capabilities: [
        'Rugged design for harsh weather and sustained combat reliability',
        'Top Picatinny rail allows mounting red-dot and night-vision sights',
        'Adjustable folding stock and ergonomic grip',
        'Russian design manufactured under licence; 100% indigenous-content "SHER" variant undergoing Army user trials before series production'
      ],
      specs: {
        'Calibre': '7.62×39 mm',
        'Action': 'Gas-operated, rotating bolt',
        'Weight': '~3.5 kg (SHER, PIB 2026) / ~3.8 kg (std.)',
        'Magazine': '30 rounds (compatible with AK-47 mags)'
      },
      history: 'Contract for 6,01,427 rifles signed in December 2021 with Indo-Russian Rifles Private Limited (IRRPL). Production started in May 2023. On 12 December 2026, the first 100% locally manufactured unit ("SHER") was handed over and slated for Indian Army user trials.',
      related: ['sig716', 'insas', 'ak47'],
      sources: [
        { type: 'Official', label: 'PIB — First 100% Indigenous AK-203 "SHER"', year: 2026, url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348740' },
        { type: 'Media report', label: 'ThePrint — Joint Production & 6,01,427 Deal', year: 2023, url: 'https://theprint.in/defence/india-russia-begin-joint-manufacturing-of-ak-203-rifles-in-up-might-export-them-too/1319147/' },
        { type: 'Media report', label: 'The Wire — AK-203 SHER Design & Trial Review', year: 2026, url: 'https://m.thewire.in/article/security/indias-new-assault-rifle-sher-in-name-russian-by-design' }
      ]
    },
    {
      id: 'sig716',
      code: 'SIG 716i',
      name: 'SIG Sauer SIG 716i Battle Rifle',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Battle Rifle',
      origin: 'United States',
      manufacturer: 'SIG Sauer',
      yearIntroduced: 2020,
      statusTag: 'In service',
      status: 'In service (additional order + night sights ordered)',
      role: 'Heavy-hitting 7.62 mm frontline battle rifle',
      image: 'assets/images/equipment/sig716.jpg',
      quantityNote: '1,45,400 total (72,400 in 2019 + 73,000 in 2024) — includes other services (2019 batch: 66,400 Army; 2024 split public nahi)',
      sourceInfo: {
        type: 'Manufacturer Official',
        label: 'SIG Sauer',
        year: 2024,
        url: 'https://www.sigsauer.com/blog/indian-army-orders-an-additional-73000-sig716-rifles'
      },
      shortDesc: 'Powerful 7.62×51 mm NATO battle rifle procured under fast-track contracts for longer-range infantry punch.',
      capabilities: [
        'Fires heavier 7.62×51 mm NATO round with stronger reach',
        '16-inch barrel, M-LOK handguard, and 6-position telescoping stock',
        'In Oct 2025, MoD signed a ₹659.47 cr deal for advanced night sights (up to 500 m range)',
        '2019 batch of 72,400 included other services (66,400 Army, 4,000 IAF, 2,000 reported as "Navy Garud" — naming discrepancy in source; Garud is IAF, MARCOS is Navy)'
      ],
      specs: {
        'Calibre': '7.62×51 mm NATO',
        'Barrel Length': '16 inches (SIG Sauer 2024)',
        'Handguard': 'M-LOK rail',
        'Stock': '6-position telescoping'
      },
      history: 'First fast-track contract for 72,400 rifles was awarded in February 2019 (of which 66,400 went to the Army and 6,000 to other services per media reports). A follow-on contract for 73,000 rifles was announced in August 2024, bringing the combined total to 1,45,400 (service-wise breakup of the 2024 batch is not public).',
      related: ['ak203', 'insas', 'ugram'],
      sources: [
        { type: 'Manufacturer Official', label: 'SIG Sauer — Additional 73,000 Rifles Press Release', year: 2024, url: 'https://www.sigsauer.com/blog/indian-army-orders-an-additional-73000-sig716-rifles' },
        { type: 'Media report', label: 'ETGovernment — ₹659.47 cr Night Sight Deal', year: 2025, url: 'https://government.economictimes.indiatimes.com/news/defence/govt-signs-659-47-crore-deal-to-buy-advanced-night-sight-for-indian-armys-assault-rifles/124583525' },
        { type: 'Media report', label: 'The Wire — 2019 Batch Split (66,400 Army)', year: 2026, url: 'https://m.thewire.in/article/security/indias-new-assault-rifle-sher-in-name-russian-by-design' }
      ]
    },
    {
      id: 'ak47',
      code: 'AK-47',
      name: 'AK-47 Assault Rifle',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Assault Rifle',
      origin: 'Soviet Union / Various',
      manufacturer: 'Multiple (Upgraded by SSS Defence / Fab Defense)',
      yearIntroduced: 1995,
      yearLabel: 'In service (upgrade 2021)',
      statusTag: 'In service',
      status: 'In service (select units receiving upgrades)',
      role: 'Proven 7.62×39 mm assault rifle',
      image: '',
      icon: 'gun',
      quantityNote: 'Public data available nahi (2021 report: 24 upgraded in 1 unit; "a few thousand" upgraded over prior decade)',
      sourceInfo: {
        type: 'Official',
        label: 'PIB',
        year: 2021,
        url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1741582'
      },
      shortDesc: 'Widely trusted 7.62×39 mm rifle remaining in Indian Army service alongside newer rifles, compatible with the indigenous 40 mm UBGL.',
      capabilities: [
        'Simple, rugged operating system known for reliability in harsh conditions',
        'Compatible with OFT Trichy 40×46 mm Under Barrel Grenade Launcher (PIB 2021)',
        'Modernised upgrade kits include rails, stocks, and grips'
      ],
      specs: {
        'Calibre': '7.62×39 mm',
        'Category': 'Assault Rifle',
        'Compatibility': '40×46 mm UBGL (OFT Trichy)'
      },
      history: 'Imported and inducted during the 1990s alongside INSAS, AK-47s remain in active use across several units, with upgrade contracts awarded to firms including SSS Defence (Oct 2021).',
      related: ['ak203', 'ubgl-40mm', 'insas'],
      sources: [
        { type: 'Official', label: 'PIB — OFT Trichy UBGL (In-Service AK-47 Reference)', year: 2021, url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1741582' },
        { type: 'Media report', label: 'ThePrint — SSS Defence AK-47 Upgrade Contract', year: 2021, url: 'https://theprint.in/defence/bengalurus-sss-defence-beats-israeli-firm-will-be-first-from-india-to-upgrade-armys-ak-47s/759716/' }
      ]
    },
    {
      id: 'slr-1a1',
      code: '7.62MM SLR',
      name: '7.62 mm SLR (1A1 Self-Loading Rifle)',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Battle Rifle',
      origin: 'India (UK design lineage)',
      manufacturer: 'Rifle Factory Ishapore (Ordnance Factory)',
      yearIntroduced: 1963,
      yearLabel: 'Legacy (PIB 2012)',
      statusTag: 'Legacy',
      status: 'Legacy rifle (replaced as primary infantry rifle by INSAS)',
      role: 'Former standard self-loading rifle',
      image: '',
      icon: 'gun',
      quantityNote: 'Factory output (2012): 6,000/yr — total Army inventory public nahi',
      sourceInfo: {
        type: 'Official',
        label: 'PIB',
        year: 2012,
        url: 'https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=84268'
      },
      shortDesc: 'Indian-built 7.62 mm self-loading battle rifle (FN FAL / L1A1 lineage) that preceded the INSAS rifle.',
      capabilities: [
        'Long-serving 7.62 mm self-loading rifle produced at Rifle Factory Ishapore',
        'Listed in MoD Lok Sabha factory production reply (2012)'
      ],
      specs: {
        'Calibre': '7.62 mm',
        'Type': 'Self-Loading Rifle',
        '2012 Factory Output': '6,000/yr (NOT Army stock)'
      },
      history: 'Produced domestically from the 1960s onward before INSAS entered service in the late 1990s. The 2012 PIB reply lists average annual ordnance factory output, not total active Army holdings.',
      related: ['insas', 'sig716', 'carbine-9mm'],
      sources: [
        { type: 'Official', label: 'PIB — Ordnance Factory Annual Production', year: 2012, url: 'https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=84268' }
      ]
    },
    {
      id: 'tavor-tar21',
      code: 'TAVOR TAR-21',
      name: 'IWI Tavor (TAR-21)',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Assault Rifle',
      origin: 'Israel',
      manufacturer: 'Israel Weapon Industries (IWI) / PLR JV',
      yearIntroduced: 2005,
      yearLabel: 'In service (SF, 2017 ref.)',
      statusTag: 'In service',
      status: 'In service (Army Special Forces)',
      role: 'Compact bullpup assault rifle for Special Forces',
      image: '',
      icon: 'gun',
      quantityNote: 'Public data available nahi',
      sourceInfo: {
        type: 'Media report',
        label: 'Economic Times',
        year: 2017,
        url: 'https://m.economictimes.com/news/defence/india-opens-small-arms-manufacturing-unit-in-mp-in-a-joint-venture-with-israel/articleshow/58516436.cms'
      },
      shortDesc: 'Israeli-origin bullpup assault rifle confirmed in service with Indian Army Special Forces.',
      capabilities: [
        'Compact bullpup layout suited for special operations and tight spaces',
        'Local component/assembly hub established in Madhya Pradesh under Indo-Israeli JV'
      ],
      specs: {
        'Design': 'Bullpup Assault Rifle',
        'Users': 'Army Special Forces (also MARCOS, Garud)',
        'Origin': 'Israel (IWI)'
      },
      history: 'Economic Times (May 2017, updated July 2018) reported at the inauguration of the Malanpur (MP) small-arms JV plant that the Tavor assault rifle is already in service with Indian Army Special Forces.',
      related: ['tavor-x95', 'galil-sniper', 'negev-prahar'],
      sources: [
        { type: 'Media report', label: 'Economic Times — Indo-Israeli Small Arms JV', year: 2017, url: 'https://m.economictimes.com/news/defence/india-opens-small-arms-manufacturing-unit-in-mp-in-a-joint-venture-with-israel/articleshow/58516436.cms' }
      ]
    },
    {
      id: 'tavor-x95',
      code: 'TAVOR X95',
      name: 'IWI Tavor X95',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Assault Rifle / Carbine',
      origin: 'Israel / India',
      manufacturer: 'IWI / Adani–PLR Systems',
      yearIntroduced: 2017,
      yearLabel: 'In service (SF, 2017–21)',
      statusTag: 'In service',
      status: 'In service (Special Forces & central forces)',
      role: 'Compact 5.56 mm bullpup for close-quarter combat',
      image: '',
      icon: 'gun',
      quantityNote: 'Public data available nahi',
      sourceInfo: {
        type: 'Media report',
        label: 'ThePrint',
        year: 2021,
        url: 'https://theprint.in/defence/in-boost-to-atmanirbhar-bharat-security-forces-to-get-india-made-israeli-assault-rifles/604934/'
      },
      shortDesc: 'Shorter, modernised variant of the Tavor family used by Special Forces, with India-made production via Adani–PLR Systems.',
      capabilities: [
        '5.56×45 mm compact bullpup platform for close-quarters missions',
        'Manufactured in India under transfer of technology at Malanpur (MP)'
      ],
      specs: {
        'Calibre': '5.56×45 mm',
        'Design': 'Compact Bullpup',
        'Maker': 'IWI / Adani–PLR Systems'
      },
      history: 'Confirmed in service with Special Forces (ET May 2017). ThePrint (Feb 2021) reported Indian-made X95s from Adani–PLR Systems also being procured by central security forces and state police.',
      related: ['tavor-tar21', 'cqb-jeet', 'asmi'],
      sources: [
        { type: 'Media report', label: 'Economic Times — Indo-Israeli Small Arms JV', year: 2017, url: 'https://m.economictimes.com/news/defence/india-opens-small-arms-manufacturing-unit-in-mp-in-a-joint-venture-with-israel/articleshow/58516436.cms' },
        { type: 'Media report', label: 'ThePrint — India-Made Israeli X95 Rifles', year: 2021, url: 'https://theprint.in/defence/in-boost-to-atmanirbhar-bharat-security-forces-to-get-india-made-israeli-assault-rifles/604934/' }
      ]
    },
    {
      id: 'ugram',
      code: 'UGRAM 7.62',
      name: 'UGRAM 7.62×51 mm Assault Rifle',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Assault Rifle',
      origin: 'India',
      manufacturer: 'DRDO ARDE Pune & Dvipa Defence India',
      yearIntroduced: 2025,
      yearLabel: '2025 (Development)',
      statusTag: 'Development',
      status: 'Development / Prototype (NOT inducted into Indian Army)',
      role: 'Indigenous 7.62×51 mm assault rifle prototype',
      image: '',
      icon: 'gun',
      quantityNote: '5 prototypes developed in 100 days (2025); induction order: Public data available nahi',
      sourceInfo: {
        type: 'Official',
        label: 'PIB / MoST',
        year: 2025,
        url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2122388'
      },
      shortDesc: 'Indigenously designed 7.62×51 mm assault rifle created by DRDO ARDE Pune and private partner Dvipa Defence India — currently at prototype stage.',
      capabilities: [
        '5 prototypes built within 100 days and cleared initial ARDE testing',
        'Supported by Technology Development Board (TDB-DST) for commercialisation',
        'NOT yet inducted into service with the Indian Army'
      ],
      specs: {
        'Calibre': '7.62×51 mm',
        'Stage': 'Prototype / Commercialisation (2025)',
        'Prototypes': '5 units built in 100 days'
      },
      history: 'According to PIB/MoST (17 April 2025), TDB-DST extended financial support to Dvipa Defence India Pvt. Ltd. to commercialise the ARDE-designed UGRAM rifle after initial prototype testing.',
      related: ['sig716', 'ak203', 'jvpc'],
      sources: [
        { type: 'Official', label: 'PIB / MoST (TDB-DST) — UGRAM Assault Rifle', year: 2025, url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2122388' }
      ]
    },
    {
      id: 'cqb-bharatforge',
      code: 'DRDO–KSSL CQB',
      name: 'DRDO–Bharat Forge CQB Carbine',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'CQB Carbine',
      origin: 'India',
      manufacturer: 'DRDO ARDE / Bharat Forge (KSSL)',
      yearIntroduced: 2025,
      yearLabel: '2025 (Ordered)',
      statusTag: 'Ordered',
      status: 'Ordered (contract signed Dec 2025; deliveries pending)',
      role: 'Close-quarter battle 5.56 mm carbine',
      image: '',
      icon: 'gun',
      quantityNote: '60% of 4.25 lakh+ combined Army + Navy contract (Dec 2025; Army-only number source mein nahi)',
      sourceInfo: {
        type: 'Media report',
        label: 'TOI',
        year: 2025,
        url: 'https://timesofindia.indiatimes.com/india/india-inks-deals-worth-rs-4666-crore-for-close-quarter-battle-carbines-heavyweight-torpedoes/articleshow/126252557.cms'
      },
      shortDesc: 'Indigenous 5.56×45 mm CQB carbine developed by DRDO ARDE and Bharat Forge to replace vintage 9 mm Sterling-based carbines.',
      capabilities: [
        'Chambered in 5.56×45 mm NATO under "Buy (Indian)" category',
        '60% share of the combined ₹2,770 cr MoD contract for 4.25 lakh+ carbines',
        'Total contract covers BOTH Indian Army and Indian Navy (separate Army-only figure not published)'
      ],
      specs: {
        'Calibre': '5.56×45 mm NATO',
        'Contract Split': '60% of 4.25 lakh+ (Army + Navy combined)',
        'Deal Value': '₹2,770 cr (joint total with PLR Systems)'
      },
      history: 'Contract formally signed on 30 December 2025 (TOI) after DG Infantry briefed on the procurement (BharatShakti, Oct 2025). Deliveries are expected to complete over roughly five years (TOI).',
      related: ['cqb-jeet', 'carbine-9mm', 'asmi'],
      sources: [
        { type: 'Media report', label: 'Times of India — ₹2,770 cr CQB Carbine Deal', year: 2025, url: 'https://timesofindia.indiatimes.com/india/india-inks-deals-worth-rs-4666-crore-for-close-quarter-battle-carbines-heavyweight-torpedoes/articleshow/126252557.cms' },
        { type: 'Media report', label: 'BharatShakti — DG Infantry CQB Briefing', year: 2025, url: 'https://bharatshakti.in/army-to-modernise-infantry-with-rs-2770-crore-carbine-deal-lt-gen-ajay-kumar/' }
      ]
    },
    {
      id: 'cqb-jeet',
      code: 'PLR JEET CQB',
      name: 'Adani / PLR "Jeet" CQB Carbine',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'CQB Carbine',
      origin: 'India / Israel',
      manufacturer: 'PLR Systems (Adani–IWI JV)',
      yearIntroduced: 2025,
      yearLabel: '2025 (Ordered)',
      statusTag: 'Ordered',
      status: 'Ordered (contract signed Dec 2025; deliveries pending)',
      role: 'Close-quarter battle 5.56 mm carbine',
      image: '',
      icon: 'gun',
      quantityNote: '40% of 4.25 lakh+ combined Army + Navy contract (Dec 2025; Army-only number source mein nahi)',
      sourceInfo: {
        type: 'Media report',
        label: 'TOI',
        year: 2025,
        url: 'https://timesofindia.indiatimes.com/india/india-inks-deals-worth-rs-4666-crore-for-close-quarter-battle-carbines-heavyweight-torpedoes/articleshow/126252557.cms'
      },
      shortDesc: 'Licensed Indian-built version of the IWI Galil ACE CQB platform ordered as the L2 supplier in the 4.25 lakh+ carbine programme.',
      capabilities: [
        'Based on IWI Galil ACE CQB platform, locally marketed as "Jeet"',
        '40% share of the combined ₹2,770 cr MoD contract',
        'Total contract covers BOTH Indian Army and Indian Navy (separate Army-only figure not published)'
      ],
      specs: {
        'Calibre': '5.56×45 mm NATO',
        'Platform': 'IWI Galil ACE CQB (licence-built)',
        'Contract Split': '40% of 4.25 lakh+ (Army + Navy combined)'
      },
      history: 'Awarded alongside Bharat Forge under the December 2025 MoD CQB carbine contract to ensure rapid dual-source supply and replace legacy 9 mm carbines.',
      related: ['cqb-bharatforge', 'carbine-9mm', 'tavor-x95'],
      sources: [
        { type: 'Media report', label: 'Times of India — ₹2,770 cr CQB Carbine Deal', year: 2025, url: 'https://timesofindia.indiatimes.com/india/india-inks-deals-worth-rs-4666-crore-for-close-quarter-battle-carbines-heavyweight-torpedoes/articleshow/126252557.cms' },
        { type: 'Media report', label: 'BharatShakti — DG Infantry CQB Briefing', year: 2025, url: 'https://bharatshakti.in/army-to-modernise-infantry-with-rs-2770-crore-carbine-deal-lt-gen-ajay-kumar/' }
      ]
    },
    {
      id: 'carbine-9mm',
      code: '9MM CARBINE',
      name: '9 mm Carbine (1A1 / 2A1, Sterling-based)',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Submachine Gun / Carbine',
      origin: 'India (UK design lineage)',
      manufacturer: 'Small Arms Factory Kanpur (Ordnance Factory)',
      yearIntroduced: 1962,
      yearLabel: 'Legacy (PIB 2012)',
      statusTag: 'Legacy',
      status: 'Legacy system (being replaced by 5.56 mm CQB carbines)',
      role: 'Vintage close-range submachine gun',
      image: '',
      icon: 'gun',
      quantityNote: 'Factory output (2012): 5,000/yr — total Army inventory public nahi',
      sourceInfo: {
        type: 'Official',
        label: 'PIB',
        year: 2012,
        url: 'https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=84268'
      },
      shortDesc: 'Indian adaptation of the British Sterling L2A3 9 mm SMG scheduled to be replaced by the new 5.56 mm CQB carbines.',
      capabilities: [
        'Simple blowback 9 mm submachine gun used for decades',
        'Listed in MoD Lok Sabha factory production reply (2012)'
      ],
      specs: {
        'Calibre': '9 mm',
        'Design Lineage': 'British L2A3 Sterling',
        '2012 Factory Output': '5,000/yr (NOT Army stock)'
      },
      history: 'After decades of reliance on Sterling-derived 1A1/2A1 carbines, the 2025 CQB carbine contracts formally paved the way for their replacement. The 2012 PIB figure reflects annual factory output only.',
      related: ['cqb-bharatforge', 'cqb-jeet', 'asmi'],
      sources: [
        { type: 'Official', label: 'PIB — Ordnance Factory Annual Production', year: 2012, url: 'https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=84268' },
        { type: 'Media report', label: 'BharatShakti — Replacing Vintage 1A1/2A1 Carbines', year: 2025, url: 'https://bharatshakti.in/army-to-modernise-infantry-with-rs-2770-crore-carbine-deal-lt-gen-ajay-kumar/' }
      ]
    },
    {
      id: 'jvpc',
      code: 'JVPC 5.56×30',
      name: 'JVPC (Joint Venture Protective Carbine)',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Protective Carbine',
      origin: 'India',
      manufacturer: 'DRDO ARDE / SAF Kanpur',
      yearIntroduced: 2020,
      yearLabel: '2020 (Trials)',
      statusTag: 'Trials',
      status: 'Final user trials cleared (Dec 2020); Army induction quantity not announced',
      role: 'Compact gas-operated protective carbine',
      image: '',
      icon: 'gun',
      quantityNote: 'Public data available nahi (final user trials cleared Dec 2020)',
      sourceInfo: {
        type: 'Official',
        label: 'PIB',
        year: 2020,
        url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1679664'
      },
      shortDesc: 'Indigenous 5.56×30 mm semi-bullpup carbine designed by DRDO ARDE Pune that completed final Indian Army user trials in December 2020.',
      capabilities: [
        'Gas-operated semi-bullpup design with firing rate above 700 rounds/min',
        'Effective range over 100 m; weighs approximately 3.0 kg',
        'Completed final Army user trials on 7 Dec 2020'
      ],
      specs: {
        'Calibre': '5.56×30 mm',
        'Weight': '~3.0 kg (PIB 2020)',
        'Rate of Fire': '>700 rpm',
        'Range': '>100 m'
      },
      history: 'Designed by DRDO ARDE and manufactured at Small Arms Factory Kanpur. Cleared final user trials in December 2020 per MoD/PIB release; no bulk Army induction quantity is published in that release.',
      related: ['asmi', 'cqb-bharatforge', 'ugram'],
      sources: [
        { type: 'Official', label: 'PIB — JVPC Final User Trials Release', year: 2020, url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1679664' }
      ]
    },
    {
      id: 'asmi',
      code: 'ASMI 9MM',
      name: 'ASMI 9 mm Machine Pistol / SMG',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'SMG / Machine Pistol',
      origin: 'India',
      manufacturer: 'DRDO ARDE / Infantry School / Lokesh Machines',
      yearIntroduced: 2024,
      yearLabel: '2024 (Delivered)',
      statusTag: 'In service',
      status: 'In service (first 550 units delivered Oct 2024)',
      role: 'Compact indigenous 9 mm submachine gun',
      image: '',
      icon: 'gun',
      quantityNote: '550 units delivered (Oct 2024; ₹4.60 cr contract, Apr 2024)',
      sourceInfo: {
        type: 'Official',
        label: 'PIB',
        year: 2021,
        url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1688547'
      },
      shortDesc: 'India’s first indigenously developed private-sector-produced SMG, jointly designed by DRDO ARDE and the Infantry School.',
      capabilities: [
        'Aluminium upper receiver and carbon-fibre lower receiver',
        'Lightweight compact design (under 2.4 kg per ET 2024 report)',
        'First order of 550 units delivered on time by Lokesh Machines in Oct 2024'
      ],
      specs: {
        'Calibre': '9×19 mm',
        'Weight': '<2.4 kg (ET 2024)',
        'First Delivery': '550 units (Oct 2024)'
      },
      history: 'Unveiled by MoD/PIB in January 2021 (estimated cost under ₹50,000). A ₹4.60 cr contract for 550 units was signed with Lokesh Machines (Apr 2024) and delivered in full in October 2024.',
      related: ['taurus-t9', 'jvpc', 'cqb-bharatforge'],
      sources: [
        { type: 'Official', label: 'PIB — Indigenous ASMI Machine Pistol', year: 2021, url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1688547' },
        { type: 'Media report', label: 'Economic Times — 550 ASMI Units Delivered', year: 2024, url: 'https://m.economictimes.com/news/defence/lokesh-machines-delivers-first-indigenous-submachine-guns-to-indian-army/articleshow/113839998.cms' },
        { type: 'Media report', label: 'News9live — 550 ASMI Contract (₹4.60 cr)', year: 2024, url: 'https://www.news9live.com/india/indigenisation-of-indian-defence-sector-gets-a-1100-gun-boost-2490323' }
      ]
    },
    {
      id: 'pistol-9mm',
      code: '9MM PISTOL AUTO',
      name: '9 mm Pistol Auto (1A)',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Pistol',
      origin: 'India',
      manufacturer: 'Rifle Factory Ishapore (Ordnance Factory)',
      yearIntroduced: 1981,
      yearLabel: 'Legacy (PIB 2012)',
      statusTag: 'Legacy',
      status: 'Legacy ordnance-built standard sidearm',
      role: 'Standard 9 mm service sidearm',
      image: '',
      icon: 'gun',
      quantityNote: 'Factory output (2012): 12,000/yr — total Army inventory public nahi',
      sourceInfo: {
        type: 'Official',
        label: 'PIB',
        year: 2012,
        url: 'https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=84268'
      },
      shortDesc: 'Indian ordnance-manufactured 9 mm semi-automatic service pistol listed in official Ministry of Defence production figures.',
      capabilities: [
        'Produced domestically at Indian Ordnance Factories',
        'Listed in MoD Lok Sabha factory production reply (2012)'
      ],
      specs: {
        'Calibre': '9 mm',
        'Type': 'Semi-automatic Pistol',
        '2012 Factory Output': '12,000/yr (NOT Army stock)'
      },
      history: 'The 2012 PIB reply cites an average annual production of 12,000 pistols/year at ordnance factories — this is factory output, not total Army inventory.',
      related: ['asmi', 'taurus-t9', 'carbine-9mm'],
      sources: [
        { type: 'Official', label: 'PIB — Ordnance Factory Annual Production', year: 2012, url: 'https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=84268' }
      ]
    },
    {
      id: 'taurus-t9',
      code: 'TAURUS T9',
      name: 'Taurus T9 Machine Pistol',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Machine Pistol',
      origin: 'India / Brazil',
      manufacturer: 'Jindal Defence & Taurus (ToT)',
      yearIntroduced: 2024,
      yearLabel: '2024 (Ordered)',
      statusTag: 'Ordered',
      status: 'Ordered (550-unit contract signed Apr 2024)',
      role: '9×19 mm close-range machine pistol',
      image: '',
      icon: 'gun',
      quantityNote: '550 units contracted (Apr 2024; ₹4.26 cr)',
      sourceInfo: {
        type: 'Media report',
        label: 'News9live',
        year: 2024,
        url: 'https://www.news9live.com/india/indigenisation-of-indian-defence-sector-gets-a-1100-gun-boost-2490323'
      },
      shortDesc: '9×19 mm machine pistol ordered under transfer of technology between Jindal Defence and Brazil’s Taurus Armas.',
      capabilities: [
        'Contracted alongside 550 ASMI units as part of a 1,100-gun procurement push',
        'Built under India–Brazil manufacturing transfer of technology'
      ],
      specs: {
        'Calibre': '9×19 mm',
        'Contract Qty': '550 units (Apr 2024)',
        'Deal Value': '₹4.26 cr'
      },
      history: 'News9live (6 April 2024) reported a ₹4.26 cr Indian Army contract with Jindal Defence (Taurus ToT) for 550 Taurus T9 9×19 mm machine pistols.',
      related: ['asmi', 'pistol-9mm', 'cqb-bharatforge'],
      sources: [
        { type: 'Media report', label: 'News9live — 1,100-Gun Contract Report (ASMI & T9)', year: 2024, url: 'https://www.news9live.com/india/indigenisation-of-indian-defence-sector-gets-a-1100-gun-boost-2490323' }
      ]
    },
    {
      id: 'sss-t12',
      code: 'SSS T-12',
      name: 'SSS Defence T-12 Shotgun',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Shotgun',
      origin: 'India',
      manufacturer: 'SSS Defence (Bengaluru)',
      yearIntroduced: 2026,
      yearLabel: '2026 (Ordered)',
      statusTag: 'Ordered',
      status: 'Ordered (contracts signed; deliveries starting Jul 2026)',
      role: '12-gauge semi-auto counter-drone shotgun',
      image: '',
      icon: 'gun',
      quantityNote: 'Public data available nahi (multiple unit + 2 directorate contracts, 2026)',
      sourceInfo: {
        type: 'Media report',
        label: 'ThePrint',
        year: 2026,
        url: 'https://theprint.in/defence/homegrown-sss-defence-makes-its-debut-in-the-indian-army-its-shotgun-to-tackle-drones/2969646/'
      },
      shortDesc: 'Homegrown 12-gauge semi-automatic shotgun ordered by Indian Army units primarily for counter-drone pellet defence.',
      capabilities: [
        'Gas-operated semi-auto shotgun with 5-round magazine and 20-inch barrel',
        'Weight ~3.8 kg; effective counter-drone pellet range 50–100 m',
        'Multiple contracts signed with Army units and two directorates (Jun 2026)'
      ],
      specs: {
        'Calibre': '12-gauge',
        'Weight': '~3.8 kg',
        'Barrel / Mag': '20-inch barrel · 5 rounds',
        'Effective Range': '50–100 m'
      },
      history: 'ThePrint (25 June 2026) reported SSS Defence’s debut Army contracts for the T-12 shotgun, with initial deliveries slated to begin the following month (July 2026).',
      related: ['cqb-bharatforge', 'ak47'],
      sources: [
        { type: 'Media report', label: 'ThePrint — SSS Defence T-12 Counter-Drone Shotgun', year: 2026, url: 'https://theprint.in/defence/homegrown-sss-defence-makes-its-debut-in-the-indian-army-its-shotgun-to-tackle-drones/2969646/' }
      ]
    },
    {
      id: 'insas-lmg',
      code: 'INSAS LMG',
      name: '5.56 mm INSAS LMG',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Light Machine Gun',
      origin: 'India',
      manufacturer: 'Ordnance Factory Board / AWEIL',
      yearIntroduced: 1998,
      statusTag: 'In service',
      status: 'In service (being replaced by Negev NG7 / Prahar)',
      role: 'Squad-level 5.56 mm light machine gun',
      image: '',
      icon: 'gun',
      quantityNote: 'Factory output (2012): 6,000/yr — total Army inventory public nahi',
      sourceInfo: {
        type: 'Official',
        label: 'PIB',
        year: 2018,
        url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1548369'
      },
      shortDesc: 'Light machine gun variant of the INSAS family providing automatic squad fire; slated for replacement by the 7.62 mm Negev NG7 / Prahar.',
      capabilities: [
        'Heavier barrel and bipod for sustained automatic fire',
        'Showcased by the Indian Army at Parakram Parv (PIB Sep 2018)'
      ],
      specs: {
        'Calibre': '5.56×45 mm NATO',
        'Role': 'Squad Automatic Weapon',
        '2012 Factory Output': '6,000/yr (NOT Army stock)'
      },
      history: 'Inducted alongside the INSAS rifle in the late 1990s. The 2012 PIB reply lists ordnance factory annual output (6,000/yr), NOT total Army holdings. Gradually being replaced by the 7.62×51 mm IWI Negev NG7 / Prahar.',
      related: ['insas', 'negev-prahar', 'mmg-762'],
      sources: [
        { type: 'Official', label: 'PIB Hyderabad — Parakram Parv Display', year: 2018, url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1548369' },
        { type: 'Official', label: 'PIB — Ordnance Factory Annual Production', year: 2012, url: 'https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=84268' }
      ]
    },
    {
      id: 'negev-prahar',
      code: 'NEGEV NG7 / PRAHAR',
      name: 'IWI Negev NG7 / "Prahar" LMG',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Light Machine Gun',
      origin: 'Israel / India',
      manufacturer: 'IWI / Adani–PLR Systems (Gwalior)',
      yearIntroduced: 2020,
      yearLabel: '2020 (Prahar 2026)',
      statusTag: 'In service',
      status: 'In service (2020 imports) + licensed Indian "Prahar" deliveries started Mar 2026',
      role: 'Standard next-gen 7.62×51 mm light machine gun',
      image: '',
      icon: 'gun',
      quantityNote: '2020 import: 16,479 ordered (IWI cites 16,000 delivered) · Indian "Prahar": 2,000 delivered Mar 2026 out of ~40,000–41,000 order',
      sourceInfo: {
        type: 'Manufacturer Official',
        label: 'IWI',
        year: 2026,
        url: 'https://iwi.net/first-batch-of-lmgs-delivered/'
      },
      shortDesc: 'Single platform card: "Prahar" is the licensed Indian-manufactured variant of IWI’s 7.62×51 mm Negev NG7 light machine gun, replacing INSAS LMGs.',
      capabilities: [
        'Same gun platform: Israeli-made Negev NG7 (2020) and Indian-built "Prahar" (2026)',
        '7.62×51 mm calibre with up to 1,000 m effective range and ~7.6–8 kg weight',
        'Localisation note: IWI CEO stated ~50% domestic content (target 100%); TOI/ET reported >90% sourced domestically'
      ],
      specs: {
        'Calibre': '7.62×51 mm NATO',
        'Barrel / Range': '508 mm barrel · ~1,000 m effective range',
        'Weight': '7.6 kg (NG7) / ~8 kg (Prahar, TOI)',
        'Status': 'Merged single card (Negev NG7 = Prahar)'
      },
      history: 'India first ordered 16,479 Negev LMGs from Israel in 2020 (ET Jun 2025; IWI cites 16,000 delivered). Under a subsequent domestic licence-production contract through Adani–PLR Systems (Gwalior), the first batch of 2,000 Indian-built "Prahar" LMGs was delivered on 28 March 2026 — part of a ~40,000 (TOI) to ~41,000 (IWI/BusinessLine) total order.',
      related: ['insas-lmg', 'mmg-762', 'tavor-x95'],
      sources: [
        { type: 'Manufacturer Official', label: 'IWI — Prahar Is Licensed Negev NG7 (2,000 Delivered)', year: 2026, url: 'https://iwi.net/first-batch-of-lmgs-delivered/' },
        { type: 'Media report', label: 'Times of India — First 2,000 Prahar LMGs (~40,000 Order)', year: 2026, url: 'https://timesofindia.indiatimes.com/india/big-boost-for-army-adani-defence-delivers-first-batch-of-2000-prahar-light-machine-guns/articleshow/129869104.cms' },
        { type: 'Media report', label: 'Economic Times — 2020 Order for 16,479 Negev LMGs', year: 2025, url: 'https://m.economictimes.com/news/defence/indian-army-is-testing-an-ai-machine-gun-that-can-detect-decide-and-destroy-enemy-on-its-own-watch-live-demo/articleshow/122045586.cms' }
      ]
    },
    {
      id: 'mmg-762',
      code: '7.62MM MMG',
      name: '7.62 mm MMG (Medium Machine Gun)',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Medium Machine Gun',
      origin: 'India',
      manufacturer: 'Ordnance Factory (OFB / AWEIL)',
      yearIntroduced: 1970,
      yearLabel: 'Legacy (PIB 2012)',
      statusTag: 'Legacy',
      status: 'Ordnance-produced medium machine gun (2012 PIB ref.)',
      role: 'Sustained-fire tripod/vehicle machine gun',
      image: '',
      icon: 'gun',
      quantityNote: 'Factory output (2012): 300/yr — total Army inventory public nahi',
      sourceInfo: {
        type: 'Official',
        label: 'PIB',
        year: 2012,
        url: 'https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=84268'
      },
      shortDesc: 'Sustained-fire 7.62 mm medium machine gun built domestically at Indian ordnance factories.',
      capabilities: [
        'Listed in MoD Lok Sabha factory production reply (2012)',
        'Supports infantry defensive fire positions'
      ],
      specs: {
        'Calibre': '7.62 mm',
        'Type': 'Medium Machine Gun',
        '2012 Factory Output': '300/yr (NOT Army stock)'
      },
      history: 'The 2012 PIB Lok Sabha reply documents average annual ordnance factory output of 300 MMGs/year — this figure is NOT total active Army inventory.',
      related: ['negev-prahar', 'insas-lmg', 'nsv-127'],
      sources: [
        { type: 'Official', label: 'PIB — Ordnance Factory Annual Production', year: 2012, url: 'https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=84268' }
      ]
    },
    {
      id: 'nsv-127',
      code: 'NSV 12.7MM',
      name: 'NSV 12.7 mm Heavy Machine Gun',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Heavy Machine Gun',
      origin: 'Soviet Union / India',
      manufacturer: 'Licence-built in India',
      yearIntroduced: 1990,
      yearLabel: 'In service (2022 ref.)',
      statusTag: 'In service',
      status: 'In service (Indian defence forces)',
      role: 'Heavy 12.7 mm machine gun',
      image: '',
      icon: 'gun',
      quantityNote: 'Public data available nahi (source says "Indian defence forces", not Army-only)',
      sourceInfo: {
        type: 'Media report',
        label: 'India Today',
        year: 2022,
        url: 'https://www.indiatoday.in/india/story/here-a-look-at-what-russian-military-equipment-indian-defence-uses-1922205-2022-03-08'
      },
      shortDesc: 'Russian-origin 12.7 mm heavy machine gun licence-manufactured in India for Indian defence forces.',
      capabilities: [
        'Heavy 12.7 mm anti-material / air-defence / vehicle-mounted role',
        'Licence-built domestically in India (India Today 2022)'
      ],
      specs: {
        'Calibre': '12.7 mm',
        'Origin': 'Russia / Soviet Union (licence-built in India)'
      },
      history: 'Reported by India Today (March 2022) among Russian-origin systems licence-built and operated by Indian defence forces (article does not break out Army-only totals).',
      related: ['mmg-762', 'osv-96'],
      sources: [
        { type: 'Media report', label: 'India Today — Russian Equipment in Indian Defence', year: 2022, url: 'https://www.indiatoday.in/india/story/here-a-look-at-what-russian-military-equipment-indian-defence-uses-1922205-2022-03-08' }
      ]
    },
    {
      id: 'dragunov-svd',
      code: 'DRAGUNOV SVD',
      name: 'Dragunov SVD Sniper Rifle',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Sniper Rifle',
      origin: 'Soviet Union / Russia',
      manufacturer: 'Kalashnikov Concern / Izhmash',
      yearIntroduced: 1990,
      yearLabel: 'In service (2021 est.)',
      statusTag: 'In service',
      status: 'In service (mainstay DMR / sniper rifle)',
      role: 'Semi-automatic designated marksman / sniper rifle',
      image: '',
      icon: 'gun',
      quantityNote: 'Estimate: 6,000–7,000 (ThePrint 2021 estimate — official count public nahi)',
      sourceInfo: {
        type: 'Media report',
        label: 'ThePrint',
        year: 2021,
        url: 'https://theprint.in/defence/bengalurus-sss-defence-beats-israeli-firm-will-be-first-from-india-to-upgrade-armys-ak-47s/759716/'
      },
      shortDesc: 'Long-serving Russian-origin 7.62×54 mmR semi-automatic sniper rifle forming the mainstay of Indian Army marksman units.',
      capabilities: [
        'Effective kill range reported around 800 m (TOI 2019)',
        'Upgrades evaluated to extend usability alongside newer bolt-action snipers'
      ],
      specs: {
        'Calibre': '7.62×54 mmR',
        'Effective Range': '~800 m (TOI 2019)',
        'Est. Fleet': '6,000–7,000 (2021 estimate)'
      },
      history: 'Operated for decades as the primary sniper/DMR platform before newer .338 Lapua and .50 cal purchases supplemented long-range units. ThePrint (Oct 2021) noted an estimate of 6,000–7,000 rifles.',
      related: ['scorpio-tgt', 'barrett-m95', 'galil-sniper'],
      sources: [
        { type: 'Media report', label: 'ThePrint — Dragunov Estimate & Upgrade Note', year: 2021, url: 'https://theprint.in/defence/bengalurus-sss-defence-beats-israeli-firm-will-be-first-from-india-to-upgrade-armys-ak-47s/759716/' },
        { type: 'Media report', label: 'Times of India — Sniper Procurement Report', year: 2019, url: 'https://timesofindia.indiatimes.com/india/army-goes-for-urgent-buy-of-sniper-rifles/articleshow/67496103.cms' },
        { type: 'Media report', label: 'India Today — Russian Equipment Overview', year: 2022, url: 'https://www.indiatoday.in/india/story/here-a-look-at-what-russian-military-equipment-indian-defence-uses-1922205-2022-03-08' }
      ]
    },
    {
      id: 'scorpio-tgt',
      code: 'SCORPIO TGT',
      name: 'Beretta / Victrix Scorpio TGT Sniper',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Sniper Rifle',
      origin: 'Italy',
      manufacturer: 'Beretta / Victrix Armaments',
      yearIntroduced: 2019,
      statusTag: 'In service',
      status: 'In service (limited emergency purchase, 2019)',
      role: 'Long-range .338 Lapua Magnum sniper rifle',
      image: '',
      icon: 'gun',
      quantityNote: 'Public data available nahi ("limited number" emergency purchase, 2019)',
      sourceInfo: {
        type: 'Media report',
        label: 'ThePrint',
        year: 2019,
        url: 'https://theprint.in/defence/indian-army-soldiers-along-the-loc-to-get-deadly-sniper-rifles-this-month/176464/'
      },
      shortDesc: 'Italian .338 Lapua Magnum precision bolt-action sniper rifle inducted via emergency procurement to supplement Dragunov SVD rifles.',
      capabilities: [
        'Chambered in .338 Lapua Magnum for greater precision and reach than 7.62 mm',
        'Procured under emergency fast-track powers in January 2019'
      ],
      specs: {
        'Calibre': '.338 Lapua Magnum',
        'Origin': 'Italy (Beretta / Victrix Armaments)',
        'Procurement': 'Emergency purchase (2019)'
      },
      history: 'Inducted alongside Barrett M95 rifles under limited-quantity emergency procurement reported by ThePrint and TOI in January 2019.',
      related: ['barrett-m95', 'dragunov-svd', 'sako-sniper'],
      sources: [
        { type: 'Media report', label: 'ThePrint — Emergency Sniper Procurement', year: 2019, url: 'https://theprint.in/defence/indian-army-soldiers-along-the-loc-to-get-deadly-sniper-rifles-this-month/176464/' },
        { type: 'Media report', label: 'Times of India — Urgent Sniper Buy', year: 2019, url: 'https://timesofindia.indiatimes.com/india/army-goes-for-urgent-buy-of-sniper-rifles/articleshow/67496103.cms' }
      ]
    },
    {
      id: 'barrett-m95',
      code: 'BARRETT M95',
      name: 'Barrett M95 (.50 Cal AMR)',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Anti-Materiel Rifle',
      origin: 'United States',
      manufacturer: 'Barrett Firearms',
      yearIntroduced: 2019,
      statusTag: 'In service',
      status: 'In service (limited emergency purchase, 2019)',
      role: 'Heavy .50 cal anti-materiel sniper rifle',
      image: '',
      icon: 'gun',
      quantityNote: 'Public data available nahi ("limited number" emergency purchase, 2019)',
      sourceInfo: {
        type: 'Media report',
        label: 'ThePrint',
        year: 2019,
        url: 'https://theprint.in/defence/indian-army-soldiers-along-the-loc-to-get-deadly-sniper-rifles-this-month/176464/'
      },
      shortDesc: 'US-made .50 BMG (12.7×99 mm) bolt-action bullpup anti-materiel rifle capable of long-range precision engagements.',
      capabilities: [
        'Fires heavy .50 cal / 12.7×99 mm rounds with 5-round detachable magazine',
        'Reported weight ~10 kg and effective range up to ~1,800 m (ThePrint 2019)'
      ],
      specs: {
        'Calibre': '.50 cal (12.7×99 mm)',
        'Weight': '~10 kg',
        'Effective Range': '~1,800 m',
        'Magazine': '5 rounds'
      },
      history: 'Procured in limited numbers under emergency purchase alongside the Beretta/Victrix Scorpio TGT in January 2019.',
      related: ['scorpio-tgt', 'osv-96', 'dragunov-svd'],
      sources: [
        { type: 'Media report', label: 'ThePrint — Emergency Sniper Procurement', year: 2019, url: 'https://theprint.in/defence/indian-army-soldiers-along-the-loc-to-get-deadly-sniper-rifles-this-month/176464/' },
        { type: 'Media report', label: 'Times of India — Urgent Sniper Buy', year: 2019, url: 'https://timesofindia.indiatimes.com/india/army-goes-for-urgent-buy-of-sniper-rifles/articleshow/67496103.cms' }
      ]
    },
    {
      id: 'galil-sniper',
      code: 'GALIL SNIPER',
      name: 'IWI Galil Sniper Rifle',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Sniper Rifle',
      origin: 'Israel',
      manufacturer: 'Israel Weapon Industries (IWI)',
      yearIntroduced: 2005,
      yearLabel: 'In service (Para SF)',
      statusTag: 'In service',
      status: 'In service (Army Special Forces / Para SF)',
      role: 'Semi-automatic precision rifle for Special Forces',
      image: '',
      icon: 'gun',
      quantityNote: 'Public data available nahi',
      sourceInfo: {
        type: 'Media report',
        label: 'TOI',
        year: 2019,
        url: 'https://timesofindia.indiatimes.com/india/army-goes-for-urgent-buy-of-sniper-rifles/articleshow/67496103.cms'
      },
      shortDesc: 'Israeli-origin sniper rifle operated by Indian Army Para SF alongside Tavor rifles.',
      capabilities: [
        'Used by Special Forces (Para SF) as confirmed by TOI (2019) and ET (2017)',
        'Listed among platforms planned for domestic JV production at Malanpur (MP)'
      ],
      specs: {
        'Origin': 'Israel (IWI)',
        'Users': 'Army Special Forces (Para SF)'
      },
      history: 'Confirmed in Indian Army Special Forces service in Economic Times (May 2017) and Times of India (Jan 2019).',
      related: ['sako-sniper', 'tavor-tar21', 'dragunov-svd'],
      sources: [
        { type: 'Media report', label: 'Times of India — Urgent Sniper Buy (Para SF Galil)', year: 2019, url: 'https://timesofindia.indiatimes.com/india/army-goes-for-urgent-buy-of-sniper-rifles/articleshow/67496103.cms' },
        { type: 'Media report', label: 'Economic Times — Indo-Israeli Small Arms JV', year: 2017, url: 'https://m.economictimes.com/news/defence/india-opens-small-arms-manufacturing-unit-in-mp-in-a-joint-venture-with-israel/articleshow/58516436.cms' }
      ]
    },
    {
      id: 'sako-sniper',
      code: 'SAKO SNIPER',
      name: 'Sako Sniper Rifle (Finland)',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Sniper Rifle',
      origin: 'Finland',
      manufacturer: 'Sako',
      yearIntroduced: 2019,
      yearLabel: 'In service (Para SF, 2019 ref.)',
      statusTag: 'In service',
      status: 'In service (Army Special Forces / Para SF)',
      role: 'Long-range precision sniper rifle',
      image: '',
      icon: 'gun',
      quantityNote: 'Public data available nahi',
      sourceInfo: {
        type: 'Media report',
        label: 'TOI',
        year: 2019,
        url: 'https://timesofindia.indiatimes.com/india/army-goes-for-urgent-buy-of-sniper-rifles/articleshow/67496103.cms'
      },
      shortDesc: 'Finnish long-range bolt-action sniper rifle reported in service with Indian Army Para SF.',
      capabilities: [
        'Reported kill range around 2,400 m (TOI 2019)',
        'Specialised long-range precision rifle used by Para SF'
      ],
      specs: {
        'Origin': 'Finland (Sako)',
        'Reported Range': '~2,400 m (TOI 2019)',
        'Users': 'Army Special Forces (Para SF)'
      },
      history: 'Times of India (12 Jan 2019) reported Finnish Sako sniper rifles in service with Para SF alongside Israeli Galil snipers.',
      related: ['galil-sniper', 'scorpio-tgt', 'barrett-m95'],
      sources: [
        { type: 'Media report', label: 'Times of India — Urgent Sniper Buy (Para SF Sako)', year: 2019, url: 'https://timesofindia.indiatimes.com/india/army-goes-for-urgent-buy-of-sniper-rifles/articleshow/67496103.cms' }
      ]
    },
    {
      id: 'osv-96',
      code: 'OSV-96',
      name: 'OSV-96 Anti-Materiel Rifle',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms & Guns',
      subType: 'Anti-Materiel Rifle',
      origin: 'Russia',
      manufacturer: 'KBP Instrument Design Bureau',
      yearIntroduced: 2000,
      yearLabel: 'In service (2022 ref.)',
      statusTag: 'In service',
      status: 'In service (Indian defence forces)',
      role: 'Heavy 12.7×108 mm semi-auto anti-materiel rifle',
      image: '',
      icon: 'gun',
      quantityNote: 'Public data available nahi (source says "Indian defence forces", not Army-only)',
      sourceInfo: {
        type: 'Media report',
        label: 'India Today',
        year: 2022,
        url: 'https://www.indiatoday.in/india/story/here-a-look-at-what-russian-military-equipment-indian-defence-uses-1922205-2022-03-08'
      },
      shortDesc: 'Russian-origin 12.7×108 mm heavy sniper/anti-materiel rifle reported in Indian defence forces inventory.',
      capabilities: [
        'Chambered in 12.7×108 mm with reported range up to 1,800 m (India Today 2022)',
        'Designed for long-range engagement of equipment and fortified targets'
      ],
      specs: {
        'Calibre': '12.7×108 mm',
        'Reported Range': 'Up to 1,800 m (India Today 2022)',
        'Origin': 'Russia'
      },
      history: 'Listed by India Today (March 2022) among Russian-origin firearms operated by Indian defence forces (Army-specific quantities are not published).',
      related: ['barrett-m95', 'nsv-127', 'dragunov-svd'],
      sources: [
        { type: 'Media report', label: 'India Today — Russian Equipment in Indian Defence', year: 2022, url: 'https://www.indiatoday.in/india/story/here-a-look-at-what-russian-military-equipment-indian-defence-uses-1922205-2022-03-08' }
      ]
    },

    // ======================== INDIAN ARMY: LAUNCHERS (4 VERIFIED ITEMS, SEPARATE FROM GUNS) ========================
    {
      id: 'ubgl-40mm',
      code: '40×46MM UBGL',
      name: '40×46 mm Under Barrel Grenade Launcher (UBGL)',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Launchers',
      subType: 'Grenade Launcher',
      origin: 'India',
      manufacturer: 'Ordnance Factory Tiruchirappalli (OFT / AWEIL)',
      yearIntroduced: 2021,
      yearLabel: 'In service (2021 ref.)',
      statusTag: 'In service',
      status: 'In service (mounts on TAR & AK-47 rifles)',
      role: 'Single-shot under-barrel 40 mm grenade launcher',
      image: '',
      icon: 'launcher',
      quantityNote: 'Public data available nahi',
      sourceInfo: {
        type: 'Official',
        label: 'PIB',
        year: 2021,
        url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1741582'
      },
      shortDesc: 'Indigenous 40×46 mm breech-loaded grenade launcher made by OFT Trichy that attaches underneath TAR and in-service AK-47 rifles.',
      capabilities: [
        'Single-shot breech-loaded launcher with 400 m range',
        'Lightweight ~1.6 kg attachment adding squad explosive firepower'
      ],
      specs: {
        'Calibre': '40×46 mm',
        'Weight': '~1.6 kg (PIB 2021)',
        'Range': '400 m',
        'Mounts On': 'TAR & in-service AK-47'
      },
      history: 'Documented by PIB Chennai (2 August 2021) highlighting Ordnance Factory Tiruchirappalli’s indigenous 40×46 mm UBGL.',
      related: ['ak47', 'carl-gustaf-m2m3', 'saab-at4'],
      sources: [
        { type: 'Official', label: 'PIB Chennai — OFT Trichy 40×46 mm UBGL', year: 2021, url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1741582' }
      ]
    },
    {
      id: 'carl-gustaf-m2m3',
      code: 'CARL-GUSTAF M2/M3',
      name: 'Carl-Gustaf M2 / M3 (84 mm)',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Launchers',
      subType: 'Recoilless Rifle / Launcher',
      origin: 'Sweden / India',
      manufacturer: 'Saab / MIL & AWEIL (Ordnance)',
      yearIntroduced: 1974,
      yearLabel: 'Since 1974',
      statusTag: 'In service',
      status: 'In service (operated since 1970s)',
      role: 'Reusable 84 mm multi-role shoulder-launched weapon',
      image: '',
      icon: 'launcher',
      quantityNote: 'Public data available nahi',
      sourceInfo: {
        type: 'Manufacturer Official',
        label: 'Saab',
        year: 2024,
        url: 'https://www.saab.com/markets/india/stories/2024/three-things-to-know-about-saabs-carl-gustaf-manufacturing-facility-in-india'
      },
      shortDesc: 'Iconic reusable 84 mm shoulder-launched weapon operated by the Indian Army since the mid-1970s across anti-armour, bunker, smoke, and illumination roles.',
      capabilities: [
        'Fires anti-tank, HEDP, smoke, illumination, and tracer rounds',
        'M2 weighs ~14 kg and lighter M3 weighs ~10 kg (ET 2026)',
        'Ammunition produced domestically by Munitions India Limited (MIL)'
      ],
      specs: {
        'Calibre': '84 mm',
        'Weight': '14 kg (M2) / 10 kg (M3)',
        'In Service Since': '1974 (Saab / ET)'
      },
      history: 'First supplies reached India in 1974, followed by a 1976 local production agreement. Remains a core infantry fire-support launcher ahead of planned M4 induction.',
      related: ['carl-gustaf-m4', 'saab-at4', 'ubgl-40mm'],
      sources: [
        { type: 'Manufacturer Official', label: 'Saab — Carl-Gustaf in India Since 1970s', year: 2024, url: 'https://www.saab.com/markets/india/stories/2024/three-things-to-know-about-saabs-carl-gustaf-manufacturing-facility-in-india' },
        { type: 'Media report', label: 'Economic Times — Carl-Gustaf M2/M3/M4 Overview', year: 2026, url: 'https://m.economictimes.com/news/defence/indian-army-plans-to-induct-450-carl-gustaf-m4-rocket-launchers-heres-what-they-can-do/articleshow/132339943.cms' }
      ]
    },
    {
      id: 'carl-gustaf-m4',
      code: 'CARL-GUSTAF M4',
      name: 'Carl-Gustaf M4 (84 mm)',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Launchers',
      subType: 'Recoilless Rifle / Launcher',
      origin: 'Sweden / India',
      manufacturer: 'Saab FFVO India (Jhajjar, Haryana)',
      yearIntroduced: 2026,
      yearLabel: '2026 (Planned)',
      statusTag: 'Planned',
      status: 'Planned / RFP stage (450 planned — NOT yet inducted)',
      role: 'Next-gen lightweight 84 mm shoulder-launched weapon',
      image: '',
      icon: 'launcher',
      quantityNote: '450 planned (ET/TOI Jul 2026 — NOT yet delivered or inducted)',
      sourceInfo: {
        type: 'Media report',
        label: 'Economic Times',
        year: 2026,
        url: 'https://m.economictimes.com/news/defence/indian-army-plans-to-induct-450-carl-gustaf-m4-rocket-launchers-heres-what-they-can-do/articleshow/132339943.cms'
      },
      shortDesc: 'Lighter, upgraded 84 mm Carl-Gustaf M4 being manufactured in Haryana; Indian Army plans to induct 450 units.',
      capabilities: [
        'Weighs under 7 kg (vs 14 kg M2 / 10 kg M3); range up to 1,000 m',
        'Operates in extreme climates from -20°C to 50°C (RFP)',
        'Built at Saab’s 100% FDI plant in Jhajjar, Haryana (groundbreaking Mar 2024)'
      ],
      specs: {
        'Calibre': '84 mm',
        'Weight': '<7 kg (ET 2026)',
        'Range': 'Up to 1,000 m',
        'Planned Qty': '450 units (RFP stage, Jul 2026)'
      },
      history: 'Saab broke ground on its Jhajjar (Haryana) plant on 4 March 2024 to produce Carl-Gustaf M4 launchers. In July 2026, ET/TOI reported the Indian Army plans to induct 450 M4 units.',
      related: ['carl-gustaf-m2m3', 'saab-at4', 'ubgl-40mm'],
      sources: [
        { type: 'Media report', label: 'Economic Times / TOI — 450 Carl-Gustaf M4 Planned', year: 2026, url: 'https://m.economictimes.com/news/defence/indian-army-plans-to-induct-450-carl-gustaf-m4-rocket-launchers-heres-what-they-can-do/articleshow/132339943.cms' },
        { type: 'Manufacturer Official', label: 'Saab — Jhajjar Haryana M4 Plant', year: 2024, url: 'https://www.saab.com/markets/india/stories/2024/three-things-to-know-about-saabs-carl-gustaf-manufacturing-facility-in-india' }
      ]
    },
    {
      id: 'saab-at4',
      code: 'SAAB AT4',
      name: 'Saab AT4 Anti-Armour Launcher',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Launchers',
      subType: 'Anti-Armour Launcher',
      origin: 'Sweden',
      manufacturer: 'Saab',
      yearIntroduced: 2025,
      yearLabel: '2025 (Delivered)',
      statusTag: 'In service',
      status: 'Delivered (completed Feb 2025; Army + IAF)',
      role: 'Single-use lightweight anti-armour launcher',
      image: '',
      icon: 'launcher',
      quantityNote: 'Public data available nahi (multi-service delivery: Indian Army + IAF)',
      sourceInfo: {
        type: 'Media report',
        label: 'ThePrint',
        year: 2025,
        url: 'https://theprint.in/defence/swedish-firm-saab-delivers-its-latest-at4-rocket-systems-to-india-pitches-for-multi-role-fighters/2482577/'
      },
      shortDesc: 'Disposable, unguided shoulder-fired anti-armour rocket system delivered by Saab to both the Indian Army and Indian Air Force.',
      capabilities: [
        'Single-shot, lightweight, easy-to-carry anti-armour launcher',
        'Contract awarded in 2022; deliveries completed as announced in Feb 2025'
      ],
      specs: {
        'Type': 'Disposable Unguided Anti-Armour System',
        'Origin': 'Sweden (Saab)',
        'Users': 'Indian Army & Indian Air Force'
      },
      history: 'Following a 2022 contract, ThePrint (6 February 2025) confirmed Saab completed deliveries of AT4 rocket systems to India for both the Army and Air Force.',
      related: ['carl-gustaf-m2m3', 'carl-gustaf-m4', 'ubgl-40mm'],
      sources: [
        { type: 'Media report', label: 'ThePrint — Saab AT4 Deliveries Completed', year: 2025, url: 'https://theprint.in/defence/swedish-firm-saab-delivers-its-latest-at4-rocket-systems-to-india-pitches-for-multi-role-fighters/2482577/' }
      ]
    },

    // ======================== INDIAN ARMY: ARMOURED VEHICLES ========================
    {
      id: 'bmp2',
      code: 'BMP-2 SARATH',
      name: 'BMP-2 "Sarath" Infantry Combat Vehicle',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Armoured Vehicles',
      origin: 'Soviet Union / India',
      manufacturer: 'Ordnance Factory Medak (AVNL)',
      yearIntroduced: 1987,
      status: 'In Active Service (Upgrading)',
      role: 'Tracked amphibious troop carrier',
      image: 'assets/images/equipment/bmp2.jpg',
      shortDesc: 'Armoured tracked vehicle that carries soldiers into battle and can swim across rivers without bridges.',
      capabilities: [
        'Fully amphibious — swims through rivers using its tracks',
        'Carries a full infantry squad safely under armour',
        'Fitted with a 30 mm rapid cannon and anti-tank missile launcher'
      ],
      specs: {
        'Crew': '3 crew + 7 soldiers',
        'Weight': '~14.3 tonnes',
        'Main Gun': '30 mm 2A42 autocannon',
        'Water Speed': '~7 km/h'
      },
      history: 'Built under licence at Medak as "Sarath" ("Chariot") since 1987, BMP-2 forms the backbone of India’s Mechanised Infantry.',
      related: ['kestrel', 'arjun', 't90'],
      sources: ['AVNL / Ordnance Factory Medak', 'MoD Annual Reports']
    },
    {
      id: 'kestrel',
      code: 'WHAP / KESTREL',
      name: 'Tata Kestrel (DRDO WhAP 8×8)',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Armoured Vehicles',
      origin: 'India',
      manufacturer: 'DRDO / Tata Advanced Systems',
      yearIntroduced: 2024,
      status: 'Inducted (High-Altitude Trials Cleared)',
      role: 'Modern 8×8 wheeled armoured fighting vehicle',
      image: 'assets/images/equipment/kestrel.jpg',
      shortDesc: 'Modern Indian 8×8 armoured vehicle with mine-blast protection, fast road speed, and amphibious ability.',
      capabilities: [
        'Modular armour shields troops from mines and small-arms fire',
        '8-wheel drive handles mud, snow, desert, and mountain roads',
        'Tested successfully at high altitude in Ladakh'
      ],
      specs: {
        'Crew': '3 crew + 8–9 troops',
        'Weight': '~24–26 tonnes (approx.)',
        'Drive': '8×8 amphibious wheeled',
        'Max Road Speed': '~100 km/h (approx.)'
      },
      history: 'Jointly developed by DRDO and Tata Advanced Systems (TASL) to give the Indian Army a fast, modern wheeled combat vehicle.',
      related: ['bmp2', 'stallion', 'arjun'],
      sources: ['DRDO Public Releases', 'Tata Advanced Systems']
    },

    // ======================== INDIAN ARMY: ARTILLERY & ROCKETS ========================
    {
      id: 'atags',
      code: 'ATAGS',
      name: 'ATAGS (155 mm Towed Howitzer)',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Artillery & Rockets',
      origin: 'India',
      manufacturer: 'DRDO / Kalyani / Tata',
      yearIntroduced: 2024,
      status: 'Trials Cleared / Induction Approved',
      role: 'Long-range Indian 155 mm field cannon',
      image: 'assets/images/equipment/atags.jpg',
      shortDesc: 'Heavy Indian-built 155 mm / 52-calibre howitzer known for one of the longest firing ranges in its class.',
      capabilities: [
        'Uses electric drives instead of old hydraulic pipes',
        'Day/night digital fire control with GPS/inertial guidance',
        'Built to fire accurately across deserts and high mountains'
      ],
      specs: {
        'Calibre': '155 mm / 52-calibre',
        'Max Range': '45–48 km (ammo-dependent, public tests)',
        'Weight': '~18 tonnes (approx.)',
        'Crew': '6–8 soldiers'
      },
      history: 'Developed by DRDO with Indian private firms (Bharat Forge / Tata) to modernize the Regiment of Artillery.',
      related: ['k9vajra', 'm777', 'pinaka'],
      sources: ['DRDO ATAGS Overview', 'PIB India']
    },
    {
      id: 'k9vajra',
      code: 'K9 VAJRA-T',
      name: 'K9 Vajra-T Self-Propelled Howitzer',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Artillery & Rockets',
      origin: 'South Korea / India',
      manufacturer: 'Larsen & Toubro (L&T, Hazira)',
      yearIntroduced: 2018,
      status: 'In Active Service (Additional orders)',
      role: 'Armoured tracked 155 mm mobile cannon',
      image: 'assets/images/equipment/k9vajra.jpg',
      shortDesc: 'Powerful tracked cannon built in Gujarat by L&T that drives fast, fires 3 rounds in 15 seconds, and relocates.',
      capabilities: [
        'Fast burst fire and rapid shoot-and-scoot movement',
        'Armoured hull protects crew from counter-battery shells',
        'Winterized versions also deployed in high-altitude Ladakh'
      ],
      specs: {
        'Calibre': '155 mm / 52-calibre',
        'Weight': '~47 tonnes',
        'Crew': '5 soldiers',
        'Range': '30–40+ km (ammo-dependent)'
      },
      history: 'Custom-built in India at L&T’s Hazira plant (Gujarat) with over 50% indigenous components under the Make in India programme.',
      related: ['atags', 'm777', 'pinaka'],
      sources: ['L&T Defence', 'Ministry of Defence / PIB India']
    },
    {
      id: 'm777',
      code: 'M777 HOWITZER',
      name: 'M777 Ultra-Light Howitzer',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Artillery & Rockets',
      origin: 'United States / UK',
      manufacturer: 'BAE Systems (assembled in India)',
      yearIntroduced: 2018,
      status: 'In Active Service (145 guns)',
      role: 'Lightweight helicopter-airliftable mountain gun',
      image: 'assets/images/equipment/m777.jpg',
      shortDesc: 'Super-light titanium 155 mm cannon that Chinook helicopters can lift straight to high Himalayan peaks.',
      capabilities: [
        'Titanium frame weighs less than half of older 155 mm guns',
        'Easily underslung beneath CH-47F Chinook helicopters',
        'Ideal for rugged mountain sectors with few roads'
      ],
      specs: {
        'Calibre': '155 mm / 39-calibre',
        'Weight': '~4.2 tonnes (ultra-light)',
        'Range': '24–30 km (base/assisted ammo)',
        'Crew': '7–8 soldiers'
      },
      history: 'India ordered 145 M777 howitzers in 2016; most were assembled locally in India under a partnership with Mahindra Defence.',
      related: ['chinook', 'atags', 'k9vajra'],
      sources: ['PIB India — M777 Induction', 'BAE Systems']
    },

    // ======================== INDIAN ARMY: MISSILE SYSTEMS ========================
    {
      id: 'brahmos',
      code: 'BRAHMOS',
      name: 'BrahMos Supersonic Cruise Missile',
      service: 'army',
      serviceLabel: 'Army / Navy / IAF',
      category: 'Missile Systems',
      origin: 'India / Russia',
      manufacturer: 'BrahMos Aerospace',
      yearIntroduced: 2006,
      status: 'In Active Service (Also Exported)',
      role: 'World’s fastest operational supersonic cruise missile',
      image: 'assets/images/equipment/brahmos.jpg',
      shortDesc: 'Supersonic cruise missile flying near Mach 3 that can be launched from land trucks, ships, subs, and Su-30MKI jets.',
      capabilities: [
        'Flies at Mach 2.8–3.0, leaving very little reaction time',
        'Pinpoint accuracy against both land and sea targets',
        'Used by all three services — Army, Navy, and Air Force'
      ],
      specs: {
        'Speed': 'Mach 2.8 – 3.0 (supersonic)',
        'Launch Platforms': 'Truck, warship, submarine, Su-30MKI',
        'Guidance': 'INS + GPS + active seeker',
        'Range': '290 km (original); extended variants publicly reported'
      },
      history: 'Jointly developed by India’s DRDO and Russia’s NPO Mashinostroyenia (named after Brahmaputra + Moskva rivers); also exported to the Philippines.',
      related: ['agni5', 'nag', 'su30mki'],
      sources: ['BrahMos Aerospace Official Fact Sheet', 'DRDO / PIB India']
    },
    {
      id: 'agni5',
      code: 'AGNI-V',
      name: 'Agni-V Ballistic Missile',
      service: 'army',
      serviceLabel: 'Strategic Forces Command',
      category: 'Missile Systems',
      origin: 'India',
      manufacturer: 'DRDO (ASL Hyderabad)',
      yearIntroduced: 2024,
      status: 'MIRV Flight-Tested & Operational',
      role: 'Long-range canister-launched ballistic missile',
      image: 'assets/images/equipment/agni5.jpg',
      shortDesc: 'India’s longest-range road-mobile ballistic missile, capable of carrying multiple independent warheads (MIRV).',
      capabilities: [
        'Canisterized road-mobile launcher for quick readiness',
        'Three-stage solid rocket fuel engine for fast launch',
        'Successfully tested with MIRV technology (Mission Divyastra, March 2024)'
      ],
      specs: {
        'Range': '5,000+ km (publicly reported)',
        'Length': '~17.5 m (approx.)',
        'Weight': '~50 tonnes (approx.)',
        'Propulsion': '3-stage solid fuel'
      },
      history: 'First tested in April 2012, Agni-V achieved another major milestone in March 2024 with the MIRV test codenamed Mission Divyastra.',
      related: ['brahmos', 'arihant', 'akash'],
      sources: ['PIB India — Mission Divyastra (Mar 2024)', 'DRDO']
    },
    {
      id: 'nag',
      code: 'NAG ATGM',
      name: 'Nag / Helina Anti-Tank Guided Missile',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Missile Systems',
      origin: 'India',
      manufacturer: 'DRDO / Bharat Dynamics (BDL)',
      yearIntroduced: 2023,
      status: 'Trials Completed / Induction Phase',
      role: 'Fire-and-forget anti-tank guided missile',
      image: 'assets/images/equipment/nag.jpg',
      shortDesc: 'Indian infrared-guided missile that locks onto enemy tanks and destroys them from above — no wire needed.',
      capabilities: [
        'True fire-and-forget lock-on using imaging infrared seeker',
        'Top-attack flight hits the thinner roof armour of tanks',
        'Fired from NAMICA armoured carrier or helicopters (Helina / Dhruvastra)'
      ],
      specs: {
        'Guidance': 'Imaging Infrared (IIR)',
        'Range': '~4–7 km (land / helicopter variant)',
        'Attack Mode': 'Top-attack / direct',
        'Builder': 'DRDO & BDL'
      },
      history: 'One of the core missiles developed under India’s IGMDP programme to give Indian infantry and aviation modern tank-hunting power.',
      related: ['arjun', 'bmp2', 'prachand'],
      sources: ['DRDO Nag Fact Sheet', 'BDL Public Catalogue']
    },

    // ======================== INDIAN ARMY: AIR DEFENCE / DRONES / TRANSPORT ========================
    {
      id: 's400',
      code: 'S-400',
      name: 'S-400 Triumf (Sudarshan Chakra)',
      service: 'army',
      serviceLabel: 'IAF / Air Defence Grid',
      category: 'Air Defence Systems',
      origin: 'Russia',
      manufacturer: 'Almaz-Antey',
      yearIntroduced: 2021,
      status: 'In Active Service',
      role: 'Long-range multi-layer air defence shield',
      image: 'assets/images/equipment/s400.jpg',
      shortDesc: 'Long-range radar and missile shield operated as Sudarshan Chakra to detect and stop aircraft and missiles far away.',
      capabilities: [
        'Tracks dozens of high-speed air threats simultaneously at long range',
        'Uses multiple interceptor missile types for short to very long distances',
        'Works alongside indigenous Akash and MRSAM batteries'
      ],
      specs: {
        'System Role': 'Long-range SAM shield',
        'Engagement Envelope': 'Up to ~400 km (publicly cited, max missile)',
        'Mobility': 'Heavy road-mobile transporter trucks',
        'Integrated With': 'IAF IACCS network'
      },
      history: 'Acquired under a 2018 agreement, S-400 squadrons strengthen India’s integrated multi-tier air defence alongside Indian-made radars.',
      related: ['akash', 'rafale', 'netra'],
      sources: ['MoD / PIB Public Statements', 'Public Defence Reference']
    },
    {
      id: 'heron',
      code: 'HERON UAV',
      name: 'IAI Heron Surveillance Drone',
      service: 'army',
      serviceLabel: 'Army / IAF / Navy',
      category: 'Drones & UAVs',
      origin: 'Israel',
      manufacturer: 'Israel Aerospace Industries (IAI)',
      yearIntroduced: 2009,
      status: 'In Active Service (Mk2 inducted)',
      role: 'Long-endurance unmanned scouting drone',
      image: 'assets/images/equipment/heron.jpg',
      shortDesc: 'Large pilotless surveillance plane that watches borders and mountain passes for over 24 hours nonstop.',
      capabilities: [
        'Flies for very long hours carrying day/night cameras and radar',
        'Heron Mk2 upgrade covers longer distances via satellite link',
        'Helps spot movement across Ladakh, deserts, and open oceans'
      ],
      specs: {
        'Wingspan': '16.6 m (approx.)',
        'Endurance': '24+ hours (up to ~45 hrs Mk2, public data)',
        'Max Altitude': '~30,000–35,000 ft',
        'Role': 'ISR (Intelligence, Surveillance & Recon)'
      },
      history: 'Used across all three Indian armed forces for border watch, maritime patrol, and disaster assessment.',
      related: ['netra', 'p8i', 'sig716'],
      sources: ['Public MoD Reports', 'IAI Public Fact Sheet']
    },
    {
      id: 'stallion',
      code: 'STALLION 4×4',
      name: 'Ashok Leyland Stallion Military Truck',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Military Transport',
      origin: 'India',
      manufacturer: 'Ashok Leyland Defence',
      yearIntroduced: 1995,
      status: 'In Active Service (Workhorse Fleet)',
      role: 'High-mobility troop & cargo truck',
      image: 'assets/images/equipment/stallion.jpg',
      shortDesc: 'India’s trusty heavy Army truck — tens of thousands carry soldiers, rations, fuel, and ammo across tough terrain.',
      capabilities: [
        'Built to climb steep mountain roads from Ladakh to the Northeast',
        'Simple, rugged engine easy to repair in field conditions',
        'Used as troop carrier, water tanker, ambulance, and gun tower'
      ],
      specs: {
        'Configuration': '4×4 / 6×6 heavy tactical truck',
        'Payload': '5–10 tonnes (variant-dependent)',
        'Primary Role': 'Logistics & troop movement',
        'Origin': 'Made in India'
      },
      history: 'The Stallion has been the logistical lifeline of the Indian Army since the mid-1990s, with tens of thousands serving nationwide.',
      related: ['kestrel', 'bmp2', 'm777'],
      sources: ['Ashok Leyland Defence Public Catalogue', 'Indian Army Logistics']
    },

    // ======================== INDIAN AIR FORCE (EXTRA UNIQUE PHOTOS) ========================
    {
      id: 'mirage2000',
      code: 'MIRAGE 2000',
      name: 'Dassault Mirage 2000 (Vajra)',
      service: 'airforce',
      serviceLabel: 'Indian Air Force',
      category: 'Fighter Aircraft',
      origin: 'France',
      manufacturer: 'Dassault Aviation',
      yearIntroduced: 1985,
      status: 'In Active Service (Upgraded 2000I/TI)',
      role: 'Agile delta-wing multirole fighter',
      image: 'assets/images/equipment/mirage2000.jpg',
      shortDesc: 'Famous IAF fighter known as "Vajra" — proven in Kargil high-altitude precision strikes and upgraded with modern avionics.',
      capabilities: [
        'Upgraded glass cockpit, RDY-2 radar, and electronic warfare pod',
        'Accurate laser-guided bomb delivery in steep mountains',
        'Very reliable single-engine delta design'
      ],
      specs: {
        'Crew': '1 (2000I) / 2 (2000TI)',
        'Length': '14.36 m',
        'Engine': '1 × SNECMA M53-P2 turbofan',
        'Top Speed': 'Mach 2.2 (at altitude)'
      },
      history: 'Inducted in 1985, Mirage 2000 jets earned lasting fame during the 1999 Kargil War and remain active after mid-life upgrades.',
      related: ['rafale', 'tejas', 'su30mki'],
      sources: ['Indian Air Force Heritage Records', 'PIB India']
    },
    {
      id: 'c17',
      code: 'C-17 GLOBEMASTER',
      name: 'Boeing C-17 Globemaster III',
      service: 'airforce',
      serviceLabel: 'Indian Air Force',
      category: 'Transport Aircraft',
      origin: 'United States',
      manufacturer: 'Boeing',
      yearIntroduced: 2013,
      status: 'In Active Service (11 aircraft)',
      role: 'Giant heavy strategic cargo plane',
      image: 'assets/images/equipment/c17.jpg',
      shortDesc: 'The IAF’s biggest airlifter — flies battle tanks, helicopters, and disaster relief supplies across continents.',
      capabilities: [
        'Carries ~77 tonnes of cargo including tanks and rescue teams',
        'Can land on short, rough, high-altitude runways',
        'Key aircraft in overseas evacuations and earthquake relief missions'
      ],
      specs: {
        'Crew': '3 (2 pilots + 1 loadmaster)',
        'Max Payload': '~77.5 tonnes',
        'Engines': '4 × F117-PW-100 turbofans',
        'Length': '53.0 m'
      },
      history: 'Eleven C-17s serve with No. 81 Squadron ("Skylords") at Hindon, giving India rapid global airlift reach.',
      related: ['c130j', 'chinook', 'prachand'],
      sources: ['Indian Air Force Transport Fleet', 'PIB India']
    },
    {
      id: 'c130j',
      code: 'C-130J HERCULES',
      name: 'Lockheed Martin C-130J-30 Super Hercules',
      service: 'airforce',
      serviceLabel: 'Indian Air Force',
      category: 'Transport Aircraft',
      origin: 'United States',
      manufacturer: 'Lockheed Martin',
      yearIntroduced: 2011,
      status: 'In Active Service',
      role: 'Tactical transport & special rescue plane',
      image: 'assets/images/equipment/c130j.jpg',
      shortDesc: 'Four-engine turboprop plane built to land on dusty mountain strips, even at night, for special ops and rescues.',
      capabilities: [
        'Proven landings at Daulat Beg Oldi (world’s highest airstrip)',
        'Rapid airlift for NDRF and mine/disaster rescue teams (e.g., Dec 2026)',
        'Modern digital cockpit and night-vision flight gear'
      ],
      specs: {
        'Crew': '3',
        'Max Payload': '~19–20 tonnes',
        'Engines': '4 × Rolls-Royce AE 2100D3 turboprops',
        'Length': '34.4 m'
      },
      history: 'First inducted in 2011 with No. 77 Squadron ("Veiled Vipers"); widely used in both military and civilian rescue operations.',
      related: ['c17', 'chinook', 'prachand'],
      sources: ['IAF Official @IAF_MCC Updates (Dec 2026)', 'MoD Reports']
    },
    {
      id: 'apache',
      code: 'AH-64E APACHE',
      name: 'Boeing AH-64E Apache Guardian',
      service: 'airforce',
      serviceLabel: 'IAF / Indian Army',
      category: 'Helicopters',
      origin: 'United States (fuselage made in India)',
      manufacturer: 'Boeing / Tata Boeing Hyderabad',
      yearIntroduced: 2019,
      status: 'In Active Service',
      role: 'Heavy all-weather attack helicopter',
      image: 'assets/images/equipment/apache.jpg',
      shortDesc: 'Heavily armed "tank-killer" helicopter with a 30 mm belly gun and Longbow radar — fuselage built in Hyderabad.',
      capabilities: [
        'Longbow radar tracks targets even through smoke, fog, or darkness',
        '30 mm chain gun turns wherever the pilot looks',
        'Airframe fuselages built in India by Tata Boeing Aerospace (Hyderabad)'
      ],
      specs: {
        'Crew': '2 (tandem)',
        'Max Weight': '~10.4 tonnes',
        'Engines': '2 × GE T700 turboshafts',
        'Gun': '30 mm M230 Chain Gun'
      },
      history: '22 Apaches serve the IAF (completed 2020), joined by an additional Army order for 6 helicopters.',
      related: ['prachand', 'chinook', 'nag'],
      sources: ['PIB India Apache Induction', 'Tata Boeing Aerospace']
    },
    {
      id: 'chinook',
      code: 'CH-47F CHINOOK',
      name: 'Boeing CH-47F(I) Chinook',
      service: 'airforce',
      serviceLabel: 'Indian Air Force',
      category: 'Helicopters',
      origin: 'United States',
      manufacturer: 'Boeing',
      yearIntroduced: 2019,
      status: 'In Active Service (15 helicopters)',
      role: 'Twin-rotor heavy-lift cargo helicopter',
      image: 'assets/images/equipment/chinook.jpg',
      shortDesc: 'Massive twin-rotor chopper that carries troops, road machines, and M777 cannons into remote mountain valleys.',
      capabilities: [
        'Two giant rotors provide tremendous lifting power in thin mountain air',
        'Carries M777 howitzers slung underneath directly to artillery posts',
        'Essential for border road construction and disaster relief'
      ],
      specs: {
        'Crew': '2–3',
        'Max Payload': '~9.6–10 tonnes',
        'Configuration': 'Tandem twin rotor',
        'Role': 'Heavy lift & HADR'
      },
      history: '15 Chinooks were inducted from 2019 onwards, greatly speeding up logistics across Ladakh and Arunachal Pradesh.',
      related: ['m777', 'c17', 'apache'],
      sources: ['Indian Air Force', 'PIB India']
    },
    {
      id: 'netra',
      code: 'NETRA AEW&C',
      name: 'DRDO Netra Airborne Early Warning Aircraft',
      service: 'airforce',
      serviceLabel: 'Indian Air Force',
      category: 'Airborne Surveillance & Radar',
      origin: 'India / Brazil',
      manufacturer: 'DRDO (CABS) / Embraer ERJ-145',
      yearIntroduced: 2017,
      status: 'In Active Service',
      role: 'Flying radar ("eye in the sky")',
      image: 'assets/images/equipment/netra.jpg',
      shortDesc: 'Indian-built flying radar dome mounted atop an Embraer jet — spots enemy aircraft and guides IAF fighters.',
      capabilities: [
        'Indigenous active phased-array radar mounted above the fuselage',
        'Detects low-flying jets hidden behind hills from far away',
        'Mid-air refuelling extends patrol duration significantly'
      ],
      specs: {
        'Platform': 'Embraer ERJ-145 jet',
        'Radar': 'DRDO indigenous AESA dorsal radar',
        'Role': 'Airborne command & early warning',
        'Coverage': 'Long-range aerial tracking'
      },
      history: 'Developed by DRDO’s Centre for Airborne Systems (CABS) in Bengaluru, Netra gave India its first homegrown AEW&C capability.',
      related: ['heron', 'su30mki', 'rafale'],
      sources: ['DRDO CABS Official Sheet', 'Indian Air Force']
    },
    {
      id: 'astra',
      code: 'ASTRA BVRAAM',
      name: 'Astra Air-to-Air Missile',
      service: 'airforce',
      serviceLabel: 'Indian Air Force / Navy',
      category: 'Missile Systems',
      origin: 'India',
      manufacturer: 'DRDO / BDL',
      yearIntroduced: 2023,
      status: 'In Active Service (Mk2 in testing)',
      role: 'Beyond-visual-range Indian fighter missile',
      image: 'assets/images/equipment/astra.jpg',
      shortDesc: 'Fast home-built radar-guided missile fired by Tejas and Su-30MKI jets to hit enemy planes far beyond sight.',
      capabilities: [
        'Active radar seeker homes in automatically during final flight',
        'Travels at supersonic speeds (~Mach 4.5, publicly reported)',
        'Integrated on Su-30MKI, Tejas, and future naval jets'
      ],
      specs: {
        'Range': '~100–110 km (Mk1, public reports)',
        'Speed': 'Mach 4.5 (approx.)',
        'Guidance': 'INS + mid-course + active radar',
        'Weight': '~154 kg'
      },
      history: 'Developed by DRDO to replace imported air-to-air missiles on Indian fighter squadrons.',
      related: ['tejas', 'su30mki', 'brahmos'],
      sources: ['DRDO / BDL Official Releases', 'PIB India']
    },

    // ======================== INDIAN NAVY (EXTRA UNIQUE PHOTOS) ========================
    {
      id: 'vikramaditya',
      code: 'INS VIKRAMADITYA',
      name: 'INS Vikramaditya',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Aircraft Carriers',
      origin: 'Russia / India (refit)',
      manufacturer: 'Sevmash Shipyard',
      yearIntroduced: 2013,
      status: 'In Active Service',
      role: 'Heavy STOBAR flagship aircraft carrier',
      image: 'assets/images/equipment/vikramaditya.jpg',
      shortDesc: 'India’s large flagship carrier pairing with INS Vikrant to protect both eastern and western sea coasts.',
      capabilities: [
        '14.3° ski-jump flight deck with arrestor wires for MiG-29K fighters',
        'Operates alongside INS Vikrant for dual-carrier naval strength',
        'Long-range command centre and naval radar suite'
      ],
      specs: {
        'Weight': '~45,400 tonnes (full load)',
        'Length': '284 m (approx.)',
        'Top Speed': '~30 knots',
        'Home Base': 'INS Kadamba, Karwar'
      },
      history: 'Rebuilt from a modified Kiev-class vessel and commissioned into the Indian Navy on 16 November 2013.',
      related: ['vikrant', 'visakhapatnam', 'kolkata'],
      sources: ['Indian Navy Ship Profile', 'MoD Press Releases']
    },
    {
      id: 'visakhapatnam',
      code: 'INS VISAKHAPATNAM',
      name: 'INS Visakhapatnam (Project 15B)',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Destroyers',
      origin: 'India',
      manufacturer: 'Mazagon Dock Shipbuilders (MDL)',
      yearIntroduced: 2021,
      status: 'In Active Service (4-ship class)',
      role: 'Guided-missile stealth destroyer',
      image: 'assets/images/equipment/visakhapatnam.jpg',
      shortDesc: 'Stealthy Indian warship packed with vertical-launched BrahMos and air-defence missiles.',
      capabilities: [
        'Stealth hull design reduces radar visibility on the ocean',
        'Vertical launchers for BrahMos cruise & Barak-8 air-defence missiles',
        'Anti-submarine torpedoes plus deck for two naval helicopters'
      ],
      specs: {
        'Weight': '~7,400 tonnes (full load)',
        'Length': '163 m',
        'Engines': '4 × gas turbines (COGAG)',
        'Top Speed': '>30 knots'
      },
      history: 'Lead ship of four Project 15B destroyers built in Mumbai; commissioned on 21 November 2021.',
      related: ['kolkata', 'nilgiri', 'brahmos'],
      sources: ['Indian Navy Project 15B Release', 'MDL Public Fact Sheet']
    },
    {
      id: 'kolkata',
      code: 'INS KOLKATA',
      name: 'INS Kolkata (Project 15A)',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Destroyers',
      origin: 'India',
      manufacturer: 'Mazagon Dock Shipbuilders (MDL)',
      yearIntroduced: 2014,
      status: 'In Active Service (3-ship class)',
      role: 'Guided-missile air-defence destroyer',
      image: 'assets/images/equipment/kolkata.jpg',
      shortDesc: 'Powerful Indian stealth destroyer protecting naval battle groups with advanced 3D radar and missiles.',
      capabilities: [
        'MF-STAR AESA radar tracks dozens of ships and aircraft at once',
        'Area air-defence missiles shield nearby ships',
        'Carries two multirole helicopters in twin hangars'
      ],
      specs: {
        'Weight': '~7,500 tonnes (full load)',
        'Length': '163 m',
        'Top Speed': '>30 knots',
        'Class Ships': 'Kolkata, Kochi, Chennai'
      },
      history: 'Commissioned on 16 August 2014, establishing India’s modern stealth destroyer lineage.',
      related: ['visakhapatnam', 'vikrant', 'nilgiri'],
      sources: ['Indian Navy Official Profile', 'PIB India']
    },
    {
      id: 'nilgiri',
      code: 'INS NILGIRI',
      name: 'INS Nilgiri (Project 17A Frigate)',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Frigates & Corvettes',
      origin: 'India',
      manufacturer: 'MDL Mumbai / GRSE Kolkata',
      yearIntroduced: 2025,
      status: 'Active / Phased Commissioning',
      role: 'Next-gen stealth guided-missile frigate',
      image: 'assets/images/equipment/nilgiri.jpg',
      shortDesc: 'India’s latest class of stealth frigates — sleek, radar-evading warships built with high Indian content.',
      capabilities: [
        'Hidden flush deck fittings minimize radar detection',
        'Equipped with supersonic cruise missiles and medium-range SAMs',
        '7-vessel programme shared between MDL Mumbai and GRSE Kolkata'
      ],
      specs: {
        'Weight': '~6,670 tonnes (approx.)',
        'Length': '149 m',
        'Propulsion': 'CODOG (diesel + gas turbine)',
        'Top Speed': '~28 knots'
      },
      history: 'Launched in September 2019 as the lead vessel of seven Project 17A frigates upgrading India’s surface combat fleet.',
      related: ['kamorta', 'visakhapatnam', 'vikrant'],
      sources: ['Indian Navy', 'MDL / GRSE Public Releases']
    },
    {
      id: 'kamorta',
      code: 'INS KAMORTA',
      name: 'INS Kamorta (ASW Corvette)',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Frigates & Corvettes',
      origin: 'India',
      manufacturer: 'GRSE Kolkata',
      yearIntroduced: 2014,
      status: 'In Active Service (4-ship class)',
      role: 'Anti-submarine warfare stealth corvette',
      image: 'assets/images/equipment/kamorta.jpg',
      shortDesc: 'Fast, quiet warship designed specifically to hunt enemy submarines using advanced sonar and torpedoes.',
      capabilities: [
        'Carbon-fibre composite superstructure lowers weight and radar signature',
        'Ultra-quiet hull and sonar gear tailored to track submarines',
        'Around 90% indigenous components (publicly reported)'
      ],
      specs: {
        'Weight': '~3,300 tonnes',
        'Length': '109 m',
        'Top Speed': '~25 knots',
        'Class': 'Kamorta, Kadmatt, Kiltan, Kavaratti'
      },
      history: 'Built by GRSE Kolkata under Project 28; INS Kamorta entered service in August 2014.',
      related: ['nilgiri', 'scorpene', 'p8i'],
      sources: ['GRSE Kolkata', 'Indian Navy Public Profile']
    },
    {
      id: 'scorpene',
      code: 'KALVARI CLASS',
      name: 'INS Kalvari (Scorpène Submarine)',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Submarines',
      origin: 'France / India',
      manufacturer: 'Naval Group / MDL Mumbai',
      yearIntroduced: 2017,
      status: 'In Active Service (6 submarines)',
      role: 'Silent diesel-electric attack submarine',
      image: 'assets/images/equipment/scorpene.jpg',
      shortDesc: 'Six sleek attack submarines built in Mumbai under Project 75 — ultra-quiet hunters beneath the waves.',
      capabilities: [
        'Extremely quiet underwater operation avoids sonar detection',
        'Equips torpedoes, anti-ship missiles, and sea mines',
        'All 6 built at Mazagon Dock (Kalvari to Vagsheer)'
      ],
      specs: {
        'Weight': '~1,775 tonnes (submerged)',
        'Length': '67.5 m',
        'Crew': '~35–44 sailors',
        'Fleet Size': '6 vessels'
      },
      history: 'First vessel INS Kalvari was commissioned in December 2017; the class anchors India’s conventional submarine force.',
      related: ['arihant', 'p8i', 'mh60r'],
      sources: ['Indian Navy Project 75 Releases', 'MDL']
    },
    {
      id: 'p8i',
      code: 'P-8I POSEIDON',
      name: 'Boeing P-8I Neptune (Poseidon)',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Naval Aircraft & Helicopters',
      origin: 'United States',
      manufacturer: 'Boeing',
      yearIntroduced: 2013,
      status: 'In Active Service (12 aircraft)',
      role: 'Long-range sea patrol & submarine hunter',
      image: 'assets/images/equipment/p8i.jpg',
      shortDesc: 'Jet-powered patrol plane that watches the entire Indian Ocean and detects hidden submarines below.',
      capabilities: [
        '360° sea search radar including custom India-specific rear radar',
        'Drops sonobuoys to listen for submarines underwater',
        'Also flies long search-and-rescue missions over the ocean'
      ],
      specs: {
        'Crew': '9 (2 pilots, 7 mission crew)',
        'Engines': '2 × CFM56-7B turbofans',
        'Length': '39.47 m',
        'Wingspan': '37.64 m'
      },
      history: 'India was the first international customer for the P-8; 12 aircraft operate from INS Rajali and INS Hansa.',
      related: ['mh60r', 'arihant', 'scorpene'],
      sources: ['Indian Navy Aviation Releases', 'PIB India']
    },
    {
      id: 'mh60r',
      code: 'MH-60R SEAHAWK',
      name: 'Sikorsky MH-60R Seahawk ("Romeo")',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Naval Aircraft & Helicopters',
      origin: 'United States',
      manufacturer: 'Sikorsky / Lockheed Martin',
      yearIntroduced: 2024,
      status: 'In Active Service (24 ordered)',
      role: 'All-weather anti-submarine naval helicopter',
      image: 'assets/images/equipment/mh60r.jpg',
      shortDesc: 'Advanced multirole Navy chopper flying straight off destroyers and frigates to hunt submarines and rescue crews.',
      capabilities: [
        'Dipping sonar locates quiet submarines near Indian warships',
        'Carries lightweight torpedoes and anti-ship missiles',
        'Replaces older Sea King helicopters across the fleet'
      ],
      specs: {
        'Crew': '3–4',
        'Max Weight': '~10.4 tonnes',
        'Engines': '2 × GE T700-GE-401C turboshafts',
        'Squadron': 'INAS 334 ("Seahawks"), Kochi'
      },
      history: 'First Indian MH-60R squadron (INAS 334) was commissioned in March 2024 at INS Garuda, Kochi.',
      related: ['p8i', 'visakhapatnam', 'nilgiri'],
      sources: ['Indian Navy — INAS 334 Commissioning (2024)', 'PIB India']
    }
  ];

  /**
   * Updated Military History Timeline (1947 through 2026) — Plain English & Factual
   */
  const HISTORY_TIMELINE = [
    {
      year: '2026',
      highlight: true,
      title: 'New Tri-Service Leadership & INS Amini Commissioning',
      background: 'Between May and October 2026, India welcomed new military leadership across its armed forces: General N. S. Raja Subramani (CDS), Admiral Krishna Swaminathan (Navy Chief), General Dhiraj Seth (Army Chief), and Air Chief Marshal Ashutosh Dixit (Air Force Chief).',
      context: 'On 18 December 2026, the Indian Navy commissioned the indigenous anti-submarine ship INS Amini and diving craft DSC A22 at Visakhapatnam.',
      significance: 'Marks a strong push toward homegrown warships, deeper tri-service coordination, and modernised command.',
      forces: 'Indian Army, Indian Navy, Indian Air Force',
      reference: 'PIB India (PRID 2351841, Dec 2026) & MoD Announcements'
    },
    {
      year: 'MAY 2025',
      highlight: true,
      title: 'Operation Sindoor',
      background: 'Following the 22 April 2025 terrorist attack on civilians in Pahalgam, India launched Operation Sindoor on 7 May 2025.',
      context: 'Official MoD and MEA briefings note coordinated tri-service precision strikes on nine identified camps, followed by drone and missile exchanges before DGMO-level talks on 10–12 May 2025 led to halting military operations.',
      significance: 'Highlighted tri-service jointness and India’s growing self-reliance in drone warfare, sensors, and layered air defence.',
      forces: 'Indian Army, Indian Air Force, Indian Navy (Tri-Service)',
      reference: 'PIB India (PRID 2129453, 2210154) & MEA Official Briefings (May 2025)'
    },
    {
      year: '2022',
      highlight: false,
      title: 'INS Vikrant & HAL Prachand Join Active Duty',
      background: 'Two major Made-in-India defence milestones entered service in 2022: India’s first domestically built aircraft carrier INS Vikrant (2 Sep 2022) and the mountain attack helicopter HAL Prachand (Oct 2022).',
      context: 'Both platforms demonstrated decades of Indian engineering progress under Cochin Shipyard Limited and HAL.',
      significance: 'Boosted India’s self-reliance ("Aatmanirbhar Bharat") in both blue-water naval aviation and high-altitude warfare.',
      forces: 'Indian Navy, Indian Air Force, Indian Army',
      reference: 'PIB India / MoD Commissioning Releases (2022)'
    },
    {
      year: '2020–21',
      highlight: false,
      title: 'CDS Reform, Galwan Valley Context & Women in NDA',
      background: 'In January 2020, India appointed its first Chief of Defence Staff (CDS) to improve cooperation across Army, Navy, and Air Force. Later in 2021, NDA opened admissions to women cadets.',
      context: 'During mid-2020, heightened border tensions occurred in Eastern Ladakh (including the Galwan Valley clash), leading to sustained high-altitude deployments and diplomatic talks.',
      significance: 'Accelerated modern winter equipment purchases, rapid border road building, and tri-service command reform.',
      forces: 'Indian Army, Indian Air Force, HQ IDS',
      reference: 'MoD Annual Reports & Public Government Releases (2020–2021)'
    },
    {
      year: '1999',
      highlight: false,
      title: 'Kargil War (Operation Vijay / Safed Sagar)',
      background: 'In May 1999, intrusions were discovered on high mountain peaks above the vital Kargil–Dras highway in Jammu & Kashmir.',
      context: 'Indian Army soldiers climbed steep icy ridges under heavy fire (Operation Vijay) while the IAF carried out precision mountain air strikes (Operation Safed Sagar).',
      significance: 'All peaks were secured by 26 July 1999 (Kargil Vijay Diwas), sparking major upgrades in surveillance, artillery, and precision weapons.',
      forces: 'Indian Army, Indian Air Force',
      reference: 'Kargil Review Committee Report (2000) & MoD Archives'
    },
    {
      year: '1984',
      highlight: false,
      title: 'Operation Meghdoot (Siachen Glacier)',
      background: 'To secure high mountain passes overlooking the Siachen Glacier beyond map point NJ9842, India moved troops onto the Saltoro Ridge in April 1984.',
      context: 'Soldiers and supplies were airlifted onto the world’s highest battlefield amid sub-zero temperatures and blizzards.',
      significance: 'Showed India’s unmatched high-altitude endurance and airlift skill; a ceasefire has held since November 2003.',
      forces: 'Indian Army, Indian Air Force',
      reference: 'Indian Army & IAF Official Heritage Books'
    },
    {
      year: '1971',
      highlight: false,
      title: 'Indo-Pak War of 1971 (Vijay Diwas)',
      background: 'A major crisis and refugee emergency in East Pakistan led to full-scale war on 3 December 1971 on both Eastern and Western fronts.',
      context: 'India fought a fast, tightly coordinated tri-service war featuring INS Vikrant sea strikes, missile boat attacks (Operation Trident), IAF air superiority, and rapid ground advances.',
      significance: 'Ended in 13 days on 16 December 1971 with the surrender in Dhaka and the birth of Bangladesh.',
      forces: 'Indian Army, Indian Navy, Indian Air Force',
      reference: 'National War Memorial / MoD Official Records'
    },
    {
      year: '1965',
      highlight: false,
      title: 'Indo-Pak War of 1965',
      background: 'Border clashes in Rann of Kutch and infiltrations led to full-scale fighting in August–September 1965 across Kashmir and Punjab.',
      context: 'Witnessed major tank battles in the plains and intense air combat.',
      significance: 'Ended with a UN ceasefire on 23 September 1965 and the Tashkent Agreement in January 1966.',
      forces: 'Indian Army, Indian Air Force, Indian Navy',
      reference: 'MoD History Division'
    },
    {
      year: '1962',
      highlight: false,
      title: 'Sino-Indian War',
      background: 'Unresolved Himalayan border disputes erupted into fighting in October–November 1962 in Ladakh and NEFA (now Arunachal Pradesh).',
      context: 'Troops operated under extreme winter conditions with limited roads and supplies.',
      significance: 'Led India to modernize mountain divisions, road networks, and domestic arms factories.',
      forces: 'Indian Army, Indian Air Force (logistics)',
      reference: 'Public Parliamentary & MoD Historical Assessments'
    },
    {
      year: '1961',
      highlight: false,
      title: 'Operation Vijay (Liberation of Goa)',
      background: 'After years of stalled diplomatic talks over colonial enclaves, India conducted a swift tri-service operation in December 1961.',
      context: 'Completed in roughly 36 hours across land, air, and sea.',
      significance: 'Integrated Goa, Daman, and Diu into India.',
      forces: 'Indian Army, Indian Navy, Indian Air Force',
      reference: 'MEA / MoD Historical Archives'
    },
    {
      year: '1947–48',
      highlight: false,
      title: 'First Indo-Pak War (Jammu & Kashmir)',
      background: 'Following Partition and the accession of Jammu & Kashmir in October 1947, Indian troops flew into Srinagar to defend the valley.',
      context: 'Marked independent India’s first joint Army–Air Force campaign in snowbound mountain passes like Zoji La.',
      significance: 'Ended with a UN ceasefire on 1 January 1949, creating the Ceasefire Line (now Line of Control).',
      forces: 'Indian Army, Royal Indian Air Force',
      reference: 'MoD History Division'
    }
  ];

  const PEACEKEEPING = {
    summary: 'India is one of the largest and oldest contributors of peacekeepers, doctors, engineers, and observers to United Nations missions worldwide — serving since the 1950s.',
    highlights: [
      'Early missions in Korea, Egypt (UNEF I), and Congo (ONUC, 1960–64)',
      'Modern service in South Sudan (UNMISS), DR Congo (MONUSCO), and Lebanon',
      '2007 milestone: India sent the world’s first all-female Formed Police Unit to Liberia'
    ],
    note: 'Summarised from official UN Peacekeeping and Government of India public records.'
  };

  /**
   * Publicly Announced Upcoming Defence Projects (Confirmed vs Concept clearly marked)
   */
  const UPCOMING_PROJECTS = [
    {
      name: 'AMCA (5th-Gen Stealth Fighter)',
      org: 'ADA / DRDO / HAL',
      category: 'Fighter Aircraft',
      classification: 'CONFIRMED · APPROVED R&D',
      stage: 'Full-scale design & development (CCS-approved March 2024)',
      objective: 'Twin-engine Indian stealth fighter with internal weapon bays and smart sensor fusion.',
      timeline: 'Prototype rollout targeted late 2020s; induction projected in the 2030s.',
      source: 'PIB India (CCS Approval, March 2024)'
    },
    {
      name: 'Project 75(I) — AIP Submarines',
      org: 'Indian Navy / MoD',
      category: 'Submarines',
      classification: 'PROCUREMENT STAGE',
      stage: 'RFP evaluation & partner selection',
      objective: 'Build 6 modern diesel submarines in India with Air-Independent Propulsion (AIP) for longer underwater stays.',
      timeline: 'Subject to final contract signature and yard build schedule.',
      source: 'MoD Annual Reports'
    },
    {
      name: 'FRCV (Future Ready Combat Vehicle)',
      org: 'Indian Army / MoD',
      category: 'Main Battle Tank',
      classification: 'CONCEPT / AoN STAGE',
      stage: 'Acceptance of Necessity (AoN) & design definition',
      objective: 'Next-generation modular Indian tank meant to gradually replace ageing T-72 fleets.',
      timeline: 'Long-term phased programme.',
      source: 'DAC / MoD Public Releases'
    },
    {
      name: 'Project 17A (Nilgiri-class) Frigates',
      org: 'Indian Navy / MDL / GRSE',
      category: 'Frigates',
      classification: 'ACTIVE · UNDER CONSTRUCTION',
      stage: 'Sea trials & phased commissioning (7 stealth ships)',
      objective: 'Modern stealth warships with high Indian-made systems content.',
      timeline: 'Deliveries progressing across 2025–2027.',
      source: 'Indian Navy / MDL / GRSE Releases'
    },
    {
      name: 'ASW Shallow Water Craft (Arnala / Amini class)',
      org: 'Indian Navy / GRSE / CSL',
      category: 'Corvettes / Coastal Ships',
      classification: 'ACTIVE · COMMISSIONING',
      stage: 'INS Amini commissioned Dec 2026; more vessels under build',
      objective: 'Fast waterjet ships built to hunt submarines close to India’s coastline with >80% Indian content.',
      timeline: 'Ongoing phased commissioning.',
      source: 'PIB India (PRID 2351841, Dec 2026)'
    },
    {
      name: 'Project Kusha (Long-Range Air Defence)',
      org: 'DRDO',
      category: 'Air Defence',
      classification: 'ACTIVE R&D PROGRAM',
      stage: 'Early development & validation',
      objective: 'Home-built multi-layer long-range missile shield to protect skies at very long distances.',
      timeline: 'Official induction date not yet announced.',
      source: 'Public MoD / DRDO Statements'
    }
  ];

  /**
   * VERIFIED LATEST DEFENCE NEWS (2025–2026 Official Announcements)
   */
  const LATEST_NEWS = [
    {
      id: 'news-amini-2026',
      category: 'Navy Updates',
      date: '19 DEC 2026',
      title: 'Indian Navy Commissions INS Amini & DSC A22 at Visakhapatnam',
      excerpt: 'Built by GRSE Kolkata and TRSL, INS Amini (a shallow-water submarine hunter with high Indian content) and Diving Support Craft DSC A22 formally joined the Eastern Seaboard.',
      source: 'PIB India (PRID 2351841)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2351841',
      image: 'assets/images/equipment/kamorta.jpg'
    },
    {
      id: 'news-iaf-gaganyaan-2026',
      category: 'Air Force Updates',
      date: '16 DEC 2026',
      title: 'IAF & ISRO Successfully Test Gaganyaan Crew Module Recovery System',
      excerpt: 'Indian Air Force shared details on X (@IAF_MCC) of joint recovery parachute testing supporting India’s upcoming human spaceflight mission.',
      source: 'Indian Air Force (@IAF_MCC)',
      url: 'https://x.com/IAF_MCC',
      image: 'assets/images/equipment/netra.jpg'
    },
    {
      id: 'news-vijay-diwas-2026',
      category: 'Army Updates',
      date: '16 DEC 2026',
      title: '55th Vijay Diwas: Armed Forces Honour 1971 War Heroes',
      excerpt: 'On the 55th anniversary of the 1971 victory, the Indian Army (@adgpi), Navy, and Air Force paid tribute to the bravery and tri-service teamwork of 1971.',
      source: 'Indian Army (@adgpi)',
      url: 'https://x.com/adgpi',
      image: 'assets/images/t90.jpg'
    },
    {
      id: 'news-c130j-rescue-2026',
      category: 'Air Force Updates',
      date: '14 DEC 2026',
      title: 'IAF C-130J Airlifts Specialized Rescue Team to West Bengal',
      excerpt: 'Responding to an urgent emergency at Chinakuri Mine, an IAF C-130J Super Hercules flew a 24-member mine rescue team and oxygen gear from Nagpur to Durgapur.',
      source: 'Indian Air Force (@IAF_MCC)',
      url: 'https://x.com/IAF_MCC',
      image: 'assets/images/equipment/c130j.jpg'
    },
    {
      id: 'news-drdo-conf-2026',
      category: 'DRDO Developments',
      date: '30 NOV 2026',
      title: '42nd DRDO Directors’ Conference Pushes Faster Private-Sector R&D',
      excerpt: 'Addressing DRDO lab directors in New Delhi, the Defence Minister stressed faster testing, deeper private industry partnerships, and cutting-edge tech innovation.',
      source: 'PIB India (PRID 2343938)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2343938',
      image: 'assets/images/equipment/brahmos.jpg'
    },
    {
      id: 'news-tot-missile-2026',
      category: 'New Technology',
      date: '25 AUG 2026',
      title: 'MoD Approves Technology Transfer of DRDO Missile Systems to Indian Industry',
      excerpt: 'The Defence Ministry cleared technology transfer of multiple non-nuclear DRDO missile systems to Indian manufacturers to speed up domestic production.',
      source: 'PIB India (PRID 2303014)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2303014',
      image: 'assets/images/equipment/agni5.jpg'
    },
    {
      id: 'news-production-2026',
      category: 'Defence Deals',
      date: '17 JUN 2026',
      title: 'India’s Defence Production Hits ₹1.78 Lakh Crore in 2025–26',
      excerpt: 'According to PIB factsheets, capital defence spending grew more than 2.3× since 2014–15, reaching ₹2.19 lakh crore for FY 2026–27.',
      source: 'PIB India (PRID 2273854)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2273854',
      image: 'assets/images/equipment/k9vajra.jpg'
    },
    {
      id: 'news-cqb-2025',
      category: 'Army Updates',
      date: '30 DEC 2025',
      title: '₹2,770 Crore Contract Signed for Over 4.25 Lakh CQB Carbines',
      excerpt: 'The Ministry of Defence signed a major contract to equip both Indian Army and Indian Navy units with modern close-quarter battle carbines and accessories.',
      source: 'Ministry of Defence / PIB',
      url: 'https://www.pib.gov.in/newsite/pmreleases.aspx?mincode=33',
      image: 'assets/images/equipment/ak203.jpg'
    }
  ];

  function getById(id) {
    return EQUIPMENT.find((e) => e.id === id) || null;
  }

  function getGalleryItems() {
    return GALLERY_ORDER.map((id) => getById(id)).filter(Boolean);
  }

  function getManufacturers() {
    return Array.from(new Set(EQUIPMENT.map((e) => e.manufacturer))).sort();
  }

  function getYears() {
    return Array.from(new Set(EQUIPMENT.map((e) => e.yearIntroduced))).sort((a, b) => b - a);
  }

  function getCategories(service) {
    if (service && SERVICE_CATEGORIES[service]) {
      return SERVICE_CATEGORIES[service];
    }
    return Array.from(new Set(EQUIPMENT.map((e) => e.category))).sort();
  }

  return {
    OFFICIAL_SOCIALS,
    CATEGORY_META,
    SERVICE_CATEGORIES,
    GALLERY_ORDER,
    EQUIPMENT,
    HISTORY_TIMELINE,
    PEACEKEEPING,
    UPCOMING_PROJECTS,
    LATEST_NEWS,
    getById,
    getGalleryItems,
    getManufacturers,
    getYears,
    getCategories
  };
})();
