/**
 * BHARAT DEFENCE ARCHIVE — Centralized Data Layer
 * ------------------------------------------------------------------
 * All entries use publicly documented, factual reference information
 * from official Indian Ministry of Defence (MoD), Press Information
 * Bureau (PIB), DRDO, HAL, Indian Army, Indian Air Force, and Indian
 * Navy publications. Specifications may vary by block, variant, and
 * operational configuration.
 *
 * Architecture Note (Backend Readiness):
 * This file acts as the single client-side data store. To migrate to
 * a REST/GraphQL API or headless CMS later, replace window.BDA_DATA
 * consumers with async fetch() calls returning the same JSON schema.
 */

window.BDA_DATA = (function () {
  const SERVICE_CATEGORIES = {
    army: [
      'Tanks',
      'Armoured Vehicles',
      'Artillery Systems',
      'Small Arms',
      'Missile Systems',
      'Air Defence Systems',
      'Combat Engineering Equipment',
      'Surveillance & Reconnaissance Technology',
      'Communication Equipment',
      'Military Transport',
      'Drones & Unmanned Systems',
      'Protective Equipment'
    ],
    airforce: [
      'Fighter Aircraft',
      'Transport Aircraft',
      'Helicopters',
      'Training Aircraft',
      'Air Defence Systems',
      'Missiles',
      'Radar Systems',
      'UAVs & Drones',
      'Airborne Surveillance Systems'
    ],
    navy: [
      'Aircraft Carriers',
      'Destroyers',
      'Frigates',
      'Submarines',
      'Corvettes',
      'Naval Aircraft',
      'Naval Helicopters',
      'Naval Missiles',
      'Sonar & Radar Systems',
      'Naval Surveillance Technology'
    ]
  };

  /**
   * 10 Featured Systems displayed in the WebGL Curved Gallery Hub.
   * Each `id` resolves directly to `assets/images/<poster>.jpg`.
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

  const EQUIPMENT = [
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
      role: 'Single-engine, delta-wing, multirole light combat aircraft',
      image: 'assets/images/tejas.jpg',
      shortDesc: 'Indigenous delta-wing light combat aircraft developed by ADA and built by HAL for air defence and multirole strike.',
      capabilities: [
        'Tailless compound-delta airframe engineered for agility and low radar signature',
        'Quadruplex digital fly-by-wire flight control system',
        'Glass cockpit with helmet-mounted display and aerial refuelling capability (Mk1 FOC / Mk1A)',
        'Integrates indigenous Astra BVRAAM and air-to-ground precision munitions'
      ],
      specs: {
        'Crew': '1 (2 in trainer variant)',
        'Length': '13.2 m (approx.)',
        'Wingspan': '8.2 m (approx.)',
        'Powerplant': '1 × GE F404-GE-IN20 afterburning turbofan',
        'Max Speed': 'Mach 1.6 (publicly reported, variant-dependent)',
        'Hardpoints': '8 external pylons'
      },
      history: 'Initiated in the 1980s under the Aeronautical Development Agency (ADA) to replace ageing MiG-21 squadrons, the Tejas achieved Initial Operational Clearance in 2013 and entered IAF service with No. 45 Squadron ("Flying Daggers") in 2016.',
      related: ['su30mki', 'rafale', 'prachand'],
      sources: [
        'Hindustan Aeronautics Limited (HAL) — LCA Tejas Official Product Profile',
        'Ministry of Defence / PIB India — Induction & Mk1A Contract Releases'
      ]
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
      role: 'Twin-engine air superiority and heavy multirole fighter',
      image: 'assets/images/su30mki.jpg',
      shortDesc: 'Heavy twin-engine air superiority fighter customised for India with thrust-vectoring nozzles and licence-built by HAL.',
      capabilities: [
        'Two-dimensional thrust-vectoring turbofan engines with canard foreplanes for supermanoeuvrability',
        'Long-range endurance supported by mid-air refuelling probe',
        'Modified variants carry the air-launched BrahMos supersonic cruise missile',
        'Integrated Indian, Russian, French, and Israeli avionics suite'
      ],
      specs: {
        'Crew': '2 (pilot & weapon systems operator)',
        'Length': '21.9 m (approx.)',
        'Wingspan': '14.7 m (approx.)',
        'Powerplant': '2 × AL-31FP thrust-vectoring turbofans',
        'Max Speed': 'Mach 2.0 (at altitude, publicly reported)',
        'Hardpoints': '12 external stations'
      },
      history: 'Developed jointly by Sukhoi and HAL under an agreement signed in 1996, the Su-30MKI became the backbone of the IAF fighter fleet, with over 220 airframes licence-manufactured in Nashik, India.',
      related: ['rafale', 'tejas', 'akash'],
      sources: [
        'Indian Air Force — Official Fleet Overview',
        'HAL Nasik Division — Su-30MKI Licence Production Records'
      ]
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
      status: 'In Active Service (36 IAF aircraft)',
      role: 'Twin-engine omnirole combat aircraft',
      image: 'assets/images/rafale.jpg',
      shortDesc: 'Omnirole twin-engine delta-canard fighter equipped with AESA radar and India-specific enhancements.',
      capabilities: [
        'Active Electronically Scanned Array (RBE2) radar paired with SPECTRA electronic warfare suite',
        'India-specific enhancements (ISE) including cold-start high-altitude capability and helmet-mounted display',
        'Integrated long-range air-to-air and stand-off precision munitions',
        'Designed for simultaneous air defence, reconnaissance, and deep strike roles'
      ],
      specs: {
        'Crew': '1 (EH) / 2 (DH)',
        'Length': '15.27 m (approx.)',
        'Wingspan': '10.90 m (approx.)',
        'Powerplant': '2 × Safran M88 turbofans',
        'Max Speed': 'Mach 1.8 (at altitude, publicly reported)',
        'Hardpoints': '14 external stations'
      },
      history: 'Under a 2016 inter-governmental agreement with France, 36 Rafale fighters (28 single-seat EH and 8 twin-seat DH) were inducted into No. 17 Squadron ("Golden Arrows") at Ambala and No. 101 Squadron ("Falcons") at Hasimara.',
      related: ['su30mki', 'tejas', 'mirage2000'],
      sources: [
        'Ministry of Defence / PIB India — Rafale Induction Releases (2020–2022)',
        'Dassault Aviation — Public Technical Overview'
      ]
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
      role: 'Indigenous STOBAR aircraft carrier',
      image: 'assets/images/vikrant.jpg',
      shortDesc: "India's first domestically designed and constructed aircraft carrier, built by Cochin Shipyard Limited for blue-water power projection.",
      capabilities: [
        'Short Take-Off But Arrested Recovery (STOBAR) flight deck featuring a curved ski-jump',
        'Designed by the Indian Navy Warship Design Bureau (WDB) with ~76% indigenous content by public reports',
        'Embarked air wing includes fixed-wing fighters and multirole naval helicopters',
        'Equipped with integrated ship platform management and multi-layered air defence systems'
      ],
      specs: {
        'Displacement': '~45,000 tonnes (full load, approx.)',
        'Length': '262 m (approx.)',
        'Beam': '62 m (flight deck width, approx.)',
        'Propulsion': '4 × LM2500 gas turbines (COGAG)',
        'Max Speed': '28 knots (publicly reported)',
        'Air Wing': 'Approx. 30 aircraft (fighters & helicopters)'
      },
      history: 'Named after India’s pioneering carrier INS Vikrant (R11) of 1971 fame, the keel of IAC-1 was laid in 2009 and the vessel was commissioned into the Indian Navy on 2 September 2022 at Kochi.',
      related: ['vikramaditya', 'visakhapatnam', 'arihant'],
      sources: [
        'Indian Navy — Official INS Vikrant Commissioning Dossier (2022)',
        'PIB India — Cochin Shipyard / MoD Press Releases'
      ]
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
      role: 'Nuclear-powered ballistic missile submarine (SSBN)',
      image: 'assets/images/arihant.jpg',
      shortDesc: "Lead vessel of India's indigenous Arihant-class nuclear-powered ballistic missile submarines forming the sea leg of strategic deterrence.",
      capabilities: [
        'Nuclear-powered propulsion enabling extended submerged endurance',
        'Acoustic silencing measures and indigenous sonar suite',
        'Vertical launch silos designed for submarine-launched ballistic missiles (SLBMs)',
        'Operated under India’s declared nuclear command structure and credible minimum deterrence policy'
      ],
      specs: {
        'Displacement': '~6,000 tonnes (submerged, publicly reported)',
        'Length': '111 m (approx., public sources)',
        'Propulsion': '83 MW pressurized light-water reactor (publicly cited)',
        'Crew': 'Approx. 95 personnel (public estimates)',
        'Launch Tubes': '4 vertical launch tubes (publicly reported)'
      },
      history: 'Developed under the Advanced Technology Vessel (ATV) programme, INS Arihant was launched in 2009, commissioned in 2016, and completed its first publicly announced deterrence patrol in November 2018.',
      related: ['scorpene', 'vikrant', 'visakhapatnam'],
      sources: [
        'PIB India — Completion of First Deterrence Patrol (2018)',
        'Publicly available MoD Annual Reports & Parliamentary statements'
      ]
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
      role: 'Indigenous third-generation main battle tank',
      image: 'assets/images/arjun.jpg',
      shortDesc: 'Indigenous main battle tank engineered for desert mobility with composite Kanchan armour and a 120 mm rifled gun.',
      capabilities: [
        'Kanchan indigenous composite modular armour protection',
        '120 mm rifled main gun with stabilized fire control system and day/night thermal sights',
        'Hydro-pneumatic suspension providing high ride stability across desert dunes',
        'Mk1A variant adds 70+ publicly announced upgrades including enhanced situational awareness'
      ],
      specs: {
        'Crew': '4',
        'Weight': '58.5 t (Mk1) / ~68 t (Mk1A, publicly reported)',
        'Main Armament': '120 mm rifled tank gun',
        'Engine': '1,400 hp MTU diesel engine',
        'Max Road Speed': '67–70 km/h (Mk1, public sources)'
      },
      history: 'Designed by DRDO’s Combat Vehicles Research and Development Establishment (CVRDE) in Avadi and produced by Heavy Vehicles Factory (HVF), the Arjun Mk1 entered service in 2004; 118 Mk1A tanks were contracted in 2021.',
      related: ['t90', 'bmp2', 'atags'],
      sources: [
        'DRDO — CVRDE Arjun MBT Technical Overview',
        'Ministry of Defence — 2021 Arjun Mk1A Contract Press Release'
      ]
    },
    {
      id: 't90',
      code: 'T-90 BHISHMA',
      name: 'T-90S Bhishma',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Tanks',
      origin: 'Russia / India',
      manufacturer: 'Uralvagonzavod / AVNL (HVF Avadi)',
      yearIntroduced: 2001,
      status: 'In Active Service (Primary MBT)',
      role: 'Main battle tank (frontline armoured regiments)',
      image: 'assets/images/t90.jpg',
      shortDesc: 'Low-silhouette main battle tank equipped with reactive armour and licence-produced extensively in India as Bhishma.',
      capabilities: [
        'Compact low-profile welded/cast turret equipped with Kontakt-5 explosive reactive armour',
        '125 mm smoothbore main gun with automatic carousel loader',
        'Thermal imaging fire control system adapted for high-temperature desert operations',
        'Capable of launching barrel-fired anti-tank guided missiles'
      ],
      specs: {
        'Crew': '3 (autoloader)',
        'Weight': '~46.5 tonnes (approx.)',
        'Main Armament': '125 mm 2A46M smoothbore gun',
        'Engine': '1,000 hp V-92S2 diesel engine',
        'Max Road Speed': '60 km/h (approx., public sources)'
      },
      history: 'Acquired from Russia beginning in 2001 and rapidly transitioned into licence manufacture at Heavy Vehicles Factory (HVF), Avadi, the T-90S Bhishma forms the numerical backbone of Indian Army armoured regiments.',
      related: ['arjun', 'bmp2', 'pinaka'],
      sources: [
        'Ministry of Defence Annual Reports — Armoured Corps Modernisation',
        'Armoured Vehicles Nigam Limited (AVNL) Public Catalogue'
      ]
    },
    {
      id: 'prachand',
      code: 'PRACHAND LCH',
      name: 'HAL Prachand (LCH)',
      service: 'airforce',
      serviceLabel: 'IAF / Indian Army',
      category: 'Helicopters',
      origin: 'India',
      manufacturer: 'Hindustan Aeronautics Limited (HAL)',
      yearIntroduced: 2022,
      status: 'In Active Service',
      role: 'Indigenous multirole light combat helicopter',
      image: 'assets/images/prachand.jpg',
      shortDesc: 'Dedicated high-altitude light combat helicopter engineered specifically to operate across the Himalayan frontier.',
      capabilities: [
        'Tailored for high-altitude takeoff and landing in thin air (publicly documented operations at Siachen altitudes)',
        'Narrow tandem cockpit fuselage with reduced radar and infrared signature',
        'Crashworthy landing gear, armour plating, and integrated electronic warfare suite',
        'Armed with 20 mm turret cannon, unguided rockets, and guided missile hardpoints'
      ],
      specs: {
        'Crew': '2 (tandem pilot & co-pilot/gunner)',
        'Max Takeoff Weight': '5.8 tonnes (approx.)',
        'Powerplant': '2 × HAL/Safran Shakti turboshaft engines',
        'Service Ceiling': '6,500 m / ~21,300 ft (publicly reported)',
        'Max Speed': '268 km/h (approx.)'
      },
      history: 'Conceived following operational lessons during the 1999 Kargil conflict regarding the need for an agile high-altitude attack helicopter, the LCH was formally inducted as "Prachand" in October 2022 at Jodhpur.',
      related: ['apache', 'tejas', 'akash'],
      sources: [
        'HAL — Light Combat Helicopter (LCH) Official Specifications',
        'PIB India — Induction of Prachand into IAF No. 143 HU (2022)'
      ]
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
      status: 'In Active Service (Exported)',
      role: 'Medium-range mobile surface-to-air missile system',
      image: 'assets/images/akash.jpg',
      shortDesc: 'Indigenous mobile medium-range SAM system integrating Rajendra phased-array radar to track and engage multiple aerial threats.',
      capabilities: [
        'Solid-fuel integral ramjet propulsion maintaining sustained flight speed',
        'Paired with Rajendra 3D passive phased-array radar for multi-target tracking',
        'All-terrain tracked (Army) and wheeled (IAF) mobility configurations',
        'Open architecture integrated within India’s automated air defence networks'
      ],
      specs: {
        'Guidance': 'Command guidance (active seeker in Akash-NG development)',
        'Engaged Range': '~25–30 km (publicly reported, Mk1/Prime)',
        'Propulsion': 'Integrated ramjet rocket motor',
        'Max Speed': 'Mach 2.5 (approx., public sources)',
        'Primary Radar': 'Rajendra 3D Phased Array'
      },
      history: 'Developed under India’s Integrated Guided Missile Development Programme (IGMDP) initiated in 1983, Akash entered IAF and Indian Army service starting in 2009–2015 and became a major indigenous defence export platform.',
      related: ['pinaka', 'atags', 'su30mki'],
      sources: [
        'DRDO — Akash Weapon System Official Fact Sheet',
        'Bharat Electronics Limited (BEL) & BDL Public Product Sheets'
      ]
    },
    {
      id: 'pinaka',
      code: 'PINAKA MBRL',
      name: 'Pinaka Multi-Barrel Rocket System',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Artillery Systems',
      origin: 'India',
      manufacturer: 'DRDO (ARDE) / Indian Ordnance & Private Industry',
      yearIntroduced: 1998,
      status: 'In Active Service (Guided variants inducted)',
      role: 'Indigenous 214 mm multi-barrel rocket launcher artillery',
      image: 'assets/images/pinaka.jpg',
      shortDesc: 'Rapid-salvo 214 mm artillery rocket system providing high-volume mobile indirect fire support across plains and high altitudes.',
      capabilities: [
        'Fires a salvo of 12 rockets in approximately 44 seconds',
        'Shoot-and-scoot mobility mounted on high-mobility 8×8 truck chassis',
        'Evolved from Mk1 unguided rockets to Enhanced Range and Guided Pinaka variants',
        'Jointly produced by public and private sector Indian defence firms'
      ],
      specs: {
        'Calibre': '214 mm',
        'Tubes per Launcher': '12 (2 × 6-tube pods)',
        'Salvo Time': '~44 seconds (publicly documented)',
        'Range': '~38–40 km (Mk1); higher in ER / Guided variants',
        'Platform': '8×8 high-mobility truck chassis'
      },
      history: 'Developed by DRDO’s Armament Research and Development Establishment (ARDE) in Pune, Pinaka saw notable early operational deployment during the 1999 Kargil conflict before expanding into multiple regiments. Poster image adapted from DRDO/PIB Pokhran test photo (GODL-India).',
      related: ['atags', 'akash', 'arjun'],
      sources: [
        'DRDO — ARDE Pinaka Multi-Barrel Rocket System Overview',
        'PIB India — Guided Pinaka Test & Procurement Releases'
      ]
    },
    // Additional publicly documented systems powering full Army / IAF / Navy archives & filters
    {
      id: 'bmp2',
      code: 'BMP-2 SARATH',
      name: 'BMP-2 "Sarath" ICV',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Armoured Vehicles',
      origin: 'Soviet Union / India',
      manufacturer: 'Ordnance Factory Medak (AVNL)',
      yearIntroduced: 1987,
      status: 'In Active Service',
      role: 'Amphibious infantry combat vehicle',
      image: 'assets/images/t90.jpg',
      shortDesc: 'Tracked amphibious infantry combat vehicle licence-manufactured in large numbers by Ordnance Factory Medak.',
      capabilities: [
        'Fully amphibious design propelled by tracks in water crossings',
        '30 mm Shipunov autocannon with coaxial machine gun and ATGM launcher',
        'Carries an infantry squad into mechanised combined-arms engagements'
      ],
      specs: {
        'Crew': '3 + 7 infantry troops',
        'Weight': '~14.3 tonnes',
        'Main Armament': '30 mm 2A42 autocannon',
        'Amphibious Speed': '~7 km/h in water'
      },
      history: 'Licence-built at Medak since 1987 as Sarath ("Chariot"), the BMP-2 forms the core of Indian Army Mechanised Infantry battalions.',
      related: ['arjun', 't90', 'pinaka'],
      sources: ['AVNL / Ordnance Factory Medak Public Records', 'MoD Annual Reports']
    },
    {
      id: 'atags',
      code: 'ATAGS',
      name: 'ATAGS (155 mm Towed Howitzer)',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Artillery Systems',
      origin: 'India',
      manufacturer: 'DRDO / Kalyani Group / Tata',
      yearIntroduced: 2024,
      status: 'Trials Completed / Procurement Approved',
      role: '155 mm / 52-calibre towed artillery howitzer',
      image: 'assets/images/pinaka.jpg',
      shortDesc: 'Indigenous heavy 155 mm / 52-calibre towed howitzer designed for long-range high-altitude artillery firepower.',
      capabilities: [
        'Electric-drive system replacing legacy hydraulic mechanisms',
        'High-capacity breech chamber for extended publicly reported firing range',
        'All-weather day/night fire control with inertial navigation'
      ],
      specs: {
        'Calibre': '155 mm / 52-calibre',
        'Range': '45–48 km (publicly demonstrated, ammo-dependent)',
        'Weight': '~18 tonnes (approx.)',
        'Crew': '6–8'
      },
      history: 'Developed by DRDO in partnership with Indian private-sector engineering firms to modernise the Indian Army’s Regiment of Artillery.',
      related: ['pinaka', 'arjun', 'akash'],
      sources: ['DRDO — ATAGS Project Overview', 'PIB India Press Releases']
    },
    {
      id: 'insas',
      code: 'INSAS 5.56',
      name: 'INSAS 5.56 mm Rifle',
      service: 'army',
      serviceLabel: 'Indian Army',
      category: 'Small Arms',
      origin: 'India',
      manufacturer: 'ARDE / Ordnance Factories Board (AWEIL)',
      yearIntroduced: 1998,
      status: 'Active / Phased Replacement',
      role: 'Standard infantry assault rifle',
      image: 'assets/images/arjun.jpg',
      shortDesc: 'Indian Small Arms System 5.56×45 mm gas-operated rifle family introduced in the late 1990s.',
      capabilities: [
        'Gas-operated selective-fire rifle (semi-automatic and 3-round burst)',
        'Lightweight polymer furniture with translucent 20-round magazine',
        'Served in high-altitude, desert, and jungle deployments across three decades'
      ],
      specs: {
        'Cartridge': '5.56×45 mm NATO',
        'Action': 'Gas-operated, rotating bolt',
        'Weight': '~4.15 kg (unloaded, approx.)',
        'Magazine': '20-round detachable box'
      },
      history: 'Developed by ARDE Pune and manufactured at Rifle Factory Ishapore and Small Arms Factory Kanpur, INSAS saw extensive service including during the 1999 Kargil War.',
      related: ['bmp2', 't90', 'arjun'],
      sources: ['Advanced Weapons & Equipment India Ltd (AWEIL) Archives', 'Public MoD Records']
    },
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
      status: 'In Active Service (Upgraded to 2000I/TI)',
      role: 'Multirole delta-wing fighter aircraft',
      image: 'assets/images/tejas.jpg',
      shortDesc: 'Proven single-engine delta-wing fighter operated by the IAF as "Vajra" and upgraded with modern avionics.',
      capabilities: [
        'Upgraded glass cockpit, RDY-2 multi-mode radar, and modern EW suite',
        'Precision-guided munition delivery proven in high-altitude environments',
        'High instantaneous turn rate characteristic of fly-by-wire delta wings'
      ],
      specs: {
        'Crew': '1 (2000H/I) / 2 (2000TH/TI)',
        'Length': '14.36 m (approx.)',
        'Powerplant': '1 × SNECMA M53-P2 turbofan',
        'Max Speed': 'Mach 2.2 (at altitude, publicly reported)'
      },
      history: 'Inducted starting in 1985, Mirage 2000 squadrons played a notable role in high-altitude precision strikes during the 1999 Kargil War.',
      related: ['rafale', 'tejas', 'su30mki'],
      sources: ['Indian Air Force — Heritage & Fleet Records', 'PIB India']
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
      role: 'Heavy strategic airlifter',
      image: 'assets/images/su30mki.jpg',
      shortDesc: 'Heavy strategic transport aircraft operated by No. 81 Squadron ("Skylords") for rapid logistics and humanitarian relief.',
      capabilities: [
        'Capable of hauling oversized military cargo, tanks, and helicopters across continents',
        'Short-field landing performance on semi-prepared and high-altitude airstrips',
        'Widely deployed for Disaster Relief (HADR) and evacuation missions globally'
      ],
      specs: {
        'Crew': '3 (2 pilots, 1 loadmaster)',
        'Max Payload': '~77.5 tonnes (approx.)',
        'Powerplant': '4 × Pratt & Whitney F117-PW-100 turbofans',
        'Length': '53.0 m (approx.)'
      },
      history: 'Eleven C-17s were inducted starting in 2013, significantly strengthening the IAF’s strategic airlift and humanitarian response reach.',
      related: ['c130j', 'prachand', 'su30mki'],
      sources: ['Indian Air Force — Transport Fleet Overview', 'PIB India']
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
      role: 'Tactical transport & special operations aircraft',
      image: 'assets/images/rafale.jpg',
      shortDesc: 'Stretched four-engine turboprop airlifter engineered for tactical airlift and austere high-altitude landing grounds.',
      capabilities: [
        'Proven night-vision landing operations at high-altitude advanced landing grounds (e.g., Daulat Beg Oldi)',
        'Pressurised cargo bay configurable for troops, medical evacuation, or relief supplies',
        'Modern digital avionics and enhanced turboprop efficiency'
      ],
      specs: {
        'Crew': '3',
        'Max Payload': '~19–20 tonnes (approx.)',
        'Powerplant': '4 × Rolls-Royce AE 2100D3 turboprops',
        'Length': '34.4 m (C-130J-30)'
      },
      history: 'Inducted beginning in 2011 with No. 77 Squadron ("Veiled Vipers") at Hindon, and later expanded with a second squadron at Panagarh.',
      related: ['c17', 'prachand', 'mirage2000'],
      sources: ['Indian Air Force — Press Releases', 'MoD Annual Reports']
    },
    {
      id: 'apache',
      code: 'AH-64E APACHE',
      name: 'Boeing AH-64E Apache Guardian',
      service: 'airforce',
      serviceLabel: 'IAF / Indian Army',
      category: 'Helicopters',
      origin: 'United States',
      manufacturer: 'Boeing (aerostructures co-built in Hyderabad)',
      yearIntroduced: 2019,
      status: 'In Active Service',
      role: 'Heavy tandem-seat attack helicopter',
      image: 'assets/images/prachand.jpg',
      shortDesc: 'All-weather heavy attack helicopter featuring Longbow millimetre-wave radar and advanced electro-optical sensors.',
      capabilities: [
        'Mast-mounted AN/APG-78 Longbow radar (selected airframes) for target detection',
        '30 mm M230 chain gun linked to helmet-mounted sight',
        'Fuselages manufactured in India via Tata Boeing Aerospace Limited (Hyderabad)'
      ],
      specs: {
        'Crew': '2 (tandem)',
        'Powerplant': '2 × GE T700-GE-701D turboshafts',
        'Max Takeoff Weight': '~10.4 tonnes (approx.)',
        'Primary Gun': '30 mm M230 Chain Gun'
      },
      history: 'The IAF completed induction of 22 AH-64E Apache helicopters in 2020, followed by an Indian Army order for 6 additional airframes.',
      related: ['prachand', 'c17', 'akash'],
      sources: ['PIB India — IAF Apache Induction', 'Tata Boeing Aerospace Public Releases']
    },
    {
      id: 'vikramaditya',
      code: 'INS VIKRAMADITYA',
      name: 'INS Vikramaditya',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Aircraft Carriers',
      origin: 'Russia / India (refit)',
      manufacturer: 'Sevmash (rebuilt from Project 11430)',
      yearIntroduced: 2013,
      status: 'In Active Service',
      role: 'STOBAR aircraft carrier',
      image: 'assets/images/vikrant.jpg',
      shortDesc: 'Modified Kiev-class flagship carrier extensively rebuilt with a ski-jump flight deck and modern naval aviation systems.',
      capabilities: [
        '14.3° ski-jump deck with three arrestor wires for fixed-wing naval fighter operations',
        'Dual-carrier operational pairing alongside indigenous INS Vikrant',
        'Long-range radar, communications, and command-and-control suite'
      ],
      specs: {
        'Displacement': '~45,400 tonnes (full load, approx.)',
        'Length': '284 m (approx.)',
        'Propulsion': '8 turbo-pressurised boilers, 4 steam turbines',
        'Max Speed': '~30 knots (publicly reported)'
      },
      history: 'Extensively refurbished at Sevmash shipyard and commissioned into the Indian Navy on 16 November 2013, based at INS Kadamba, Karwar.',
      related: ['vikrant', 'visakhapatnam', 'kolkata'],
      sources: ['Indian Navy — Official Ship Profile', 'MoD Press Releases']
    },
    {
      id: 'visakhapatnam',
      code: 'INS VISAKHAPATNAM',
      name: 'INS Visakhapatnam (Project 15B)',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Destroyers',
      origin: 'India',
      manufacturer: 'Mazagon Dock Shipbuilders Limited (MDL)',
      yearIntroduced: 2021,
      status: 'In Active Service',
      role: 'Guided-missile stealth destroyer',
      image: 'assets/images/vikrant.jpg',
      shortDesc: 'Lead ship of the Project 15B class of indigenous guided-missile stealth destroyers built by MDL Mumbai.',
      capabilities: [
        'Enhanced stealth shaping with flush deck, radar-absorbent surfaces, and reduced acoustic signature',
        'Vertical launch cells for surface-to-air and supersonic cruise missiles',
        'Integrated anti-submarine warfare suite with torpedo tubes and helicopter deck'
      ],
      specs: {
        'Displacement': '~7,400 tonnes (full load)',
        'Length': '163 m',
        'Beam': '17.4 m',
        'Propulsion': 'COGAG (4 × gas turbines)',
        'Max Speed': '>30 knots (publicly reported)'
      },
      history: 'Commissioned on 21 November 2021, the Visakhapatnam-class builds upon the Kolkata-class (Project 15A) with modernised automation and indigenous content.',
      related: ['kolkata', 'vikrant', 'arihant'],
      sources: ['Indian Navy — Project 15B Commissioning Release', 'MDL Public Fact Sheet']
    },
    {
      id: 'kolkata',
      code: 'INS KOLKATA',
      name: 'INS Kolkata (Project 15A)',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Destroyers',
      origin: 'India',
      manufacturer: 'Mazagon Dock Shipbuilders Limited (MDL)',
      yearIntroduced: 2014,
      status: 'In Active Service',
      role: 'Guided-missile stealth destroyer',
      image: 'assets/images/vikrant.jpg',
      shortDesc: 'Lead vessel of three Project 15A stealth destroyers forming a mainstay of India’s blue-water surface combatant force.',
      capabilities: [
        'EL/M-2248 MF-STAR multi-function AESA naval radar',
        'Area air defence paired with long-range surface strike capability',
        'Twin hangar deck capable of operating two multirole maritime helicopters'
      ],
      specs: {
        'Displacement': '~7,500 tonnes (full load)',
        'Length': '163 m',
        'Propulsion': 'COGAG (4 × DT-59 gas turbines)',
        'Max Speed': '>30 knots (approx.)'
      },
      history: 'Commissioned on 16 August 2014, followed by sister ships INS Kochi (2015) and INS Chennai (2016).',
      related: ['visakhapatnam', 'vikrant', 'p8i'],
      sources: ['Indian Navy — Kolkata-class Official Profile', 'PIB India']
    },
    {
      id: 'scorpene',
      code: 'KALVARI CLASS',
      name: 'Kalvari (Scorpène) Class Submarine',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Submarines',
      origin: 'France / India',
      manufacturer: 'Naval Group / Mazagon Dock (MDL)',
      yearIntroduced: 2017,
      status: 'In Active Service (6 vessels)',
      role: 'Diesel-electric conventional attack submarine',
      image: 'assets/images/arihant.jpg',
      shortDesc: 'Six indigenous-built conventional attack submarines constructed by Mazagon Dock under Project 75 with French technology transfer.',
      capabilities: [
        'Superior acoustic stealth designed for coastal and blue-water patrol',
        'Equipped for anti-surface, anti-submarine, intelligence gathering, and mine-laying roles',
        'All six vessels (Kalvari, Khanderi, Karanj, Vela, Vagir, Vagsheer) built in Mumbai'
      ],
      specs: {
        'Displacement': '~1,775 tonnes (submerged, approx.)',
        'Length': '67.5 m (approx.)',
        'Propulsion': 'Diesel-electric',
        'Crew': '~35–44 personnel'
      },
      history: 'Project 75 launched six Scorpène-design submarines built by MDL in collaboration with Naval Group, beginning with INS Kalvari (2017) through INS Vagsheer.',
      related: ['arihant', 'p8i', 'visakhapatnam'],
      sources: ['Indian Navy — Project 75 Press Releases', 'Mazagon Dock Shipbuilders']
    },
    {
      id: 'p8i',
      code: 'P-8I POSEIDON',
      name: 'Boeing P-8I Neptune (Poseidon)',
      service: 'navy',
      serviceLabel: 'Indian Navy',
      category: 'Naval Aircraft',
      origin: 'United States',
      manufacturer: 'Boeing',
      yearIntroduced: 2013,
      status: 'In Active Service (12 aircraft)',
      role: 'Long-range maritime patrol & ASW aircraft',
      image: 'assets/images/su30mki.jpg',
      shortDesc: 'Indian Navy maritime reconnaissance and anti-submarine warfare aircraft patrolling the Indian Ocean Region.',
      capabilities: [
        'Multi-mode surface search radar including an India-specific aft radar for 360° coverage',
        'Magnetic anomaly detector (MAD) and sonobuoy deployment suite for ASW',
        'Long endurance supporting search-and-rescue and maritime domain awareness'
      ],
      specs: {
        'Crew': '9 (2 flight crew, 7 mission crew)',
        'Powerplant': '2 × CFM56-7B turbofans',
        'Length': '39.47 m',
        'Wingspan': '37.64 m'
      },
      history: 'India was the first international customer for the P-8 variant; twelve aircraft serve across INAS 312 (INS Rajali) and INAS 316 (INS Hansa).',
      related: ['arihant', 'scorpene', 'vikrant'],
      sources: ['Indian Navy — Naval Aviation Public Releases', 'PIB India']
    }
  ];

  const HISTORY_TIMELINE = [
    {
      year: '1947–48',
      title: 'First Indo-Pak War (Jammu & Kashmir)',
      background: 'Following the Partition of India and the accession of the princely state of Jammu and Kashmir to India in October 1947, Indian Armed Forces were airlifted into Srinagar to halt tribal raiders and regular forces.',
      context: 'Marked the newly independent Indian Army and Royal Indian Air Force’s first major joint campaign across high-altitude mountain passes including Zoji La and Poonch.',
      significance: 'Concluded with a UN-brokered ceasefire effective 1 January 1949, establishing the Ceasefire Line (later renamed the Line of Control).',
      forces: 'Indian Army, Royal Indian Air Force',
      reference: 'Ministry of Defence (History Division) — Official Narrative of 1947–48 Operations'
    },
    {
      year: '1961',
      title: 'Operation Vijay (Liberation of Goa)',
      background: 'After years of diplomatic negotiations with Portugal over the colonial enclaves of Goa, Daman, and Diu reached an impasse, the Government of India authorised a tri-service operation in December 1961.',
      context: 'Conducted over roughly 36 hours (18–19 December 1961) with coordinated land, air, and naval columns.',
      significance: 'Resulted in the integration of Goa, Daman, and Diu into the Republic of India.',
      forces: 'Indian Army, Indian Navy, Indian Air Force',
      reference: 'MEA / MoD India Historical Archives (1961)'
    },
    {
      year: '1962',
      title: 'Sino-Indian War',
      background: 'Longstanding boundary disagreements along the Himalayan frontier escalated into large-scale armed clashes in October–November 1962 across Aksai Chin (Ladakh) and NEFA (modern Arunachal Pradesh).',
      context: 'Indian forces fought under extreme winter conditions and severe logistical limitations in high-altitude terrain.',
      significance: 'Prompted a comprehensive reassessment of Indian defence planning, mountain warfare doctrine, logistics infrastructure, and domestic defence production.',
      forces: 'Indian Army, Indian Air Force (transport/logistics)',
      reference: 'Public parliamentary records & MoD historical assessments'
    },
    {
      year: '1965',
      title: 'Indo-Pak War of 1965',
      background: 'Following skirmishes in the Rann of Kutch and cross-border infiltrations under Operation Gibraltar, full-scale hostilities erupted in August–September 1965 across Jammu & Kashmir and the Punjab sector.',
      context: 'Featured large armoured engagements in the plains alongside air-to-air operations between Indian and Pakistani squadrons.',
      significance: 'Ended with a UN-mandated ceasefire on 23 September 1965 and the subsequent Tashkent Agreement of January 1966.',
      forces: 'Indian Army, Indian Air Force, Indian Navy',
      reference: 'MoD History Division — 1965 Conflict Records'
    },
    {
      year: '1971',
      title: 'Indo-Pak War of 1971',
      background: 'Political crisis and humanitarian emergency in East Pakistan led to millions of refugees entering India; full-scale war broke out on 3 December 1971 on both Eastern and Western fronts.',
      context: 'Marked a textbook tri-service campaign including Indian Navy carrier aviation (INS Vikrant) and missile-boat operations (Operation Trident/Python), IAF air superiority, and rapid combined-arms advances.',
      significance: 'Culminated in the surrender of Pakistani forces in Dhaka on 16 December 1971 (commemorated as Vijay Diwas) and the emergence of independent Bangladesh.',
      forces: 'Indian Army, Indian Navy, Indian Air Force',
      reference: 'National War Memorial / MoD Official 1971 Commemorative Records'
    },
    {
      year: '1984',
      title: 'Operation Meghdoot (Siachen Glacier)',
      background: 'Unclear delineation of the line beyond map grid point NJ9842 led India to pre-emptively secure strategic passes on the Saltoro Ridge overlooking the Siachen Glacier in April 1984.',
      context: 'Troops were airlifted by the IAF onto the world’s highest battlefield, enduring extreme sub-zero temperatures and avalanches.',
      significance: 'Demonstrated sustained Indian high-altitude logistics, aviation, and winter-warfare capability; a ceasefire has held since November 2003.',
      forces: 'Indian Army, Indian Air Force',
      reference: 'Indian Army & IAF Official Heritage Publications'
    },
    {
      year: '1999',
      title: 'Kargil War (Operation Vijay / Safed Sagar)',
      background: 'In May 1999, intrusions were detected along high-altitude ridges overlooking National Highway 1D in the Kargil–Dras–Batalik sectors of Jammu & Kashmir.',
      context: 'Indian Army executed arduous uphill assaults (Operation Vijay) supported by high-altitude precision air strikes under Operation Safed Sagar.',
      significance: 'All intruded peaks were cleared by 26 July 1999 (observed annually as Kargil Vijay Diwas), accelerating reforms in joint surveillance, precision weapons, and border management.',
      forces: 'Indian Army, Indian Air Force',
      reference: 'Kargil Review Committee Report (publicly tabled, 2000) & MoD Archives'
    }
  ];

  const PEACEKEEPING = {
    summary: 'India is among the largest and longest-serving contributors of troops, medical units, engineers, and military observers to United Nations peacekeeping missions worldwide, beginning with the 1950s Korea and Suez deployments.',
    highlights: [
      'UNEF I (Egypt/Sinai) & ONUC (Congo, 1960–64)',
      'UNAMSIL (Sierra Leone) & UNMEE (Ethiopia–Eritrea)',
      'MONUSCO (Democratic Republic of the Congo) & UNMISS (South Sudan)',
      'Historic 2007 deployment of the world’s first all-female Formed Police Unit (Liberia)'
    ],
    note: 'Historical facts are summarised from United Nations Peacekeeping public records and Ministry of External Affairs / MoD publications.'
  };

  const UPCOMING_PROJECTS = [
    {
      name: 'AMCA (Advanced Medium Combat Aircraft)',
      org: 'ADA / DRDO / HAL',
      category: '5th-Generation Fighter Aircraft',
      classification: 'CONFIRMED / APPROVED R&D',
      stage: 'Full-Scale Engineering Development (CCS-approved March 2024)',
      objective: 'Indigenous twin-engine stealth medium-weight fighter featuring internal weapon bays, diverterless supersonic inlets, and sensor fusion.',
      timeline: 'Prototype rollout and first flight officially targeted for late 2020s; induction projected in the 2030s.',
      source: 'PIB India — Cabinet Committee on Security Approval Release (March 2024)'
    },
    {
      name: 'Project 75(I) — Conventional AIP Submarines',
      org: 'Indian Navy / MoD (Strategic Partnership Model)',
      category: 'Submarines',
      classification: 'PROCUREMENT / EVALUATION STAGE',
      stage: 'Technical Evaluation & RFP Review',
      objective: 'Construction in India of six next-generation conventional submarines incorporating Air-Independent Propulsion (AIP) for extended submerged endurance.',
      timeline: 'Timeline subject to final contract signature and shipyard construction schedule.',
      source: 'Ministry of Defence Annual Reports & Public RFP Notices'
    },
    {
      name: 'FRCV (Future Ready Combat Vehicle)',
      org: 'Indian Army / MoD',
      category: 'Main Battle Tank',
      classification: 'CONCEPT / AoN STAGE',
      stage: 'Acceptance of Necessity (AoN) / Design Definition',
      objective: 'Next-generation modular armoured fighting vehicle intended over time to succeed ageing T-72 fleets with enhanced protection, sensors, and mobility.',
      timeline: 'Long-term phased programme; exact induction schedule subject to trials and contracting.',
      source: 'DAC / MoD Public Press Releases'
    },
    {
      name: 'Next-Generation Artillery & ATAGS Modernisation',
      org: 'DRDO / Indian Army / Domestic Industry',
      category: 'Artillery Systems',
      classification: 'CONFIRMED / ACTIVE PROGRAM',
      stage: 'Field Trials Completed / Procurement Progressing',
      objective: 'Standardising 155 mm / 52-calibre indigenous towed, mounted, and tracked artillery platforms to expand reach and mobility.',
      timeline: 'Phased induction aligned with MoD capital acquisition approvals.',
      source: 'MoD / PIB India Press Releases'
    },
    {
      name: 'Project 17A (Nilgiri-class) Stealth Frigates',
      org: 'Indian Navy / MDL / GRSE',
      category: 'Frigates',
      classification: 'CONFIRMED / UNDER CONSTRUCTION',
      stage: 'Sea Trials & Fitting Out (7 vessels)',
      objective: 'Seven advanced stealth guided-missile frigates incorporating integrated construction techniques and high indigenous systems share.',
      timeline: 'Phased commissioning underway across mid-2020s.',
      source: 'Indian Navy & MDL / GRSE Public Launch Releases'
    },
    {
      name: 'Indigenous Long-Range Air Defence (Project Kusha)',
      org: 'DRDO',
      category: 'Air Defence Systems',
      classification: 'ACTIVE R&D PROGRAM',
      stage: 'Early Development & Design Validation',
      objective: 'Layered indigenous long-range surface-to-air missile defence system under development to detect and intercept aerial threats at extended distances.',
      timeline: 'No finalized operational induction date officially confirmed publicly.',
      source: 'Public MoD / DRDO Statements'
    }
  ];

  /**
   * DEMO SAMPLE NEWS ENTRIES
   * Explicitly labelled to uphold editorial integrity — no fabricated real-world breaking news.
   * Replace with live News API / CMS endpoint when integrating a backend.
   */
  const NEWS_SAMPLES = [
    {
      id: 'sample-01',
      category: 'DRDO Developments',
      isSample: true,
      date: 'SAMPLE · Q4 2026 TEMPLATE',
      title: '[Demo Entry] Indigenous Sensor & Radar Testing Milestone Template',
      excerpt: 'Placeholder editorial card demonstrating how verified DRDO flight-test and sensor integration press releases render inside the Bharat Defence Archive news feed.',
      source: 'Source Placeholder — PIB Defence / DRDO',
      image: 'assets/images/akash.jpg'
    },
    {
      id: 'sample-02',
      category: 'Air Force Updates',
      isSample: true,
      date: 'SAMPLE · Q4 2026 TEMPLATE',
      title: '[Demo Entry] Fighter Squadron Induction & Upgrade Progress Brief',
      excerpt: 'Demonstrates structured IAF fleet reporting covering airframe deliveries, avionics blocks, and publicly verified station assignments.',
      source: 'Source Placeholder — Indian Air Force Media Cell',
      image: 'assets/images/tejas.jpg'
    },
    {
      id: 'sample-03',
      category: 'Navy Updates',
      isSample: true,
      date: 'SAMPLE · Q4 2026 TEMPLATE',
      title: '[Demo Entry] Surface Combatant Sea Trials & Shipyard Launch Update',
      excerpt: 'Structured layout for shipyard commissioning announcements, sea trial summaries, and indigenous content disclosures.',
      source: 'Source Placeholder — Indian Navy Spokesperson',
      image: 'assets/images/vikrant.jpg'
    },
    {
      id: 'sample-04',
      category: 'Army Updates',
      isSample: true,
      date: 'SAMPLE · Q4 2026 TEMPLATE',
      title: '[Demo Entry] Artillery & Armoured Mobility Field Evaluation Note',
      excerpt: 'Template slot for official Indian Army summer/winter user trial summaries and mechanised modernisation notices.',
      source: 'Source Placeholder — ADGPI / MoD India',
      image: 'assets/images/arjun.jpg'
    },
    {
      id: 'sample-05',
      category: 'Defence Deals',
      isSample: true,
      date: 'SAMPLE · Q4 2026 TEMPLATE',
      title: '[Demo Entry] Capital Acquisition Council (DAC) AoN Summary Slot',
      excerpt: 'Designed for factual summaries of publicly announced DAC Acceptances of Necessity and indigenisation milestones.',
      source: 'Source Placeholder — Ministry of Defence / PIB',
      image: 'assets/images/rafale.jpg'
    },
    {
      id: 'sample-06',
      category: 'New Technology',
      isSample: true,
      date: 'SAMPLE · Q4 2026 TEMPLATE',
      title: '[Demo Entry] Autonomous Systems & Electronic Warfare Brief',
      excerpt: 'Backend-ready slot highlighting publicly released iDEX innovations, UAV milestones, and resilient military communications.',
      source: 'Source Placeholder — iDEX / DIO Official Portal',
      image: 'assets/images/prachand.jpg'
    }
  ];

  function getById(id) {
    return EQUIPMENT.find((e) => e.id === id) || null;
  }

  function getGalleryItems() {
    return GALLERY_ORDER.map((id) => getById(id)).filter(Boolean);
  }

  function getManufacturers() {
    const set = new Set();
    EQUIPMENT.forEach((e) => set.add(e.manufacturer));
    return Array.from(set).sort();
  }

  function getYears() {
    return Array.from(new Set(EQUIPMENT.map((e) => e.yearIntroduced))).sort((a, b) => b - a);
  }

  function getCategories(service) {
    if (service && SERVICE_CATEGORIES[service]) {
      return SERVICE_CATEGORIES[service];
    }
    const set = new Set();
    EQUIPMENT.forEach((e) => set.add(e.category));
    return Array.from(set).sort();
  }

  return {
    SERVICE_CATEGORIES,
    GALLERY_ORDER,
    EQUIPMENT,
    HISTORY_TIMELINE,
    PEACEKEEPING,
    UPCOMING_PROJECTS,
    NEWS_SAMPLES,
    getById,
    getGalleryItems,
    getManufacturers,
    getYears,
    getCategories
  };
})();
