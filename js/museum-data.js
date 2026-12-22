/**
 * BHARAT DEFENCE ARCHIVE — Educational Museum Data Layer (Non-Operational)
 * ------------------------------------------------------------------------
 * All entries reflect publicly documented educational, historical, scientific,
 * and institutional information from official Indian sources (MoD, PIB, DRDO,
 * ISRO, HAL, Indian Army, Indian Air Force, Indian Navy, UN Peacekeeping).
 *
 * Editorial Policy:
 * - Zero weapon catalogues, weapon comparisons, range/performance tables,
 *   tactical procedures, or operational instructions.
 * - Zero invented dates, biographies, awards, statistics, or news items.
 * - News entries are maintained as a curated static archive (not live feeds).
 */

window.BDA_MUSEUM = (function () {
  'use strict';

  const LAST_REVIEWED = '22 December 2026';

  /**
   * 8 Educational Pillars — DEFENCE SCIENCE & INNOVATION
   */
  const SCIENCE_TOPICS = [
    {
      id: 'aerospace-engineering',
      domain: 'Engineering & Flight',
      icon: 'aero',
      title: 'Aerospace Engineering',
      summary: 'How Indian laboratories and public-sector undertakings study aerodynamics, composite airframes, propulsion concepts, and digital flight-control software.',
      image: 'assets/images/indigenous/hal-expo.jpg',
      alt: 'Indian aerospace exhibition in Bengaluru',
      photoCredit: 'Gpkp · CC BY-SA 4.0 (Wikimedia Commons)',
      overview: 'Aerospace engineering blends fluid dynamics, materials science, structural mechanics, and control theory to design aircraft that operate safely from sea level to extreme altitudes. In India, foundational research expanded through IISc Bengaluru, HAL (est. 1940), NAL, ADA (est. 1984), and DRDO laboratories.',
      concepts: [
        'Carbon-fibre composite structures reduce structural weight while resisting fatigue.',
        'Digital fly-by-wire systems translate pilot inputs through redundant flight computers for stability.',
        'High-altitude testbeds in the Himalayas support research into cold-weather aerodynamics and engine reliability.',
        'Wind-tunnel and computational fluid dynamics (CFD) simulation reduce physical prototype risk.'
      ],
      institutions: ['HAL (Bengaluru)', 'ADA (Bengaluru)', 'CSIR-NAL', 'IISc Bengaluru'],
      sources: [
        { label: 'HAL Official Portal', url: 'https://hal-india.co.in/' },
        { label: 'DRDO Official Portal', url: 'https://www.drdo.gov.in/' }
      ],
      related: ['radar-communications', 'defence-institutions', 'indigenous-innovation']
    },
    {
      id: 'radar-communications',
      domain: 'Sensing & Signal Science',
      icon: 'radar',
      title: 'Radar & Communication Technology',
      summary: 'A high-level introduction to electromagnetic waves, weather and air-traffic sensing, satellite links, and resilient communication networks.',
      image: 'assets/images/equipment/netra.jpg',
      alt: 'Airborne early warning radar research platform',
      photoCredit: 'Existing archive photo (public reference)',
      overview: 'Radar (Radio Detection and Ranging) uses reflected radio waves to determine position, altitude, and movement of distant objects — supporting air traffic safety, meteorology, maritime navigation, and airspace awareness. Modern communication research focuses on optical-fibre backbones, satellite relays, and error-tolerant digital protocols.',
      concepts: [
        'Electromagnetic spectrum management keeps civilian aviation, weather radar, and public services separated.',
        'Active phased-array concepts steer radio beams electronically rather than relying solely on mechanical rotation.',
        'Optical-fibre networks carry high-bandwidth, interference-resistant data between research centres and regional hubs.',
        'Signal processing algorithms filter rain, terrain clutter, and atmospheric noise to improve clarity.'
      ],
      institutions: ['LRDE (DRDO)', 'BEL (Bengaluru)', 'DEAL (Dehradun)'],
      sources: [
        { label: 'DRDO Official Portal', url: 'https://www.drdo.gov.in/' },
        { label: 'PIB — Defence Budget & OFC Network (2026)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2273854' }
      ],
      related: ['satellite-technology', 'cybersecurity-awareness', 'ai-research']
    },
    {
      id: 'defence-institutions',
      domain: 'National R&D Ecosystem',
      icon: 'inst',
      title: 'Defence Research Institutions',
      summary: 'Understanding how India’s national laboratories, universities, public shipyards, and startup programmes collaborate on scientific research.',
      image: 'assets/images/indigenous/drdo-bhavan.jpg',
      alt: 'DRDO Bhavan headquarters in New Delhi',
      photoCredit: 'Imahesh3847 · CC BY-SA 4.0 (Wikimedia Commons)',
      overview: 'India’s defence science ecosystem relies on a network of specialised institutions formed since Independence. DRDO (established 1958) operates thematic laboratory clusters covering electronics, materials, aeronautics, life sciences, and naval science, collaborating with IITs, IISc, Defence Public Sector Undertakings (DPSUs), and private-sector startups.',
      concepts: [
        'DRDO (1958) leads publicly funded applied research across multi-disciplinary laboratories.',
        'Defence Innovation Organisation (DIO) runs iDEX (launched April 2018) to fund startups and academia.',
        'Public shipyards (MDL, GRSE, CSL, HSL) advance marine engineering, hull fabrication, and metallurgy.',
        'Academic partnerships build long-term talent in materials, cryptography, acoustics, and space physics.'
      ],
      institutions: ['DRDO', 'iDEX / DIO', 'BEL', 'CSL · MDL · GRSE'],
      sources: [
        { label: 'PIB — 42nd DRDO Directors’ Conference (Nov 2026)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2343938' },
        { label: 'PIB — Innovations for Defence Excellence (iDEX, 2018)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1541026' }
      ],
      related: ['indigenous-innovation', 'aerospace-engineering', 'ai-research']
    },
    {
      id: 'satellite-technology',
      domain: 'Space & Earth Observation',
      icon: 'sat',
      title: 'Satellite Technology',
      summary: 'How earth observation, navigation constellations like NavIC, and weather satellites serve disaster response, maritime safety, and science.',
      image: 'assets/images/history/siachen-1984.jpg',
      alt: 'Satellite view of high-altitude Himalayan glacier terrain',
      photoCredit: 'Ravi Baghel & Marcus Nüsser · CC BY 4.0 (Wikimedia Commons)',
      overview: 'India’s space programme was founded to apply space science to national development, weather forecasting, education, and resilience. Earth-observation satellites assist flood mapping, landslide monitoring, glacier tracking, and cyclone warnings, while regional navigation services provide independent positioning and timing.',
      concepts: [
        'Remote-sensing satellites support rapid disaster mapping during floods, earthquakes, and cyclones.',
        'Navigation constellations such as India’s NavIC deliver regional positioning, navigation, and timing services.',
        'Joint ISRO–Armed Forces cooperation includes crew-module recovery testing for the Gaganyaan human spaceflight mission.',
        'Meteorological payloads help coastal communities and maritime search-and-rescue agencies plan safely.'
      ],
      institutions: ['ISRO', 'URSC', 'SDSC Sriharikota', 'IAF Space Cooperation'],
      sources: [
        { label: 'ISRO Official Portal', url: 'https://www.isro.gov.in/' },
        { label: 'Indian Air Force (@IAF_MCC) — Gaganyaan Recovery Tests', url: 'https://x.com/IAF_MCC' }
      ],
      related: ['radar-communications', 'aerospace-engineering', 'ai-research']
    },
    {
      id: 'ai-research',
      domain: 'Data & Computing',
      icon: 'ai',
      title: 'Artificial Intelligence Research',
      summary: 'Responsible AI research for medical diagnostics, satellite imagery analysis, predictive maintenance, language translation, and decision support.',
      image: 'assets/images/indigenous/drdo-bhavan.jpg',
      alt: 'National defence research building in New Delhi',
      photoCredit: 'Imahesh3847 · CC BY-SA 4.0 (Wikimedia Commons)',
      overview: 'AI research in public and defence institutions focuses heavily on non-lethal, analytical, and human-supervised applications: classifying flood imagery from satellites, detecting component wear early to improve aircraft and ship safety, translating regional languages during disaster relief, and accelerating scientific simulation.',
      concepts: [
        'Predictive maintenance analyses vibration and temperature logs to prevent unexpected mechanical failures.',
        'Computer vision speeds up disaster-zone damage assessment from aerial and satellite photographs.',
        'Human-in-the-loop governance keeps ethical accountability and human oversight central to institutional AI.',
        'Natural language processing assists archival digitisation, translation, and public information accessibility.'
      ],
      institutions: ['CAIR (DRDO)', 'IIT Research Parks', 'iDEX Open Challenges'],
      sources: [
        { label: 'Ministry of Defence / DDP Innovations', url: 'https://www.ddpmod.gov.in/en/offerings/innovations' },
        { label: 'PIB — Defence R&D Ecosystem (2026)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2242398' }
      ],
      related: ['robotics-autonomous', 'cybersecurity-awareness', 'radar-communications']
    },
    {
      id: 'robotics-autonomous',
      domain: 'Mechatronics & Safety',
      icon: 'robot',
      title: 'Robotics & Assistive Systems',
      summary: 'Educational look at robotics research for hazardous-zone inspection, search and rescue, explosive ordnance safety, and rugged logistics.',
      image: 'assets/images/indigenous/hal-expo.jpg',
      alt: 'Indian engineering and robotics showcase',
      photoCredit: 'Gpkp · CC BY-SA 4.0 (Wikimedia Commons)',
      overview: 'Robotics combines mechanical design, sensors, embedded computing, and battery systems to operate in environments too dangerous for humans — such as collapsed structures after earthquakes, deep-sea wrecks, avalanche zones, or chemical hazards. Indian research institutes and startups actively develop assistive and inspection robotics.',
      concepts: [
        'Tele-operated inspection robots keep human personnel at a safe distance from unstable debris or hazardous materials.',
        'Underwater remotely operated vehicles (ROVs) aid marine science, hydrography, and harbour safety checks.',
        'High-altitude logistics research explores carrying medicine and emergency rations across snowbound ridges.',
        'Exoskeleton and prosthetic research supports rehabilitation and veterans’ healthcare.'
      ],
      institutions: ['R&DE (Engrs) Pune', 'DRDO Life Sciences Labs', 'Private Deep-Tech Startups'],
      sources: [
        { label: 'DRDO Official Portal', url: 'https://www.drdo.gov.in/' },
        { label: 'PIB — HADR & Relief Engineering (Feb 2026)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228319' }
      ],
      related: ['ai-research', 'indigenous-innovation', 'aerospace-engineering']
    },
    {
      id: 'cybersecurity-awareness',
      domain: 'Digital Resilience',
      icon: 'cyber',
      title: 'Cybersecurity Awareness',
      summary: 'Public cyber hygiene, critical infrastructure protection concepts, phishing awareness, and national digital resilience frameworks.',
      image: 'assets/images/history/national-war-memorial.jpg',
      alt: 'India national institutional landmark at dusk',
      photoCredit: 'National War Memorial archive photo (CC)',
      overview: 'As modern society relies on power grids, banking, aviation, railways, and healthcare networks, cybersecurity has become a core pillar of national resilience. For citizens and students, understanding basic cyber hygiene and institutional safeguards helps protect personal privacy and public infrastructure alike.',
      concepts: [
        'Multi-factor authentication, timely software updates, and strong unique passwords stop most everyday account takeovers.',
        'Phishing awareness prevents social-engineering scams targeting citizens, veterans, and public employees.',
        'Network segmentation and continuous monitoring limit the spread of software disruptions across critical systems.',
        'Responsible disclosure and CERT-In advisories help organisations patch vulnerabilities collaboratively.'
      ],
      institutions: ['CERT-In', 'NCIIPC', 'Defence Cyber Agency (Public Info)'],
      sources: [
        { label: 'CERT-In (Official National Advisory Body)', url: 'https://www.cert-in.org.in/' },
        { label: 'Ministry of Electronics & IT', url: 'https://www.meity.gov.in/' }
      ],
      related: ['radar-communications', 'ai-research', 'defence-institutions']
    },
    {
      id: 'indigenous-innovation',
      domain: 'Self-Reliant Science',
      icon: 'indig',
      title: 'Indigenous Scientific Innovation',
      summary: 'How Aatmanirbhar Bharat connects national R&D labs, MSMEs, startups, and universities to develop homegrown engineering solutions.',
      image: 'assets/images/vikrant.jpg',
      alt: 'Indigenously built Indian naval flagship INS Vikrant',
      photoCredit: 'Existing archive poster (editorial)',
      overview: 'India’s push for scientific self-reliance emphasises designing materials, electronics, propulsion, software, and manufacturing tooling domestically. From indigenous aircraft carriers built in Kochi to startup-led innovation under iDEX (launched April 2018), public records show expanding collaboration between government laboratories and private Indian enterprises.',
      concepts: [
        'iDEX engages startups, MSMEs, academia, and individual innovators in solving public engineering challenges.',
        'Technology transfer programmes share non-nuclear laboratory designs with qualified Indian manufacturers.',
        'According to PIB factsheets, India’s domestic defence production reached ₹1.78 lakh crore in FY 2025–26.',
        'Public shipyards and aerospace firms invest heavily in metallurgy, clean-room electronics, and quality testing.'
      ],
      institutions: ['MoD / DDP', 'iDEX / DIO', 'DRDO', 'CSL · HAL · BEL'],
      sources: [
        { label: 'PIB — Defence Production ₹1.78 Lakh Crore (Jun 2026)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2273854' },
        { label: 'PIB — Tech Transfer to Indian Industry (Aug 2026)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2303014' }
      ],
      related: ['defence-institutions', 'aerospace-engineering', 'satellite-technology']
    }
  ];

  /**
   * Key Public Research & Defence Institutions
   */
  const INSTITUTIONS = [
    {
      name: 'DRDO (Defence Research & Development Organisation)',
      established: '1958',
      hq: 'New Delhi',
      role: 'India’s apex agency for defence science and technology research across aeronautics, electronics, materials, life sciences, and engineering systems.',
      url: 'https://www.drdo.gov.in/'
    },
    {
      name: 'HAL (Hindustan Aeronautics Limited)',
      established: '1940',
      hq: 'Bengaluru',
      role: 'Public-sector aerospace institution engaged in aircraft, helicopter, avionics, and aero-engine research, manufacturing, and maintenance.',
      url: 'https://hal-india.co.in/'
    },
    {
      name: 'ISRO (Indian Space Research Organisation)',
      established: '1969',
      hq: 'Bengaluru',
      role: 'National space agency advancing launch vehicles, earth-observation satellites, NavIC navigation, weather monitoring, and Gaganyaan human spaceflight.',
      url: 'https://www.isro.gov.in/'
    },
    {
      name: 'iDEX / Defence Innovation Organisation',
      established: '2018',
      hq: 'New Delhi',
      role: 'MoD innovation framework connecting startups, MSMEs, academic institutes, and individual researchers with real-world public engineering challenges.',
      url: 'https://www.ddpmod.gov.in/en/offerings/innovations'
    },
    {
      name: 'Cochin Shipyard · MDL · GRSE',
      established: '1972 · 1934 · 1884',
      hq: 'Kochi · Mumbai · Kolkata',
      role: 'Major Indian public shipyards driving indigenous marine engineering, naval architecture, and commercial shipbuilding.',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2351841'
    },
    {
      name: 'National War Memorial',
      established: '2019',
      hq: 'New Delhi',
      role: 'National monument near India Gate honouring Armed Forces personnel who made the supreme sacrifice since Independence, including Param Yodha Sthal.',
      url: 'https://nationalwarmemorial.gov.in/'
    }
  ];

  /**
   * Expanded Educational Service Overviews (NO weapon catalogues or specs)
   */
  const SERVICE_EDUCATION = {
    army: {
      serviceName: 'Indian Army',
      eyebrow: 'Service Overview 01 · Land Branch',
      motto: 'Service Before Self (सेवा परमो धर्मः)',
      day: '15 January — Army Day',
      hq: 'Integrated HQ of MoD (Army), New Delhi',
      chief: 'General Dhiraj Seth (Chief of the Army Staff, since 30 June 2026)',
      handle: '@adgpi',
      handleUrl: 'https://x.com/adgpi',
      heroImage: 'assets/images/history/national-war-memorial.jpg',
      heroAlt: 'National War Memorial in New Delhi',
      background: 'The Indian Army traces its modern regimental heritage to units raised in the 18th and 19th centuries and reorganised after Independence in August 1947. On 15 January 1949, General (later Field Marshal) K. M. Cariappa became the first Indian Commander-in-Chief — a milestone commemorated annually as Army Day. It is a volunteer professional force serving across deserts, plains, jungles, and the world’s highest mountain frontiers.',
      responsibilities: [
        'Defending India’s land sovereignty and territorial integrity along international borders.',
        'Supporting civil authorities during major natural disasters, floods, landslides, and medical emergencies.',
        'Contributing peacekeepers, engineers, medical units, and observers to United Nations missions worldwide.',
        'Maintaining border infrastructure readiness, humanitarian evacuation support, and veterans’ outreach.'
      ],
      commands: [
        { name: 'Northern Command', hq: 'Udhampur, J&K' },
        { name: 'Western Command', hq: 'Chandimandir, Haryana' },
        { name: 'Eastern Command', hq: 'Kolkata, West Bengal' },
        { name: 'Southern Command', hq: 'Pune, Maharashtra' },
        { name: 'Central Command', hq: 'Lucknow, Uttar Pradesh' },
        { name: 'South Western Command', hq: 'Jaipur, Rajasthan' },
        { name: 'ARTRAC (Training)', hq: 'Shimla, Himachal Pradesh' }
      ],
      milestones: [
        { year: '1947–48', text: 'Air-landed troops defended Jammu & Kashmir in independent India’s first joint campaign.' },
        { year: '1949', text: 'Gen. K. M. Cariappa assumed office as the first Indian Commander-in-Chief (15 Jan).' },
        { year: '1961', text: 'Participated in Operation Vijay integrating Goa, Daman, and Diu, and ONUC UN peacekeeping in Congo.' },
        { year: '1971', text: 'Joint tri-service campaign led to the 16 December surrender in Dhaka and the birth of Bangladesh.' },
        { year: '1984', text: 'Operation Meghdoot established permanent presence on the Saltoro Ridge overlooking Siachen.' },
        { year: '1999', text: 'Operation Vijay restored peaks in the Kargil–Dras sector (Kargil Vijay Diwas, 26 July).' },
        { year: '2025', text: 'Operation Brahma (Myanmar earthquake field hospital) & 141 domestic HADR columns across 10 states.' }
      ],
      traditions: [
        'Regimental camaraderie built on shared history, languages, customs, and mottoes passed across generations.',
        'Annual Army Day parade and Gallantry Award ceremonies honouring selfless service.',
        'Remembering fallen comrades at the National War Memorial and regional war memorials nationwide.',
        'Commitment to constitutional civilian leadership and apolitical professionalism.'
      ],
      hadr: [
        {
          year: '2025 · Myanmar',
          title: 'Operation Brahma Field Hospital',
          desc: 'Following the March 2025 earthquake, a 60-bed Indian Army field hospital treated over 2,500 injured people within two weeks (PIB PRID 2228319).'
        },
        {
          year: '2025 · Domestic Relief',
          title: 'Nationwide Flood & Landslide Rescue',
          desc: 'Deployed 141 columns across 80+ locations in 10 states — rescuing 28,293 civilians and providing medical care to 7,318 people (PIB PRID 2228319).'
        },
        {
          year: '2025 · Sri Lanka',
          title: 'Operation Sagar Bandhu Bridges',
          desc: 'Army engineers airlifted and installed a 120-foot dual-carriageway Bailey Bridge in Kilinochchi District after Cyclone Ditwah (PIB PRID 2228319).'
        }
      ],
      notablePeople: ['km-cariappa', 'sam-manekshaw', 'somnath-sharma', 'gurbachan-salaria', 'vikram-batra', 'yogendra-yadav'],
      techExplainers: [
        { title: 'High-Altitude Physiology & Life Sciences', text: 'Defence medical labs study acclimatisation, frostbite prevention, solar-heated shelters, and nutrition for personnel serving above 15,000 ft.' },
        { title: 'Modular Bridging & Disaster Engineering', text: 'Rapidly assembled steel Bailey bridges restore road access to flood- and cyclone-cut villages within hours rather than weeks.' },
        { title: 'Satellite Navigation & Weather Telemetry', text: 'Independent positioning and Himalayan avalanche forecasting sensors improve movement safety in remote valleys.' }
      ],
      sources: [
        { label: 'PIB — Indian Armed Forces in HADR (Feb 2026)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228319' },
        { label: 'Indian Army Official X (@adgpi)', url: 'https://x.com/adgpi' },
        { label: 'Ministry of Defence Official Portal', url: 'https://mod.gov.in/' }
      ]
    },
    airforce: {
      serviceName: 'Indian Air Force',
      eyebrow: 'Service Overview 02 · Air & Space Branch',
      motto: 'Touch the Sky with Glory (नभः स्पृशं दीप्तम्)',
      day: '8 October — Air Force Day (Est. 1932)',
      hq: 'Air Headquarters (Vayu Bhavan), New Delhi',
      chief: 'Air Chief Marshal Ashutosh Dixit (Chief of the Air Staff, since 31 October 2026)',
      handle: '@IAF_MCC',
      handleUrl: 'https://x.com/IAF_MCC',
      heroImage: 'assets/images/tejas.jpg',
      heroAlt: 'Indian aerospace achievement LCA Tejas',
      background: 'Established on 8 October 1932, the Indian Air Force earned the prefix “Royal” for distinguished service during World War II, dropping it when India became a Republic in 1950. Its motto, drawn from the Bhagavad Gita, reflects commitment to vigilance, aerospace professionalism, rapid airlift, and humanitarian service.',
      responsibilities: [
        'Monitoring and safeguarding Indian airspace in coordination with civilian air traffic control.',
        'Providing rapid strategic airlift for national emergencies, medical evacuations, and overseas rescues.',
        'Supporting mountain regions with all-weather logistics and high-altitude rescue missions.',
        'Collaborating with ISRO and national research institutions on human spaceflight recovery testing.'
      ],
      commands: [
        { name: 'Western Air Command', hq: 'New Delhi' },
        { name: 'Eastern Air Command', hq: 'Upper Shillong, Meghalaya' },
        { name: 'Central Air Command', hq: 'Prayagraj, Uttar Pradesh' },
        { name: 'South Western Air Command', hq: 'Gandhinagar, Gujarat' },
        { name: 'Southern Air Command', hq: 'Thiruvananthapuram, Kerala' },
        { name: 'Training Command', hq: 'Bengaluru, Karnataka' },
        { name: 'Maintenance Command', hq: 'Nagpur, Maharashtra' }
      ],
      milestones: [
        { year: '1932', text: 'Raised on 8 October as the Indian Air Force.' },
        { year: '1947', text: 'Historic airlift into Srinagar airfield helped defend Jammu & Kashmir.' },
        { year: '1965 & 1971', text: 'Air Marshal (later Marshal of the Air Force) Arjan Singh guided IAF modernisation through 1965; coordinated tri-service victory in 1971.' },
        { year: '1984', text: 'Helicopter and transport crews sustained the world’s highest air bridge to Siachen.' },
        { year: '2002', text: 'Arjan Singh became the first and only five-star Marshal of the Air Force.' },
        { year: '2015', text: 'Launched Operation Maitri within four hours of the Nepal earthquake, rescuing 11,200 people.' },
        { year: '2026', text: 'Partnered with ISRO on Gaganyaan crew-module recovery parachute testing.' }
      ],
      traditions: [
        'Air Force Day celebrations every 8 October highlighting flying safety, maintenance crews, and heritage.',
        'Culture of technical precision linking pilots, aeronautical engineers, meteorologists, and ground crews.',
        'First-responder ethos across Himalayan avalanches, industrial rescues, and overseas crises.',
        'Strong aerospace partnership with HAL, ADA, DRDO, and ISRO.'
      ],
      hadr: [
        {
          year: '2015 · Nepal',
          title: 'Operation Maitri Air Bridge',
          desc: 'Within four hours of the April 2015 earthquake, IAF transport aircraft and helicopters rescued 11,200 people and flew NDRF teams and aid (PIB PRID 2228319).'
        },
        {
          year: '2025 · Sri Lanka',
          title: 'Operation Sagar Bandhu Airlifts',
          desc: 'IAF helicopters evacuated 264 survivors and airlifted 50 tonnes of emergency relief supplies following Cyclone Ditwah (PIB PRID 2228319).'
        },
        {
          year: '2026 · West Bengal',
          title: 'Chinakuri Mine Rescue Airlift',
          desc: 'On 14 December 2026, an IAF C-130J airlifted a 24-member specialised rescue team and oxygen gear from Nagpur to Durgapur (@IAF_MCC).'
        }
      ],
      notablePeople: ['arjan-singh', 'apj-abdul-kalam', 'satish-dhawan'],
      techExplainers: [
        { title: 'Aeronautical Safety & Predictive Maintenance', text: 'Sensor telemetry and non-destructive testing allow engineers to inspect turbine blades and structures proactively.' },
        { title: 'Weather & Airspace Radar Fusion', text: 'Combining meteorological radar with air-traffic awareness keeps both rescue flights and civil aviation safe in monsoon skies.' },
        { title: 'Spaceflight Recovery Engineering', text: 'Joint parachute, sea-state, and helicopter recovery drills with ISRO support India’s Gaganyaan human spaceflight mission.' }
      ],
      sources: [
        { label: 'PIB — Indian Armed Forces in HADR (Feb 2026)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228319' },
        { label: 'Indian Air Force Official X (@IAF_MCC)', url: 'https://x.com/IAF_MCC' },
        { label: 'HAL Official Website', url: 'https://hal-india.co.in/' }
      ]
    },
    navy: {
      serviceName: 'Indian Navy',
      eyebrow: 'Service Overview 03 · Maritime Branch',
      motto: 'May the Lord of the Oceans Be Auspicious Unto Us (शं नो वरुणः)',
      day: '4 December — Navy Day (Operation Trident, 1971)',
      hq: 'Integrated HQ of MoD (Navy), New Delhi',
      chief: 'Admiral Krishna Swaminathan (Chief of the Naval Staff, since 31 May 2026)',
      handle: '@indiannavy',
      handleUrl: 'https://x.com/indiannavy',
      heroImage: 'assets/images/vikrant.jpg',
      heroAlt: 'Indigenously built Indian aircraft carrier INS Vikrant',
      background: 'India’s maritime heritage stretches back millennia through coastal trade across the Indian Ocean. Reorganised after Independence from the Royal Indian Navy, the service saw Vice Admiral R. D. Katari become its first Indian Chief of the Naval Staff on 22 April 1958. Today it promotes maritime safety, regional cooperation, hydrography, and self-reliant shipbuilding.',
      responsibilities: [
        'Protecting India’s coastline, island territories, maritime trade lanes, and Exclusive Economic Zone (EEZ).',
        'Providing regional Humanitarian Assistance and Disaster Relief (HADR) and overseas citizen evacuations by sea.',
        'Supporting anti-piracy patrols, maritime search and rescue, and scientific hydrographic surveys.',
        'Advancing indigenous naval architecture and shipbuilding with Indian shipyards.'
      ],
      commands: [
        { name: 'Western Naval Command', hq: 'Mumbai, Maharashtra' },
        { name: 'Eastern Naval Command', hq: 'Visakhapatnam, Andhra Pradesh' },
        { name: 'Southern Naval Command (Training)', hq: 'Kochi, Kerala' },
        { name: 'Andaman & Nicobar Command (Tri-Service)', hq: 'Sri Vijaya Puram (Port Blair)' }
      ],
      milestones: [
        { year: '1958', text: 'Adm. R. D. Katari became the first Indian Chief of the Naval Staff (22 April).' },
        { year: '1961', text: 'Inducted India’s first aircraft carrier, INS Vikrant.' },
        { year: '1971', text: 'Operation Trident (4 December) marked a defining moment, now celebrated annually as Navy Day.' },
        { year: '2004', text: 'Major coordinated tri-service relief response across the Indian Ocean tsunami.' },
        { year: '2020', text: 'Operation Samudra Setu repatriated 3,992 Indians by sea during the COVID-19 pandemic.' },
        { year: '2022', text: 'Adopted a redesigned naval ensign and commissioned indigenous carrier INS Vikrant (2 Sep).' },
        { year: '2026', text: 'Commissioned indigenous anti-submarine craft INS Amini and DSC A22 at Visakhapatnam (18 Dec).' }
      ],
      traditions: [
        'Navy Day on 4 December celebrating maritime heritage, hydrography, and community outreach.',
        'Long-standing tradition of sea rescue, hospitality, and regional cooperation under SAGAR / MAHASAGAR.',
        'Ceremonial piping, sunset lowering of colours, and commissioning traditions honouring Indian shipbuilders.',
        'Redesigned naval ensign unveiled in 2022 drawing inspiration from Chhatrapati Shivaji Maharaj’s maritime seal.'
      ],
      hadr: [
        {
          year: '2015 · Yemen',
          title: 'Operation Rahat Sea Evacuation',
          desc: 'Working with IAF and chartered vessels, evacuated 4,741 Indians and 1,947 foreign nationals from Yemen (PIB relid 133723).'
        },
        {
          year: '2020 · COVID-19',
          title: 'Operation Samudra Setu',
          desc: 'Repatriated 3,992 stranded Indian citizens by sea over 55 days during the global pandemic (PIB PRID 2228319).'
        },
        {
          year: '2025 · Myanmar & Sri Lanka',
          title: 'Operations Brahma & Sagar Bandhu',
          desc: 'Delivered 750 MT of earthquake aid to Myanmar (five ships) and over 1,000 tonnes of relief material to Sri Lanka after Cyclone Ditwah (PIB PRID 2228319).'
        }
      ],
      notablePeople: ['rd-katari', 'apj-abdul-kalam'],
      techExplainers: [
        { title: 'Indigenous Marine Engineering & Metallurgy', text: 'Indian shipyards fabricate marine-grade steel hulls, propulsion shafts, and clean-power systems designed for long ocean voyages.' },
        { title: 'Hydrography & Ocean Mapping', text: 'Hydrographic survey ships map seafloor depth and currents, producing navigation charts relied upon by global shipping and coastal planners.' },
        { title: 'Maritime Domain Awareness', text: 'Cooperative information-sharing centres fuse satellite AIS vessel data and coastal alerts to improve safety at sea and disaster response.' }
      ],
      sources: [
        { label: 'PIB — Indian Armed Forces in HADR (Feb 2026)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228319' },
        { label: 'PIB — INS Amini & DSC A22 Commissioning (Dec 2026)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2351841' },
        { label: 'Indian Navy Official X (@indiannavy)', url: 'https://x.com/indiannavy' }
      ]
    }
  };

  /**
   * Expanded Heroes of Bharat — All 5 Categories (Verified facts only)
   */
  const HEROES_EXTENDED = [
    {
      id: 'km-cariappa',
      group: 'Military Leaders',
      name: 'Field Marshal K. M. Cariappa',
      rank: 'Field Marshal (5-Star)',
      service: 'Indian Army',
      lifespan: '28 Jan 1899 – 15 May 1993',
      image: 'assets/images/heroes/cariappa.jpg',
      alt: 'President Giani Zail Singh presenting the Field Marshal baton to K. M. Cariappa',
      shortBio: 'First Indian Commander-in-Chief of the Indian Army (15 January 1949), celebrated annually as Army Day.',
      contributions: 'Guided the Indian Army through the post-Independence transition and commanded Indian forces on the Western Front during the 1947–48 Jammu & Kashmir conflict.',
      achievements: ['Field Marshal (1986)', 'First Indian C-in-C (1949)', 'Order of the British Empire (OBE)'],
      context: 'Assumed command less than two years after Independence, establishing institutional norms of professionalism, unity, and secular camaraderie.',
      source: { label: 'Rashtrapati Bhavan / Wikimedia Commons (GODL-India)', url: 'https://commons.wikimedia.org/wiki/File:President_Giani_Zail_Singh_presenting_the_Rank_of_Field_Marshal_to_K.M._Cariappa.jpg' },
      photoCredit: "President's Secretariat · GODL-India"
    },
    {
      id: 'sam-manekshaw',
      group: 'Military Leaders',
      name: 'Field Marshal Sam Manekshaw',
      rank: 'Field Marshal (5-Star)',
      service: 'Indian Army (8 Gorkha Rifles)',
      lifespan: '3 Apr 1914 – 27 Jun 2008',
      image: 'assets/images/heroes/manekshaw.jpg',
      alt: 'Field Marshal Sam Manekshaw at Rashtrapati Bhavan',
      shortBio: 'Chief of the Army Staff (1969–1973) and the first Indian officer promoted to the five-star rank of Field Marshal.',
      contributions: 'Led the Indian Army during the 1971 Indo-Pak War, which concluded in 13 days with the liberation of Bangladesh, and championed tri-service preparation and soldier welfare.',
      achievements: ['Field Marshal (1973)', 'Padma Vibhushan', 'Padma Bhushan', 'Military Cross (MC)'],
      context: 'Served across World War II and independent India’s defining campaigns, remembered for candid leadership and deep rapport with troops.',
      source: { label: 'Rashtrapati Bhavan / Wikimedia Commons (GODL-India)', url: 'https://commons.wikimedia.org/wiki/File:FM_Manekshaw_-_Rashtrapathi_Bhavan.jpg' },
      photoCredit: 'Rashtrapati Bhavan, India · GODL-India'
    },
    {
      id: 'arjan-singh',
      group: 'Military Leaders',
      name: 'Marshal of the Air Force Arjan Singh',
      rank: 'Marshal of the Air Force (5-Star)',
      service: 'Indian Air Force',
      lifespan: '15 Apr 1919 – 16 Sep 2017',
      image: 'assets/images/heroes/arjansingh.jpg',
      alt: 'Official portrait of Marshal of the Air Force Arjan Singh',
      shortBio: 'First and only five-star officer of the Indian Air Force; Chief of the Air Staff (1964–1969).',
      contributions: 'Steered the Indian Air Force through the 1965 conflict and modernised its training, logistics, and flying fleet. Later served as Ambassador, Lieutenant Governor of Delhi, and mentor to young aviators.',
      achievements: ['Marshal of the Air Force (2002)', 'Padma Vibhushan (1965)', 'Distinguished Flying Cross (DFC)'],
      context: 'Rose through World War II aviation to become the enduring symbol of IAF leadership and civic service.',
      source: { label: 'Indian Air Force / Wikimedia Commons (GODL-India)', url: 'https://commons.wikimedia.org/wiki/File:Marshal_Arjan_Singh.jpg' },
      photoCredit: 'Indian Air Force · GODL-India'
    },
    {
      id: 'rd-katari',
      group: 'Military Leaders',
      name: 'Admiral R. D. Katari',
      rank: 'Admiral',
      service: 'Indian Navy',
      lifespan: '8 Oct 1911 – 21 Jan 1983',
      image: 'assets/images/heroes/katari.jpg',
      alt: 'Admiral Ram Dass Katari at Naval Headquarters',
      shortBio: 'First Indian Chief of the Naval Staff (22 April 1958 – 4 June 1962).',
      contributions: 'Oversaw the induction of India’s first aircraft carrier, INS Vikrant (1961), and guided early institutional growth of the independent Indian Navy and naval aviation.',
      achievements: ['First Indian CNS (1958)', 'Oversaw INS Vikrant (1961) induction', "Viceroy's Gold Medal"],
      context: 'Transitioned India’s maritime leadership to Indian command during the formative years of the Republic.',
      source: { label: 'Indian Navy / Wikimedia Commons (GODL-India)', url: 'https://commons.wikimedia.org/wiki/File:Adm_Katari.jpg' },
      photoCredit: 'Indian Navy · GODL-India'
    },
    {
      id: 'somnath-sharma',
      group: 'Gallantry Award Recipients',
      name: 'Major Somnath Sharma, PVC',
      rank: 'Major',
      service: 'Indian Army (4 Kumaon)',
      lifespan: '31 Jan 1923 – 3 Nov 1947',
      image: 'assets/images/heroes/somnath-sharma.jpg',
      alt: 'Bronze memorial bust of Major Somnath Sharma at Param Yodha Sthal, National War Memorial',
      shortBio: 'Independent India’s first recipient of the Param Vir Chakra (posthumous).',
      contributions: 'On 3 November 1947 at Badgam, despite a fractured arm in plaster, led D Company of 4 Kumaon to protect the approach to Srinagar airfield against heavily outnumbering raiders.',
      achievements: ['Param Vir Chakra (Posthumous, 1947)', 'First PVC Awardee'],
      context: 'Honoured at Param Yodha Sthal, National War Memorial, New Delhi. His final radio message exemplified resolute duty.',
      source: { label: 'National War Memorial / Wikimedia Commons (CC BY-SA 4.0)', url: 'https://commons.wikimedia.org/wiki/File:Major_Somnath_Sharma_statue_at_Param_Yodha_Sthal_Delhi.jpg' },
      photoCredit: 'Krishna Chaitanya Velaga · CC BY-SA 4.0'
    },
    {
      id: 'vikram-batra',
      group: 'Gallantry Award Recipients',
      name: 'Captain Vikram Batra, PVC',
      rank: 'Captain',
      service: 'Indian Army (13 JAK Rifles)',
      lifespan: '9 Sep 1974 – 7 Jul 1999',
      image: 'assets/images/heroes/vikram-batra.jpg',
      alt: 'Bronze memorial bust of Captain Vikram Batra at Param Yodha Sthal, National War Memorial',
      shortBio: 'Awarded the Param Vir Chakra posthumously for extraordinary leadership during the 1999 Kargil War.',
      contributions: 'Led high-altitude assaults to recapture Point 5140 and Point 4875 during Operation Vijay, making the supreme sacrifice while rescuing a wounded fellow officer on 7 July 1999.',
      achievements: ['Param Vir Chakra (Posthumous, 1999)'],
      context: 'Remembered nationwide for his signal "Yeh Dil Maange More!" and devotion to his soldiers during the Kargil–Dras campaign.',
      source: { label: 'National War Memorial / Wikimedia Commons (CC BY-SA 4.0)', url: 'https://commons.wikimedia.org/wiki/File:Captain_Vikram_Batra_statue_at_Param_Yodha_Sthal_Delhi.jpg' },
      photoCredit: 'Krishna Chaitanya Velaga · CC BY-SA 4.0'
    },
    {
      id: 'yogendra-yadav',
      group: 'Gallantry Award Recipients',
      name: 'Subedar Major Yogendra Singh Yadav, PVC',
      rank: 'Subedar Major & Hony Capt (Retd)',
      service: 'Indian Army (18 Grenadiers)',
      lifespan: 'Born 10 May 1980',
      image: 'assets/images/heroes/yogendra-yadav.jpg',
      alt: 'Official portrait of Subedar Major and Honorary Captain Yogendra Singh Yadav, PVC',
      shortBio: 'Youngest-ever recipient of the Param Vir Chakra (aged 19) for valour at Tiger Hill in 1999.',
      contributions: 'Volunteered to lead the Ghatak Platoon ascent up the icy face of Tiger Hill during Operation Vijay on 3–4 July 1999, fixing climbing ropes despite severe injuries.',
      achievements: ['Param Vir Chakra (1999)', 'Youngest PVC Recipient'],
      context: 'Continues to inspire young Indians through public talks on resilience, service, and teamwork.',
      source: { label: 'Indian Army / Wikimedia Commons (GODL-India)', url: 'https://commons.wikimedia.org/wiki/File:Sub_Maj_%26_Hony_Capt_Yogendra_Singh_Yadav,_PVC.jpg' },
      photoCredit: 'Indian Army · GODL-India'
    },
    {
      id: 'apj-abdul-kalam',
      group: 'Defence Scientists',
      name: 'Dr. A. P. J. Abdul Kalam',
      rank: 'Scientist & 11th President of India',
      service: 'ISRO / DRDO',
      lifespan: '15 Oct 1931 – 27 Jul 2015',
      image: 'assets/images/heroes/abdul-kalam.jpg',
      alt: 'Official Government of India portrait of Dr. A. P. J. Abdul Kalam',
      shortBio: 'Aerospace scientist, architect of India’s SLV-3 programme and indigenous research programmes, and 11th President of India.',
      contributions: 'Led the SLV-3 satellite launch vehicle project at ISRO (1980), headed DRDO’s Integrated Guided Missile Development Programme, served as Chief Scientific Adviser (1992–1999), and inspired millions of students.',
      achievements: ['Bharat Ratna (1997)', 'Padma Vibhushan (1990)', 'Padma Bhushan (1981)'],
      context: 'Bridged scientific self-reliance and public education, encouraging generations of Indian youth to pursue engineering and science.',
      source: { label: 'Government of India / Wikimedia Commons (GODL-India)', url: 'https://commons.wikimedia.org/wiki/File:A._P._J._Abdul_Kalam_(cropped)_3x4.jpg' },
      photoCredit: 'Government of India · GODL-India'
    },
    {
      id: 'vikram-sarabhai',
      group: 'Defence Scientists',
      name: 'Dr. Vikram A. Sarabhai',
      rank: 'Physicist & Founding Chairman, ISRO',
      service: 'Space & Scientific Research',
      lifespan: '12 Aug 1919 – 30 Dec 1971',
      image: 'assets/images/heroes/vikram-sarabhai.jpg',
      alt: 'Archival portrait of Dr. Vikram A. Sarabhai',
      shortBio: 'Widely regarded as the Father of India’s Space Programme; established PRL and led ISRO’s founding vision.',
      contributions: 'Championed using satellites for education, communication, meteorology, and national development; helped establish the Physical Research Laboratory (1947), Space Applications Centre (1963), and IIM Ahmedabad.',
      achievements: ['Padma Vibhushan (Posthumous, 1972)', 'Padma Bhushan (1966)', 'Shanti Swarup Bhatnagar Prize (1962)'],
      context: 'His pragmatic philosophy anchored Indian space technology in solving real societal and humanitarian challenges.',
      source: { label: 'Britannica & ISRO Public Archives', url: 'https://www.britannica.com/biography/Vikram-Sarabhai' },
      photoCredit: 'Jigneshnat / Wikimedia Commons · Public domain'
    },
    {
      id: 'satish-dhawan',
      group: 'Defence Scientists',
      name: 'Prof. Satish Dhawan',
      rank: 'Aerospace Engineer & Chairman, ISRO',
      service: 'IISc / ISRO',
      lifespan: '25 Sep 1920 – 3 Jan 2002',
      image: 'assets/images/heroes/satish-dhawan.jpg',
      alt: 'Official ISRO portrait of Prof. Satish Dhawan',
      shortBio: 'Pioneering aerospace scientist who directed IISc Bengaluru and led ISRO (1972–1984) through India’s early satellite era.',
      contributions: 'Established India’s first supersonic wind tunnel at IISc, pioneered boundary-layer turbulence research, and oversaw Aryabhata (1975), SLV-3 / Rohini (1980), INSAT, and IRS satellite foundations.',
      achievements: ['Padma Vibhushan (1981)', 'ISRO Sriharikota Centre named SDSC in his honour'],
      context: 'Remembered globally for ethical leadership — personally accepting responsibility for setbacks while crediting teams for triumphs.',
      source: { label: 'ISRO URSC Official Monograph', url: 'https://www.ursc.gov.in/science-promotion/books/pdf/04_Prof.Satish_Dhawan_Prasad.pdf' },
      photoCredit: 'ISRO · GODL-India'
    },
    {
      id: 'tessy-thomas',
      group: 'Defence Scientists',
      name: 'Dr. Tessy Thomas',
      rank: 'Distinguished Scientist (Retd)',
      service: 'DRDO (Aeronautical Systems)',
      lifespan: 'Born April 1963',
      image: 'assets/images/heroes/tessy-thomas.jpg',
      alt: 'Portrait of Dr. Tessy Thomas, Distinguished Scientist',
      shortBio: 'Former Director General (Aeronautical Systems), DRDO, and the first woman scientist to head an Indian missile programme.',
      contributions: 'Contributed for over three decades to guidance science, trajectory simulation, and mission design at DRDO, leading major research teams at the Advanced Systems Laboratory and Aeronautical Systems cluster.',
      achievements: ['Former DG, Aeronautical Systems (DRDO)', 'Agni Self-Reliance Award (2001)', 'Multiple Honorary Doctorates'],
      context: 'Widely recognised as a role model for women in Indian STEM, aerospace research, and scientific leadership.',
      source: { label: 'IIT Kanpur Convocation Profile', url: 'https://www.iitk.ac.in/doaa/convocation/data/Profile_Dr._Tessi_Thomas.pdf' },
      photoCredit: 'Wikimedia Commons · CC BY-SA 3.0'
    },
    {
      id: 'homi-bhabha',
      group: 'National Contributors',
      name: 'Dr. Homi J. Bhabha',
      rank: 'Nuclear Physicist & Institution Builder',
      service: 'Atomic Energy Commission / TIFR',
      lifespan: '30 Oct 1909 – 24 Jan 1966',
      image: 'assets/images/heroes/homi-bhabha.jpg',
      alt: '1960s archival portrait of Dr. Homi J. Bhabha',
      shortBio: 'Founding architect of India’s atomic research institutions and modern scientific infrastructure.',
      contributions: 'Established the Tata Institute of Fundamental Research (TIFR) and the Atomic Energy Establishment at Trombay (later renamed Bhabha Atomic Research Centre), mentoring an entire generation of Indian physicists.',
      achievements: ['Padma Bhushan (1954)', 'Fellow of the Royal Society (FRS)', 'BARC named in his honour'],
      context: 'Advocated domestic scientific capability so independent India could harness physics and energy for long-term national development.',
      source: { label: 'Public Historical Records (DAE / IISc)', url: 'https://www.drishtiias.com/blog/homi-bhabha-and-his-contributions' },
      photoCredit: 'Mondadori Publishers · Public domain'
    },
    {
      id: 'gurbachan-salaria',
      group: 'Peacekeeping & Humanitarian Contributors',
      name: 'Captain Gurbachan Singh Salaria, PVC',
      rank: 'Captain',
      service: 'Indian Army (3/1 Gorkha Rifles · UN ONUC)',
      lifespan: '29 Nov 1935 – 5 Dec 1961',
      image: 'assets/images/heroes/gurbachan-salaria.jpg',
      alt: 'Official Indian Army portrait of Captain Gurbachan Singh Salaria, PVC',
      shortBio: 'The first NDA alumnus and the only UN Peacekeeper to be awarded India’s Param Vir Chakra.',
      contributions: 'Serving with India’s 99th Infantry Brigade under the United Nations Operation in the Congo (ONUC), he led his unit during Operation Unokat on 5 December 1961 to prevent the encirclement of UN Headquarters in Élisabethville.',
      achievements: ['Param Vir Chakra (Posthumous, 1961)', 'First NDA Alumnus PVC', 'Only UN Peacekeeper PVC'],
      context: 'In January 2023, one of 21 islands in the Andaman & Nicobar group named after PVC awardees was dedicated as Salaria Island.',
      source: { label: 'District Pathankot Official Portal (Govt of Punjab)', url: 'https://pathankot.nic.in/important-personality/' },
      photoCredit: 'Indian Army · GODL-India'
    },
    {
      id: 'indian-un-peacekeepers',
      group: 'Peacekeeping & Humanitarian Contributors',
      name: 'Indian UN Peacekeeping Contingents',
      rank: 'Collective National Tribute',
      service: 'Army · Police · Medical · Engineering (UN)',
      lifespan: '1950s – Present',
      image: 'assets/images/history/national-war-memorial.jpg',
      alt: 'National War Memorial honouring Indian service and sacrifice',
      shortBio: 'One of the largest and oldest contributors of blue-helmet peacekeepers, doctors, engineers, and observers worldwide.',
      contributions: 'Served across Korea, Egypt (UNEF I), Congo (ONUC), Lebanon (UNIFIL), South Sudan (UNMISS), and DR Congo (MONUSCO). In 2007, India deployed the world’s first all-female Formed Police Unit to Liberia.',
      achievements: ['2007 Historic All-Female FPU (Liberia)', 'Decades of Humanitarian & Medical Missions'],
      context: 'Reflects India’s enduring commitment to international peace, humanitarian protection, and multilateral cooperation.',
      source: { label: 'United Nations Peacekeeping', url: 'https://peacekeeping.un.org/' },
      photoCredit: 'National War Memorial archive photo (CC)'
    }
  ];

  /**
   * Interactive History Timeline (1947–2026) — Filterable by Decade/Year & Category
   */
  const TIMELINE_EVENTS = [
    {
      id: 'tl-2026-leadership',
      date: 'May–Dec 2026',
      yearNum: 2026,
      decade: '2020s',
      category: 'Institutional',
      title: 'Tri-Service Leadership Transitions & INS Amini Commissioning',
      desc: 'India welcomed Gen. N. S. Raja Subramani (CDS), Adm. Krishna Swaminathan (CNS), Gen. Dhiraj Seth (COAS), and ACM Ashutosh Dixit (CAS). On 18 Dec 2026, indigenous shallow-water craft INS Amini and DSC A22 joined the Indian Navy.',
      source: 'PIB India (PRID 2351841)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2351841'
    },
    {
      id: 'tl-2026-gaganyaan',
      date: 'December 2026',
      yearNum: 2026,
      decade: '2020s',
      category: 'Defence Science',
      title: 'IAF–ISRO Gaganyaan Recovery Parachute Testing',
      desc: 'Indian Air Force and ISRO conducted joint recovery-system tests supporting India’s human spaceflight mission, showcasing civil-military aerospace cooperation.',
      source: 'Indian Air Force (@IAF_MCC)',
      url: 'https://x.com/IAF_MCC'
    },
    {
      id: 'tl-2025-brahma',
      date: 'March 2025',
      yearNum: 2025,
      decade: '2020s',
      category: 'National Events',
      title: 'Operation Brahma (Myanmar) & Operation Sagar Bandhu (Sri Lanka)',
      desc: 'Tri-service humanitarian missions delivered 750 MT of earthquake relief to Myanmar (with a 60-bed field hospital treating 2,500+ patients) and 1,058 tonnes of cyclone relief plus a Bailey bridge to Sri Lanka in late 2025.',
      source: 'PIB India (PRID 2228319)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228319'
    },
    {
      id: 'tl-2025-sindoor',
      date: 'May 2025',
      yearNum: 2025,
      decade: '2020s',
      category: 'Historical',
      title: 'Operation Sindoor (High-Level Historical Context)',
      desc: 'Following the April 2025 Pahalgam attack on civilians, official MoD and MEA briefings documented coordinated tri-service actions in May 2025 prior to DGMO-level talks halting operations on 10–12 May 2025.',
      source: 'PIB India (PRID 2129453)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2129453'
    },
    {
      id: 'tl-2022-vikrant',
      date: '2 September 2022',
      yearNum: 2022,
      decade: '2020s',
      category: 'Defence Science',
      title: 'Commissioning of Indigenous INS Vikrant (IAC-1)',
      desc: 'India’s first indigenously designed and constructed aircraft carrier entered service at Kochi, marking a landmark in Indian naval architecture and shipyard engineering.',
      source: 'PIB India / Indian Navy (2022)',
      url: 'https://www.pib.gov.in/'
    },
    {
      id: 'tl-2021-nda-women',
      date: '2021',
      yearNum: 2021,
      decade: '2020s',
      category: 'Institutional',
      title: 'National Defence Academy Opens to Women Cadets',
      desc: 'A landmark institutional milestone expanding equal-opportunity officer training pathways across the Army, Navy, and Air Force.',
      source: 'Ministry of Defence Annual Reports',
      url: 'https://mod.gov.in/'
    },
    {
      id: 'tl-2020-cds-sparsh',
      date: '2020',
      yearNum: 2020,
      decade: '2020s',
      category: 'Institutional',
      title: 'Chief of Defence Staff Office & SPARSH Digital Pension Portal',
      desc: 'India instituted the office of the Chief of Defence Staff (Jan 2020) for tri-service coordination and launched SPARSH (Oct 2020) to streamline pensions for over 31 lakh veterans.',
      source: 'PIB India (PRID 2210549)',
      url: 'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2210549'
    },
    {
      id: 'tl-2019-nwm',
      date: 'February 2019',
      yearNum: 2019,
      decade: '2010s',
      category: 'National Events',
      title: 'National War Memorial Dedicated in New Delhi',
      desc: 'Inaugurated near India Gate, the memorial honours fallen Armed Forces personnel since Independence and hosts Param Yodha Sthal featuring busts of all 21 PVC awardees.',
      image: 'assets/images/history/national-war-memorial.jpg',
      source: 'National War Memorial Official Portal',
      url: 'https://nationalwarmemorial.gov.in/'
    },
    {
      id: 'tl-2018-idex',
      date: 'April 2018',
      yearNum: 2018,
      decade: '2010s',
      category: 'Defence Science',
      title: 'Launch of Innovations for Defence Excellence (iDEX)',
      desc: 'Established under the Defence Innovation Organisation to bring startups, MSMEs, and academic researchers into India’s public R&D ecosystem.',
      source: 'PIB India (PRID 1541026)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1541026'
    },
    {
      id: 'tl-2015-maitri-rahat',
      date: 'April 2015',
      yearNum: 2015,
      decade: '2010s',
      category: 'National Events',
      title: 'Operations Rahat (Yemen) & Maitri (Nepal Earthquake)',
      desc: 'India’s Armed Forces rescued 4,741 Indians and 1,947 foreign nationals from Yemen and evacuated 11,200 people following the 2015 Nepal earthquake.',
      source: 'PIB India (relid 133723 / PRID 2228319)',
      url: 'https://www.pib.gov.in/newsite/printrelease.aspx?relid=133723'
    },
    {
      id: 'tl-2007-liberia',
      date: '2007',
      yearNum: 2007,
      decade: '2000s',
      category: 'National Events',
      title: 'World’s First All-Female UN Formed Police Unit',
      desc: 'India deployed the first-ever all-female Formed Police Unit to the United Nations peacekeeping mission in Liberia, earning global recognition.',
      source: 'United Nations Peacekeeping',
      url: 'https://peacekeeping.un.org/'
    },
    {
      id: 'tl-2004-tsunami',
      date: 'December 2004',
      yearNum: 2004,
      decade: '2000s',
      category: 'National Events',
      title: 'Indian Ocean Tsunami Tri-Service Relief Response',
      desc: 'Marked a watershed moment in India’s modern HADR framework, uniting Army, Navy, Air Force, and Coast Guard across domestic and regional relief missions.',
      source: 'PIB India (PRID 2228319)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228319'
    },
    {
      id: 'tl-1999-kargil',
      date: 'May–July 1999',
      yearNum: 1999,
      decade: '1990s',
      category: 'Historical',
      title: 'Kargil Conflict (Operation Vijay & Safed Sagar)',
      desc: 'High-altitude joint campaign to restore peaks overlooking the Kargil–Dras corridor; concluded on 26 July 1999 (Kargil Vijay Diwas).',
      image: 'assets/images/history/war-1999.jpg',
      source: 'Kargil Review Committee Report (2000)',
      url: 'https://mod.gov.in/'
    },
    {
      id: 'tl-1998-techday',
      date: '11 May 1998',
      yearNum: 1998,
      decade: '1990s',
      category: 'Defence Science',
      title: 'National Technology Day Commemoration Milestone',
      desc: '11 May was designated National Technology Day to commemorate India’s indigenous scientific and technological milestones, including Pokhran-II.',
      source: 'Government of India Public Records',
      url: 'https://dst.gov.in/'
    },
    {
      id: 'tl-1984-meghdoot',
      date: 'April 1984',
      yearNum: 1984,
      decade: '1980s',
      category: 'Historical',
      title: 'Operation Meghdoot (Siachen Glacier)',
      desc: 'Joint Army–Air Force deployment to the Saltoro Ridge overlooking Siachen Glacier, establishing resilience in extreme high-altitude conditions.',
      image: 'assets/images/history/siachen-1984.jpg',
      source: 'Indian Army & IAF Heritage Archives',
      url: 'https://mod.gov.in/'
    },
    {
      id: 'tl-1980-slv3',
      date: '18 July 1980',
      yearNum: 1980,
      decade: '1980s',
      category: 'Defence Science',
      title: 'SLV-3 Launches Rohini Satellite',
      desc: 'Under Prof. Satish Dhawan and Project Director Dr. A. P. J. Abdul Kalam, India’s first indigenous satellite launch vehicle placed Rohini into orbit.',
      source: 'ISRO Official Archives',
      url: 'https://www.isro.gov.in/'
    },
    {
      id: 'tl-1971-war',
      date: '3–16 December 1971',
      yearNum: 1971,
      decade: '1970s',
      category: 'Historical',
      title: '1971 Indo-Pak War & Vijay Diwas',
      desc: 'Fast, coordinated 13-day tri-service conflict ending with the Instrument of Surrender in Dhaka on 16 December 1971 and the birth of Bangladesh.',
      image: 'assets/images/history/war-1971.jpg',
      source: 'National War Memorial / MoD Official Records',
      url: 'https://nationalwarmemorial.gov.in/'
    },
    {
      id: 'tl-1969-isro',
      date: '15 August 1969',
      yearNum: 1969,
      decade: '1960s',
      category: 'Defence Science',
      title: 'Indian Space Research Organisation (ISRO) Founded',
      desc: 'Championed by Dr. Vikram Sarabhai, ISRO unified India’s space research programme toward communications, meteorology, earth observation, and exploration.',
      source: 'ISRO Official Archives',
      url: 'https://www.isro.gov.in/'
    },
    {
      id: 'tl-1965-war',
      date: 'Aug–Sep 1965',
      yearNum: 1965,
      decade: '1960s',
      category: 'Historical',
      title: 'Indo-Pak War of 1965',
      desc: 'Major conflict across Kashmir and Punjab plains ending with a UN ceasefire on 23 September 1965 and the January 1966 Tashkent Agreement.',
      image: 'assets/images/history/war-1965.jpg',
      source: 'MoD History Division',
      url: 'https://mod.gov.in/'
    },
    {
      id: 'tl-1962-war',
      date: 'Oct–Nov 1962',
      yearNum: 1962,
      decade: '1960s',
      category: 'Historical',
      title: 'Sino-Indian War & Mountain Modernisation',
      desc: 'Himalayan border conflict in Ladakh and NEFA (Arunachal Pradesh) that prompted sweeping upgrades to mountain logistics, border roads, and domestic R&D.',
      image: 'assets/images/history/war-1962.jpg',
      source: 'MoD Historical Assessments',
      url: 'https://mod.gov.in/'
    },
    {
      id: 'tl-1961-congo-pvc',
      date: '5 December 1961',
      yearNum: 1961,
      decade: '1960s',
      category: 'Gallantry & Awards',
      title: 'Capt. Gurbachan Singh Salaria Awarded PVC (UN ONUC)',
      desc: 'Serving with India’s peacekeeping brigade in Congo, Capt. Salaria became the only UN peacekeeper awarded India’s Param Vir Chakra (posthumous).',
      source: 'District Pathankot Official Portal',
      url: 'https://pathankot.nic.in/important-personality/'
    },
    {
      id: 'tl-1958-drdo',
      date: '1958',
      yearNum: 1958,
      decade: '1950s',
      category: 'Defence Science',
      title: 'DRDO Formed to Advance Self-Reliant Research',
      desc: 'Merged existing technical establishments to create the Defence Research and Development Organisation under the Ministry of Defence.',
      image: 'assets/images/indigenous/drdo-bhavan.jpg',
      source: 'DRDO Official Portal',
      url: 'https://www.drdo.gov.in/'
    },
    {
      id: 'tl-1950-pvc',
      date: '26 January 1950',
      yearNum: 1950,
      decade: '1950s',
      category: 'Gallantry & Awards',
      title: 'Institution of Param Vir Chakra, MVC & Vir Chakra',
      desc: 'India’s wartime gallantry awards were formally instituted on the first Republic Day (with effect from 15 August 1947), followed by peacetime awards in 1952.',
      source: 'Ministry of Defence — Gallantry Awards',
      url: 'https://gallantryawards.gov.in/'
    },
    {
      id: 'tl-1949-army-day',
      date: '15 January 1949',
      yearNum: 1949,
      decade: '1940s',
      category: 'Institutional',
      title: 'First Indian Commander-in-Chief (Army Day)',
      desc: 'General (later Field Marshal) K. M. Cariappa assumed command of the Indian Army, an annual milestone celebrated across India as Army Day.',
      source: 'Indian Army Official Heritage',
      url: 'https://mod.gov.in/'
    },
    {
      id: 'tl-1947-jk',
      date: 'Oct 1947 – Jan 1949',
      yearNum: 1947,
      decade: '1940s',
      category: 'Historical',
      title: 'First Indo-Pak War (Jammu & Kashmir)',
      desc: 'Independent India’s first joint Army–Air Force campaign following the October 1947 accession of Jammu & Kashmir; concluded with a UN ceasefire in January 1949.',
      image: 'assets/images/history/war-1947.jpg',
      source: 'MoD History Division',
      url: 'https://mod.gov.in/'
    }
  ];

  /**
   * Curated Verified News & Updates — 6 Required Categories
   * Explicitly curated static archive (NOT claimed as a live news feed).
   */
  const CURATED_NEWS = [
    {
      id: 'news-amini-2026',
      category: 'Official Announcements',
      date: '19 DEC 2026',
      title: 'Indian Navy Commissions INS Amini & DSC A22 at Visakhapatnam',
      summary: 'Built by Indian shipyards GRSE Kolkata and TRSL, INS Amini and Diving Support Craft DSC A22 formally joined the Eastern Seaboard, highlighting indigenous marine engineering.',
      source: 'PIB India (PRID 2351841)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2351841'
    },
    {
      id: 'news-gaganyaan-2026',
      category: 'Research & Innovation',
      date: '16 DEC 2026',
      title: 'IAF & ISRO Conduct Joint Gaganyaan Recovery System Testing',
      summary: 'The Indian Air Force shared updates on joint parachute recovery testing with ISRO in preparation for India’s upcoming human spaceflight mission.',
      source: 'Indian Air Force (@IAF_MCC)',
      url: 'https://x.com/IAF_MCC'
    },
    {
      id: 'news-vijay-diwas-2026',
      category: 'Official Announcements',
      date: '16 DEC 2026',
      title: '55th Vijay Diwas: Armed Forces Honour 1971 War Heroes',
      summary: 'On the 55th anniversary of the 1971 victory, India’s Army, Navy, and Air Force paid tribute to the courage, sacrifice, and tri-service solidarity of 1971.',
      source: 'Indian Army (@adgpi)',
      url: 'https://x.com/adgpi'
    },
    {
      id: 'news-c130j-rescue-2026',
      category: 'Humanitarian Missions',
      date: '14 DEC 2026',
      title: 'IAF Airlifts Specialised Mine Rescue Team to West Bengal',
      summary: 'Responding to the Chinakuri Mine emergency, an IAF transport aircraft flew a 24-member specialised rescue team and oxygen gear from Nagpur to Durgapur.',
      source: 'Indian Air Force (@IAF_MCC)',
      url: 'https://x.com/IAF_MCC'
    },
    {
      id: 'news-drdo-conf-2026',
      category: 'Research & Innovation',
      date: '30 NOV 2026',
      title: '42nd DRDO Directors’ Conference Emphasises Industry & Academia R&D',
      summary: 'In New Delhi, the Defence Minister urged DRDO laboratory directors to deepen collaboration with Indian academia, startups, and private-sector researchers.',
      source: 'PIB India (PRID 2343938)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2343938'
    },
    {
      id: 'news-tot-2026',
      category: 'Defence Policy',
      date: '25 AUG 2026',
      title: 'MoD Approves Technology Transfer of Non-Nuclear DRDO Systems',
      summary: 'Policy clearance enables transfer of selected non-nuclear laboratory designs to Indian manufacturers, strengthening domestic industrial capability.',
      source: 'PIB India (PRID 2303014)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2303014'
    },
    {
      id: 'news-production-2026',
      category: 'Defence Policy',
      date: '17 JUN 2026',
      title: 'Domestic Defence Production Reaches ₹1.78 Lakh Crore in FY 2025–26',
      summary: 'PIB factsheets record sustained growth in Indian domestic manufacturing and research investment, reflecting long-term self-reliance policy goals.',
      source: 'PIB India (PRID 2273854)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2273854'
    },
    {
      id: 'news-hadr-report-2026',
      category: 'Humanitarian Missions',
      date: '15 FEB 2026',
      title: 'PIB Releases Overview of Armed Forces Humanitarian & Disaster Relief',
      summary: 'Comprehensive official release documenting Operation Brahma (Myanmar), Operation Sagar Bandhu (Sri Lanka), and 2025 domestic flood and landslide rescues across 10 states.',
      source: 'PIB India (PRID 2228319)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228319'
    },
    {
      id: 'news-veterans-2026',
      category: "Veterans' Welfare",
      date: '01 JAN 2026',
      title: 'SPARSH Reaches 31.69 Lakh Pensioners; ECHS Doorstep Medicine Rollout',
      summary: 'MoD Year of Reforms 2025 summary confirms doorstep medicine delivery for infirm veterans aged 70+, eSeHAT tele-medicine, AYUSH options, and enhanced welfare grants.',
      source: 'PIB India (PRID 2210549)',
      url: 'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2210549'
    },
    {
      id: 'news-security-2025',
      category: 'National Security Developments',
      date: '12 MAY 2025',
      title: 'DGMO-Level Talks Follow May 2025 Tri-Service Actions',
      summary: 'High-level official briefings by MoD and MEA confirmed coordinated actions under Operation Sindoor and subsequent DGMO talks halting military operations.',
      source: 'PIB India (PRID 2129453)',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2129453'
    }
  ];

  const NEWS_CATEGORIES = [
    'All',
    'Defence Policy',
    'Research & Innovation',
    'National Security Developments',
    "Veterans' Welfare",
    'Humanitarian Missions',
    'Official Announcements'
  ];

  /**
   * Educational Articles for Global Search, Related Articles & Bookmarks
   */
  const ARTICLES = [
    {
      id: 'art-hadr-legacy',
      type: 'Article',
      title: 'Beyond Borders: India’s Humanitarian & Disaster Relief Tradition',
      summary: 'How the Army, Air Force, and Navy act as first responders across Himalayan floods, cyclones, earthquakes, and global evacuations.',
      url: 'pages/army.html#hadr-section',
      category: 'Humanitarian'
    },
    {
      id: 'art-space-defence',
      type: 'Article',
      title: 'Space Science & Earth Observation for National Resilience',
      summary: 'From Dr. Vikram Sarabhai’s founding vision to NavIC navigation and joint ISRO–IAF Gaganyaan recovery testing.',
      url: 'pages/science.html#topic-satellite-technology',
      category: 'Science'
    },
    {
      id: 'art-gallantry-guide',
      type: 'Article',
      title: 'Understanding India’s Wartime & Peacetime Gallantry Awards',
      summary: 'Official order of precedence from Param Vir Chakra to Shaurya Chakra, instituted between 1950 and 1952.',
      url: 'pages/history.html#gallantry-awards',
      category: 'History'
    },
    {
      id: 'art-un-peacekeeping',
      type: 'Article',
      title: 'Seven Decades of Blue Helmets: India in UN Peacekeeping',
      summary: 'From Korea and Congo (1961) to Liberia’s historic all-female unit (2007) and current missions worldwide.',
      url: 'pages/history.html#peacekeeping-box',
      category: 'Peacekeeping'
    },
    {
      id: 'art-idex-ecosystem',
      type: 'Article',
      title: 'Inside iDEX & India’s Collaborative R&D Ecosystem',
      summary: 'How startups, universities, DRDO laboratories, and public shipyards collaborate on scientific innovation.',
      url: 'pages/science.html#topic-defence-institutions',
      category: 'Science'
    },
    {
      id: 'art-cyber-hygiene',
      type: 'Article',
      title: 'Digital Resilience & Everyday Cybersecurity Awareness',
      summary: 'Core concepts of critical infrastructure protection, phishing awareness, and public cyber hygiene in India.',
      url: 'pages/science.html#topic-cybersecurity-awareness',
      category: 'Science'
    }
  ];

  const SOURCES_DIRECTORY = [
    {
      group: 'Official Government & Institutional Portals',
      items: [
        { name: 'Press Information Bureau (PIB India)', url: 'https://www.pib.gov.in/', desc: 'Official press releases, Year of Reforms reviews, HADR briefings, and commissioning announcements.' },
        { name: 'Ministry of Defence (Government of India)', url: 'https://mod.gov.in/', desc: 'Annual reports, institutional mandate, and public policy publications.' },
        { name: 'DRDO (Defence Research & Development Organisation)', url: 'https://www.drdo.gov.in/', desc: 'Public laboratory overviews, science initiatives, and research programmes.' },
        { name: 'ISRO (Indian Space Research Organisation)', url: 'https://www.isro.gov.in/', desc: 'Launch history, satellite technology, earth observation, and human spaceflight milestones.' },
        { name: 'National War Memorial, New Delhi', url: 'https://nationalwarmemorial.gov.in/', desc: 'Memorial structure, Param Yodha Sthal, and official remembrance records.' },
        { name: 'Gallantry Awards Portal', url: 'https://gallantryawards.gov.in/', desc: 'Official citations and order of precedence for wartime and peacetime decorations.' }
      ]
    },
    {
      group: 'Innovation, Industry & Cyber Resilience',
      items: [
        { name: 'Department of Defence Production / iDEX', url: 'https://www.ddpmod.gov.in/en/offerings/innovations', desc: 'Innovations for Defence Excellence (iDEX) ecosystem and public policy milestones.' },
        { name: 'Hindustan Aeronautics Limited (HAL)', url: 'https://hal-india.co.in/', desc: 'Aerospace engineering heritage and public institutional milestones.' },
        { name: 'CERT-In (Indian Computer Emergency Response Team)', url: 'https://www.cert-in.org.in/', desc: 'National cybersecurity advisories and public cyber-hygiene resources.' }
      ]
    },
    {
      group: 'International & Historical Archives',
      items: [
        { name: 'United Nations Peacekeeping', url: 'https://peacekeeping.un.org/', desc: 'Public records of India’s troop, medical, engineering, and police contributions to UN missions.' },
        { name: 'Wikimedia Commons & GODL-India', url: 'https://commons.wikimedia.org/', desc: 'Licensed archival photographs, Rashtrapati Bhavan portraits, and National War Memorial busts with full attribution.' }
      ]
    }
  ];

  /**
   * 10 Clean Category Cards for the Homepage Curved-Gallery Stage.
   * Clicking any card opens a nested sub-category drill-down menu
   * instead of mixing tanks, ships, and rifles directly in the center stage.
   */
  const CATEGORY_CARDS = [
    {
      id: 'cat-army',
      code: 'INDIAN ARMY',
      name: 'Indian Army',
      kicker: 'LAND FORCES · 9 SUB-CATEGORIES · 45 PLATFORMS',
      image: 'assets/images/categories/cat-army.jpg',
      logo: 'assets/logos/indian-army.svg',
      url: 'pages/army.html',
      cta: 'OPEN ARMY ARCHIVE →',
      secondaryUrl: 'pages/army.html?tab=overview',
      secondaryLabel: 'OVERVIEW & HADR',
      desc: 'Explore the Indian Army cleanly by nested category — Small Arms, Launchers, Tanks, Artillery, Missiles, Air Defence, Drones, and institutional HADR heritage.',
      subcategories: [
        { label: 'Overview & HADR', meta: 'Commands · Traditions · Relief', url: 'pages/army.html?tab=overview' },
        { label: 'Small Arms & Guns', meta: '26 verified platforms', url: 'pages/army.html?cat=Small+Arms+%26+Guns' },
        { label: 'Launchers', meta: '4 systems (UBGL & Anti-armour)', url: 'pages/army.html?cat=Launchers' },
        { label: 'Tanks', meta: '2 Main Battle Tanks', url: 'pages/army.html?cat=Tanks' },
        { label: 'Armoured Vehicles', meta: '2 Infantry carriers', url: 'pages/army.html?cat=Armoured+Vehicles' },
        { label: 'Artillery & Rockets', meta: '4 Howitzers & MLRS', url: 'pages/army.html?cat=Artillery+%26+Rockets' },
        { label: 'Missile Systems', meta: '3 Strategic & tactical', url: 'pages/army.html?cat=Missile+Systems' },
        { label: 'Air Defence Systems', meta: '2 SAM shields', url: 'pages/army.html?cat=Air+Defence+Systems' },
        { label: 'Drones & UAVs', meta: '1 Reconnaissance UAV', url: 'pages/army.html?cat=Drones+%26+UAVs' },
        { label: 'Military Transport', meta: '1 Logistics fleet', url: 'pages/army.html?cat=Military+Transport' }
      ]
    },
    {
      id: 'cat-airforce',
      code: 'AIR FORCE',
      name: 'Indian Air Force',
      kicker: 'AIR & SPACE · 5 SUB-CATEGORIES · 11 PLATFORMS',
      image: 'assets/images/categories/cat-airforce.jpg',
      logo: 'assets/logos/indian-airforce.svg',
      url: 'pages/airforce.html',
      cta: 'OPEN IAF ARCHIVE →',
      secondaryUrl: 'pages/airforce.html?tab=overview',
      secondaryLabel: 'OVERVIEW & HADR',
      desc: 'Browse the Indian Air Force neatly by role — Fighter Jets, Strategic Airlift, High-Altitude Helicopters, Airborne Radars, Missiles, and ISRO Gaganyaan heritage.',
      subcategories: [
        { label: 'Overview & HADR', meta: 'Commands · Airlift · Space', url: 'pages/airforce.html?tab=overview' },
        { label: 'Fighter Aircraft', meta: '4 Multi-role jets', url: 'pages/airforce.html?cat=Fighter+Aircraft' },
        { label: 'Transport Aircraft', meta: '2 Heavy & tactical airlift', url: 'pages/airforce.html?cat=Transport+Aircraft' },
        { label: 'Helicopters', meta: '3 Attack & heavy-lift', url: 'pages/airforce.html?cat=Helicopters' },
        { label: 'Airborne Surveillance & Radar', meta: '1 Indigenous AEW&C', url: 'pages/airforce.html?cat=Airborne+Surveillance+%26+Radar' },
        { label: 'Missile Systems', meta: '1 Indigenous BVRAAM', url: 'pages/airforce.html?cat=Missile+Systems' }
      ]
    },
    {
      id: 'cat-navy',
      code: 'INDIAN NAVY',
      name: 'Indian Navy',
      kicker: 'MARITIME · 5 SUB-CATEGORIES · 10 PLATFORMS',
      image: 'assets/images/categories/cat-navy.jpg',
      logo: 'assets/logos/indian-navy.svg',
      url: 'pages/navy.html',
      cta: 'OPEN NAVY ARCHIVE →',
      secondaryUrl: 'pages/navy.html?tab=overview',
      secondaryLabel: 'OVERVIEW & HADR',
      desc: 'Navigate India’s blue-water Navy by fleet category — Aircraft Carriers, Destroyers, Stealth Frigates, Submarines, Maritime Aviation, and Indian Ocean HADR.',
      subcategories: [
        { label: 'Overview & HADR', meta: 'Commands · Hydrography · Relief', url: 'pages/navy.html?tab=overview' },
        { label: 'Aircraft Carriers', meta: '2 Flagship carriers', url: 'pages/navy.html?cat=Aircraft+Carriers' },
        { label: 'Destroyers', meta: '2 Guided-missile classes', url: 'pages/navy.html?cat=Destroyers' },
        { label: 'Frigates & Corvettes', meta: '2 Stealth & ASW classes', url: 'pages/navy.html?cat=Frigates+%26+Corvettes' },
        { label: 'Submarines', meta: '2 Strategic & conventional', url: 'pages/navy.html?cat=Submarines' },
        { label: 'Naval Aircraft & Helicopters', meta: '2 Maritime patrol & ASW', url: 'pages/navy.html?cat=Naval+Aircraft+%26+Helicopters' }
      ]
    },
    {
      id: 'cat-science',
      code: 'DEF SCIENCE',
      name: 'Defence Science & Innovation',
      kicker: 'EDUCATION · 8 RESEARCH DOMAINS · R&D',
      image: 'assets/images/categories/cat-science.jpg',
      logo: 'assets/logos/isro.svg',
      url: 'pages/science.html',
      cta: 'EXPLORE ALL 8 DOMAINS →',
      secondaryUrl: 'pages/sources.html#institutions',
      secondaryLabel: 'R&D INSTITUTIONS',
      desc: 'High-level, non-operational explainers covering aerospace, radar, satellites, AI, robotics, cybersecurity awareness, research labs, and Aatmanirbhar Bharat innovation.',
      subcategories: [
        { label: 'Aerospace Engineering', meta: 'Composites · Flight control', url: 'pages/science.html#topic-aerospace-engineering' },
        { label: 'Radar & Communications', meta: 'Spectrum · Phased array', url: 'pages/science.html#topic-radar-communications' },
        { label: 'Defence Institutions', meta: 'DRDO · HAL · iDEX', url: 'pages/science.html#topic-defence-institutions' },
        { label: 'Satellite Technology', meta: 'NavIC · Earth observation', url: 'pages/science.html#topic-satellite-technology' },
        { label: 'Artificial Intelligence', meta: 'Diagnostics · Maintenance', url: 'pages/science.html#topic-ai-research' },
        { label: 'Robotics & Assistive', meta: 'Rescue · Inspection', url: 'pages/science.html#topic-robotics-autonomous' },
        { label: 'Cybersecurity Awareness', meta: 'Hygiene · CERT-In', url: 'pages/science.html#topic-cybersecurity-awareness' },
        { label: 'Indigenous Innovation', meta: 'Startups · Shipyards', url: 'pages/science.html#topic-indigenous-innovation' }
      ]
    },
    {
      id: 'cat-equipment',
      code: 'EQUIPMENT',
      name: 'Full Equipment Catalogue',
      kicker: '66 PLATFORMS · ALL 66 PHOTOGRAPHED · SEARCH & FILTER',
      image: 'assets/images/categories/cat-equipment.jpg',
      logo: null,
      url: 'pages/equipment.html',
      cta: 'OPEN FULL CATALOGUE →',
      secondaryUrl: 'pages/equipment.html?service=army',
      secondaryLabel: 'ARMY CATALOGUE (45)',
      desc: 'Search and filter every restored platform across Indian Army, Air Force, and Navy with status badges, photo attributions, and complete source-linked dossiers.',
      subcategories: [
        { label: 'All Platforms', meta: '66 photographed entries', url: 'pages/equipment.html' },
        { label: 'Indian Army', meta: '45 platforms · 9 categories', url: 'pages/equipment.html?service=army' },
        { label: 'Indian Air Force', meta: '11 platforms · 5 categories', url: 'pages/equipment.html?service=airforce' },
        { label: 'Indian Navy', meta: '10 platforms · 5 categories', url: 'pages/equipment.html?service=navy' },
        { label: 'In Service', meta: 'Active inventory', url: 'pages/equipment.html?status=In+service' },
        { label: 'Ordered / Planned', meta: 'Contracted & upcoming', url: 'pages/equipment.html?status=Ordered' }
      ]
    },
    {
      id: 'cat-heroes',
      code: 'HEROES',
      name: 'Heroes of Bharat',
      kicker: '14 VERIFIED PROFILES · ALL 14 PORTRAITS',
      image: 'assets/images/categories/cat-heroes.jpg',
      logo: null,
      url: 'pages/heroes.html',
      cta: 'VIEW ALL 14 PROFILES →',
      secondaryUrl: 'pages/history.html#gallantry-awards',
      secondaryLabel: 'GALLANTRY AWARDS',
      desc: 'Honouring five-star military leaders, Param Vir Chakra awardees, pioneering scientists, nation builders, and UN peacekeepers with verified biographies and portraits.',
      subcategories: [
        { label: 'Military Leaders', meta: 'Cariappa · Manekshaw · Arjan Singh · Katari', url: 'pages/heroes.html?group=Military+Leaders' },
        { label: 'Gallantry Awardees', meta: 'Somnath Sharma · Vikram Batra · Yogendra Yadav', url: 'pages/heroes.html?group=Gallantry+Award+Recipients' },
        { label: 'Defence Scientists', meta: 'Kalam · Sarabhai · Dhawan · Tessy Thomas', url: 'pages/heroes.html?group=Defence+Scientists' },
        { label: 'National Contributors', meta: 'Dr. Homi J. Bhabha', url: 'pages/heroes.html?group=National+Contributors' },
        { label: 'UN Peacekeepers', meta: 'Capt. Salaria PVC · Contingents', url: 'pages/heroes.html?group=Peacekeeping+%26+Humanitarian+Contributors' }
      ]
    },
    {
      id: 'cat-history',
      code: 'TIMELINE',
      name: 'Interactive History Timeline',
      kicker: '1947–2026 · 25 MILESTONES · FILTERABLE',
      image: 'assets/images/categories/cat-history.jpg',
      logo: null,
      url: 'pages/history.html',
      cta: 'OPEN FULL TIMELINE →',
      secondaryUrl: 'pages/history.html#defence-days',
      secondaryLabel: 'DEFENCE DAYS',
      desc: 'Travel chronologically through India’s post-Independence defence history, institutional milestones, space and science breakthroughs, and gallantry honours.',
      subcategories: [
        { label: 'All Milestones (1947–2026)', meta: '25 verified events', url: 'pages/history.html' },
        { label: 'Historical', meta: 'Defining campaigns & moments', url: 'pages/history.html?cat=Historical' },
        { label: 'Institutional', meta: 'Commands, CDS, NDA, SPARSH', url: 'pages/history.html?cat=Institutional' },
        { label: 'Defence Science', meta: 'ISRO, DRDO, INS Vikrant', url: 'pages/history.html?cat=Defence+Science' },
        { label: 'Gallantry & Awards', meta: 'PVC, Ashoka Chakra history', url: 'pages/history.html?cat=Gallantry+%26+Awards' },
        { label: 'National Events & HADR', meta: 'Relief & humanitarian missions', url: 'pages/history.html?cat=National+Events' }
      ]
    },
    {
      id: 'cat-news',
      code: 'NEWS FEED',
      name: 'Curated Verified News',
      kicker: '6 CATEGORIES · DATED & SOURCE-LINKED',
      image: 'assets/images/categories/cat-news.jpg',
      logo: null,
      url: 'pages/news.html',
      cta: 'OPEN NEWS ARCHIVE →',
      secondaryUrl: 'pages/news.html#official-handles',
      secondaryLabel: 'OFFICIAL X FEEDS',
      desc: 'Static curated summaries of official PIB, MoD, and Armed Forces announcements — clearly dated, never fabricated, always linked directly to primary sources.',
      subcategories: [
        { label: 'Defence Policy', meta: 'Reforms & official briefs', url: 'pages/news.html?cat=Defence+Policy' },
        { label: 'Research & Innovation', meta: 'DRDO · iDEX · Industry', url: 'pages/news.html?cat=Research+%26+Innovation' },
        { label: 'National Security Developments', meta: 'High-level reporting', url: 'pages/news.html?cat=National+Security+Developments' },
        { label: "Veterans' Welfare", meta: 'SPARSH & support updates', url: 'pages/news.html?cat=Veterans%27+Welfare' },
        { label: 'Humanitarian Missions', meta: 'HADR & relief ops', url: 'pages/news.html?cat=Humanitarian+Missions' },
        { label: 'Official Announcements', meta: 'Commissioning & transitions', url: 'pages/news.html?cat=Official+Announcements' }
      ]
    },
    {
      id: 'cat-sources',
      code: 'SOURCES',
      name: 'Sources, Institutions & Credits',
      kicker: 'PIB · MOD · DRDO · ISRO · COMMONS CREDITS',
      image: 'assets/images/categories/cat-sources.jpg',
      logo: null,
      url: 'pages/sources.html',
      cta: 'VIEW ALL SOURCES →',
      secondaryUrl: 'pages/sources.html#credits',
      secondaryLabel: 'PHOTO CREDITS',
      desc: 'Transparent citations for every factual reference, public institution directory, official emblem acknowledgements, and full Wikimedia Commons licence credits.',
      subcategories: [
        { label: 'Official Portals', meta: 'PIB · MoD · DRDO · ISRO · UN', url: 'pages/sources.html' },
        { label: 'Research Institutions', meta: 'Labs, shipyards & memorials', url: 'pages/sources.html#institutions' },
        { label: 'Media & Photo Credits', meta: '66 equipment · 14 heroes · 5 SVGs', url: 'pages/sources.html#credits' },
        { label: 'Join Pathways', meta: 'Public academy info', url: 'pages/about.html' }
      ]
    },
    {
      id: 'cat-about',
      code: 'ABOUT BDA',
      name: 'About, Policy & Search',
      kicker: 'INDEPENDENT EDUCATIONAL DIGITAL MUSEUM',
      image: 'assets/images/categories/cat-about.jpg',
      logo: null,
      url: 'pages/about.html',
      cta: 'ABOUT THIS ARCHIVE →',
      secondaryUrl: 'pages/search.html',
      secondaryLabel: 'GLOBAL SEARCH',
      desc: 'Learn about the mission, editorial standards, non-affiliation disclaimer, bookmark features, and search across the entire Bharat Defence Archive.',
      subcategories: [
        { label: 'Global Search', meta: 'Search science, heroes, history & gear', url: 'pages/search.html' },
        { label: 'Mission & Editorial Policy', meta: 'Fact verification standards', url: 'pages/about.html' },
        { label: 'Sources & Attribution', meta: 'Full transparency directory', url: 'pages/sources.html' },
        { label: 'Full Equipment Catalogue', meta: '66 restored platforms', url: 'pages/equipment.html' }
      ]
    }
  ];

  function buildSearchIndex() {
    const items = [];
    SCIENCE_TOPICS.forEach((t) => {
      items.push({
        id: `science:${t.id}`,
        type: 'Defence Science',
        title: t.title,
        desc: t.summary,
        url: `pages/science.html#topic-${t.id}`,
        keywords: `${t.domain} ${t.institutions.join(' ')} ${t.concepts.join(' ')}`
      });
    });
    HEROES_EXTENDED.forEach((h) => {
      items.push({
        id: `hero:${h.id}`,
        type: 'Personality',
        title: h.name,
        desc: `${h.rank} · ${h.service} — ${h.shortBio}`,
        url: `pages/heroes.html#hero-${h.id}`,
        keywords: `${h.group} ${h.achievements.join(' ')} ${h.contributions}`
      });
    });
    TIMELINE_EVENTS.forEach((e) => {
      items.push({
        id: `tl:${e.id}`,
        type: 'History',
        title: `${e.date} — ${e.title}`,
        desc: e.desc,
        url: `pages/history.html#${e.id}`,
        keywords: `${e.category} ${e.decade} ${e.source}`
      });
    });
    INSTITUTIONS.forEach((inst) => {
      items.push({
        id: `inst:${inst.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        type: 'Institution',
        title: inst.name,
        desc: `Est. ${inst.established} · ${inst.hq} — ${inst.role}`,
        url: `pages/sources.html#institutions`,
        keywords: `${inst.hq} ${inst.established}`
      });
    });
    ARTICLES.forEach((a) => {
      items.push({
        id: `art:${a.id}`,
        type: 'Article',
        title: a.title,
        desc: a.summary,
        url: a.url,
        keywords: `${a.category}`
      });
    });
    CURATED_NEWS.forEach((n) => {
      items.push({
        id: `news:${n.id}`,
        type: 'Curated News',
        title: n.title,
        desc: `${n.date} · ${n.category} — ${n.summary}`,
        url: `pages/news.html#${n.id}`,
        keywords: `${n.category} ${n.source}`
      });
    });
    if (typeof window !== 'undefined' && window.BDA_DATA && Array.isArray(window.BDA_DATA.EQUIPMENT)) {
      window.BDA_DATA.EQUIPMENT.forEach((eq) => {
        items.push({
          id: `equip:${eq.id}`,
          type: 'Equipment',
          title: eq.name,
          desc: `${eq.serviceLabel} · ${eq.category} — ${eq.shortDesc}`,
          url: `pages/equipment.html?id=${encodeURIComponent(eq.id)}`,
          keywords: `${eq.code} ${eq.subType || ''} ${eq.origin} ${eq.manufacturer} ${eq.statusTag || ''}`
        });
      });
    }
    return items;
  }

  return {
    LAST_REVIEWED,
    CATEGORY_CARDS,
    SCIENCE_TOPICS,
    INSTITUTIONS,
    SERVICE_EDUCATION,
    HEROES_EXTENDED,
    TIMELINE_EVENTS,
    CURATED_NEWS,
    NEWS_CATEGORIES,
    ARTICLES,
    SOURCES_DIRECTORY,
    buildSearchIndex
  };
})();
