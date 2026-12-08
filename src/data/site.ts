// Everything on the home page that is not a project lives here.

export const person = {
  name: 'Fardin Pirjade',
  initials: 'FP',
  tagline: 'Embedded · IoT · PCB · Robotics',
  headline: 'Embedded systems, IoT, PCB design and robotics.',
  intro:
    "I'm Fardin, an electronics engineer who builds complete products, not just parts of them. I design the circuit boards, write the firmware, connect devices to the cloud and program robots, then make everything work together as one system. Every project on this page is real hardware I worked on hands-on, some on my own and many as part of strong engineering teams.",
  location: 'Mumbai, India',
  callsign: 'VU27FP',
  email: 'fardinpirjade76@gmail.com',
  // Leave empty to hide the Call button.
  phone: '+91 95527 42243',
  linkedin: 'https://linkedin.com/in/fardinpirjade-vu27fp',
  github: 'https://github.com/fardin-pirjade',
  resume: '/resume.pdf',
  lastRevised: 'Dec 2026',
};

export const education =
  'Bachelor of Engineering in Electronics and Telecommunication, Atharva College of Engineering, University of Mumbai, 2023 to 2027. CGPA 8.17/10 (Semesters I to VI).';

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'iot', label: 'Embedded and IoT' },
  { id: 'robotics', label: 'Robotics' },
  { id: 'pcb', label: 'PCB design' },
  { id: 'medtech', label: 'Medtech' },
  { id: 'radio', label: 'Radio and space' },
] as const;

// Hero collage. `project` is the slug (file name) of a project; its cover photo is used when present.
export const mosaic = [
  { project: 'air-quality-monitor', label: 'Air quality monitor', big: true },
  { project: 'frc-robots', label: 'FRC robot' },
  { project: 'rehabilitation-devices', label: 'Rehab prototype' },
  { project: 'predictive-maintenance', label: 'Predictive maintenance' },
  { project: 'berlin-u-bahn-tracker', label: 'U-Bahn tracker board' },
  { project: 'satellite-ground-station', label: 'Ground station antennas' },
];

// Quick proof points shown under the hero.
export const highlights = [
  { n: '10+', label: 'hardware projects, from sensor nodes to competition robots' },
  { n: '2', label: 'FRC Regional wins by teams whose robots I worked on' },
  { n: '20+', label: 'physiotherapists reviewed the medical devices I engineered' },
  { n: '1,500+', label: 'students taught robotics across 10+ schools' },
];

// "What I bring" row: the full stack, one engineer.
export const stack = [
  { name: 'Embedded firmware', proof: 'C and C++ on ESP32 and STM32, ESP-IDF, FreeRTOS, drivers and real-time control' },
  { name: 'IoT and connectivity', proof: 'Wi-Fi, BLE, ESP-NOW, MQTT, cloud setup and live dashboards' },
  { name: 'PCB and hardware', proof: '1 to 4 layer boards, power and sensors, in KiCad, Altium and EasyEDA' },
  { name: 'Robotics and control', proof: 'Robot code, motor control, CAN, IMU sensing and autonomous paths' },
  { name: 'Integration and test', proof: 'Bring-up, debugging and field testing until it works for real users' },
];

// Achievements shown in their own section on the home page.
export const awards: {
  kicker: string;
  title: string;
  text: string;
  image?: string;
  imageAlt?: string;
  link?: string;
}[] = [
  {
    kicker: 'FIRST Robotics Competition 2026',
    title: 'Regional winner',
    text: "My winner's medal from the 2026 FRC Regional. Two of the teams whose robots I worked on won the Ankara and Başkent Regionals and competed at the World Championship in Houston.",
    image: '/images/projects/frc-robots/medal-front.webp',
    imageAlt: "My FRC 2026 winner's medal",
    link: '/projects/frc-robots/',
  },
  {
    kicker: 'ICSTEMSD 2026, Mar 2026',
    title: 'Research paper presented',
    text: 'Presented "Industrial IoT-Based Predictive Maintenance System" at the 4th International Conference on Science, Technology, Engineering and Mathematics for Sustainable Development.',
    link: '/projects/predictive-maintenance/',
  },
  {
    kicker: 'Government of India, 2025',
    title: 'Licensed amateur radio operator',
    text: "General Grade licence, call sign VU27FP: the higher of India's two licence grades, issued by the WPC Wing, Department of Telecommunications.",
  },
  {
    kicker: 'Atharva Satellite Ground Station, 2025',
    title: 'Promoted to Student Head',
    text: 'Promoted from Technical Member to Student Head within 10 months, leading the 15+ member team.',
    link: '/projects/satellite-ground-station/',
  },
];

