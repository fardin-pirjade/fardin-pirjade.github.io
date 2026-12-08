// Everything on the home page that is not a project lives here.

export const person = {
  name: 'Fardin Pirjade',
  initials: 'FP',
  tagline: 'Embedded · IoT · PCB · Robotics',
  headline: 'Embedded systems, IoT, PCB design and robotics.',
  intro:
    "I'm Fardin, an electronics engineer who builds complete products, not just parts of them. I write the firmware, connect devices to the cloud, design the boards and bring robots to life, then make it all work together as one system. Every project on this page is real hardware I worked on hands-on, some on my own and many as part of strong engineering teams.",
  availability: 'Open to full-time roles: remote, hybrid or on-site. Graduating 2027.',
  location: 'Mumbai, India',
  callsign: 'VU27FP',
  email: 'fardinpirjade76@gmail.com',
  // Leave empty to hide the Call button.
  phone: '+91 95527 42243',
  linkedin: 'https://linkedin.com/in/fardinpirjade-vu27fp',
  github: 'https://github.com/fardin-pirjade',
  resume: '/resume.pdf', // put your resume at public/resume.pdf
  lastRevised: 'Dec 2026',
};

export const education =
  'BE Electronics and Telecommunication, Atharva College of Engineering, University of Mumbai, 2023 to 2027. CGPA 8.17.';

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
  { project: 'predictive-maintenance', label: 'PdM sensor node' },
  { project: 'berlin-u-bahn-tracker', label: 'U-Bahn tracker board' },
  { project: 'satellite-ground-station', label: 'Ground station antennas' },
];

// Quick proof points shown under the hero.
export const highlights = [
  { n: '10+', label: 'hardware projects, solo and in teams, from sensor nodes to competition robots' },
  { n: '5', label: 'FIRST Robotics robots worked on; two of the teams won regionals and reached the World Championship' },
  { n: '20+', label: 'physiotherapists reviewed medical devices I engineered' },
  { n: '1,500+', label: 'students taught robotics across 10+ schools' },
];

// "What I bring" row: the full stack, one engineer.
export const stack = [
  { name: 'Embedded firmware', proof: 'C and C++ on ESP32 and STM32, ESP-IDF, FreeRTOS, drivers and real-time control' },
  { name: 'IoT and connectivity', proof: 'Wi-Fi, BLE, ESP-NOW, MQTT and live cloud dashboards' },
  { name: 'PCB and hardware', proof: '1 to 4 layer boards, power, sensors, in KiCad, Altium and EasyEDA' },
  { name: 'Robotics and control', proof: 'Motor control, CAN, IMU sensing and autonomous routines' },
  { name: 'Integration and test', proof: 'Bring-up, debugging and field testing until it works for real users' },
];

// Newest first. `built` lists project slugs made in that role; they show as thumbnail chips.
// `promoted` (optional) shows a role progression with dates, earliest first.
export const jobs: {
  when: string;
  role: string;
  org: string;
  what: string;
  built: string[];
  promoted?: { role: string; when: string }[];
}[] = [
  {
    when: 'Jul 2026 to now',
    role: 'Technical Lead',
    org: 'Medtech product team, incubated at RIIDL, Somaiya Vidyavihar University',
    what: 'Lead the hardware, firmware and product development for three rehabilitation devices, from sensors and CAN networking to working prototypes now reviewed by 20+ physiotherapists across 7+ clinics and hospitals.',
    built: ['rehabilitation-devices'],
  },
  {
    when: 'Aug 2026 to now',
    role: 'Hardware Product Development Intern',
    org: 'Vayugna Labs',
    what: 'Designed a portable air quality monitor that tracks 9 parameters on a single ESP32-S3 board for a ~₹5,000 BOM, against ₹18K to ₹33K for commercial monitors. Designed the PCB and firmware for a Berlin U-Bahn wall map that shows live train positions on 214 RGB LEDs.',
    built: ['air-quality-monitor', 'berlin-u-bahn-tracker'],
  },
  {
    when: 'Aug to Dec 2026',
    role: 'Robotics Educator (part-time)',
    org: 'OLL',
    what: 'Ran hands-on robotics and AI sessions for 1,500+ students across 10+ Mumbai schools.',
    built: [],
  },
  {
    when: 'Jan to Apr 2026',
    role: 'FRC Electronics and Programming Intern',
    org: 'The Innovation Story',
    what: 'Worked on 5 FIRST Robotics Competition robots for 3 teams: wiring harnesses, autonomous path planning and vision setup. Two of the teams won the Ankara and Başkent Regionals and competed at the World Championship in Houston.',
    built: ['frc-robots'],
  },
  {
    when: 'Sep to Dec 2025',
    role: 'Robotics Intern, National Robotics League',
    org: 'The Innovation Story',
    what: 'Assembled and tested National Robotics League Season 1 competition kits, guided student teams through their builds, and recommended technical changes to the robot control systems.',
    built: ['nrl-robot-kits'],
  },
  {
    when: 'Aug 2024 to Dec 2025',
    role: 'Student Head',
    promoted: [
      { role: 'Technical Member', when: 'Aug 2024 to May 2025' },
      { role: 'Student Head', when: 'Jun to Dec 2025' },
    ],
    org: 'Atharva Satellite Ground Station (ASGS), Atharva College of Engineering',
    what: 'Joined as a technical member working on the UHF and VHF antennas and giving seminars on satellite communication and RF, then was promoted to Student Head to lead the team running the college satellite ground station.',
    built: ['satellite-ground-station'],
  },
];

export const certifications = [
  { name: 'Amateur Radio Licence, General Grade (VU27FP)', by: 'WPC Wing, Dept. of Telecommunications, Govt. of India', year: '2025' },
  { name: 'VLSI SoC Design using Verilog', by: 'Maven Silicon', year: '2024' },
  { name: 'Industrial, Humanoid and Service Robotics Training', by: '', year: '2024' },
];

export const skills = [
  { h: 'Embedded and firmware', items: 'Embedded C and C++, ESP-IDF, FreeRTOS, Arduino, STM32, ESP32, real-time firmware, Python' },
  { h: 'IoT and connectivity', items: 'Wi-Fi, BLE, ESP-NOW, MQTT, CAN, UART, SPI, I2C, I2S, Firebase and live dashboards' },
  { h: 'PCB and hardware', items: 'Circuit design, 1 to 4 layer PCBs, power management, sensor interfacing, KiCad, Altium, EasyEDA' },
  { h: 'Robotics and control', items: 'Motor drivers and control, CAN-based robots, IMU and sEMG sensing, autonomous routines, wiring harnesses' },
];