// Newest first. `built` lists project slugs made in that role; they show as thumbnail chips.
// `promoted` (optional) shows a role progression with dates, earliest first.
// `badge` (optional) shows a highlight next to the role.
export const jobs: {
  when: string;
  role: string;
  org: string;
  what: string;
  built: string[];
  badge?: string;
  promoted?: { role: string; when: string }[];
}[] = [
  {
    when: 'Jul 2026 to now',
    role: 'Technical Lead',
    org: 'Medtech product team, incubated at RIIDL, Somaiya Vidyavihar University',
    what: 'Lead the hardware, firmware and product development for three rehabilitation devices: an exoskeleton, a dual-channel NMES/TENS stimulator and a motion-tracking band, all connected through one app built by our team. The working prototypes have been reviewed by 20+ physiotherapists across 7+ clinics and hospitals.',
    built: ['rehabilitation-devices'],
  },
  {
    when: 'Aug 2026 to now',
    role: 'Hardware Product Development Intern',
    org: 'Vayugna Labs',
    what: 'Designed a portable air quality monitor that tracks 9 parameters on a single ESP32-S3 board for about ₹5,000 in parts, compared with ₹18,000 to ₹33,000 for commercial monitors. Designed the PCB and firmware for a Berlin U-Bahn wall map that shows live train positions on 214 RGB LEDs.',
    built: ['air-quality-monitor', 'berlin-u-bahn-tracker'],
  },
  {
    when: 'Aug to Dec 2026',
    role: 'Robotics Educator (part-time)',
    org: 'OLL',
    what: 'Ran hands-on robotics and AI sessions for 1,500+ students, from Senior KG to Grade 9, across 10+ Mumbai schools.',
    built: [],
  },
  {
    when: 'Dec 2025 to Apr 2026',
    role: 'FRC Electronics and Programming Intern',
    org: 'The Innovation Story',
    badge: 'Regional winner 2026',
    what: 'Worked on 5 FIRST Robotics Competition robots with 3 teams, contributing to the robot code, autonomous path planning, vision and wiring harnesses. Two of the teams won the Ankara and Başkent Regionals and competed at the World Championship in Houston.',
    built: ['frc-robots'],
  },
  {
    when: 'Sep to Nov 2025',
    role: 'Robotics Intern, National Robotics League',
    org: 'The Innovation Story',
    what: 'Assembled and tested the National Robotics League Season 1 kits, recommended technical changes to the robot control systems, and ran technical help sessions for 100+ students across 30+ teams at the national championship at IIT Bombay.',
    built: ['nrl-robot-kits'],
  },
  {
    when: 'Aug 2024 to Aug 2025',
    role: 'Student Head',
    promoted: [
      { role: 'Technical Member', when: 'Aug 2024 to May 2025' },
      { role: 'Student Head', when: 'Jun to Aug 2025' },
    ],
    org: 'Atharva Satellite Ground Station (ASGS), Atharva College of Engineering',
    what: 'Built the UHF and VHF antennas for satellite reception and gave seminars on satellite communication, antenna theory and RF systems, then was promoted to Student Head to lead the 15+ member team.',
    built: ['satellite-ground-station'],
  },
];

export const certifications = [
  { name: 'Amateur Radio Licence, General Grade (VU27FP)', by: 'WPC Wing, Department of Telecommunications, Government of India', year: 'Jul 2025' },
  { name: 'Industrial, Humanoid and Service Robotics Training', by: 'Atharva College of Engineering', year: 'Oct 2024' },
  { name: 'VLSI SoC Design using Verilog HDL', by: 'Maven Silicon', year: 'Jul 2024' },
];

// Certificate scans shown on the home page. Each `file` is a PDF in public/certificates with a .webp preview of the same name.
export const certificates = [
  { file: 'frc-internship', title: 'FRC Internship Certificate', by: 'The Innovation Story', when: 'Dec 2025 to Apr 2026' },
  { file: 'icstemsd-2026-paper', title: 'Paper presentation, ICSTEMSD 2026', by: 'Atharva College of Engineering', when: 'Mar 2026' },
  { file: 'nrl-internship', title: 'NRL Internship Completion Certificate', by: 'The Innovation Story', when: 'Sep to Nov 2025' },
  { file: 'asgs-appreciation', title: 'Certificate of Appreciation, ASGS', by: 'Atharva College of Engineering', when: '2024 to 2025' },
  { file: 'vlsi-soc-verilog', title: 'VLSI SoC Design using Verilog HDL', by: 'Maven Silicon', when: 'Jul 2024' },
];

export const skills = [
  { h: 'Embedded and firmware', items: ['Embedded C', 'C++', 'Python', 'ESP-IDF', 'FreeRTOS', 'ESP32', 'STM32', 'Arduino', 'Raspberry Pi', 'TI microcontrollers'] },
  { h: 'IoT and protocols', items: ['Wi-Fi', 'BLE', 'ESP-NOW', 'MQTT', 'HTTP', 'Cloud setup', 'UART', 'SPI', 'I2C', 'I2S', 'CAN'] },
  { h: 'PCB and hardware', items: ['Circuit design', '1 to 4 layer PCBs', 'Power management', 'Sensor interfacing', 'KiCad', 'Altium', 'EasyEDA'] },
  { h: 'Robotics and control', items: ['Robot programming', 'Motor control', 'Autonomous path planning', 'Computer vision setup', 'IMU and EMG sensing', 'Wiring harnesses'] },
  { h: 'Tools', items: ['Git and GitHub', 'Linux', 'VS Code', 'Arduino IDE', 'Code Composer Studio', 'Onshape'] },
  { h: 'Leadership', items: ['Technical leadership', 'Team management', 'Mentoring', 'Public speaking'] },
];
