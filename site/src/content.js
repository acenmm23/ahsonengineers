// Links, media and the project list used across the site. Photos live in
// site/public/media at two widths; originals are kept in media-originals/.
import cleanupMask from './assets/portrait-cleanup-mask.png'

export const links = {
  email: 'ahsonmomin23@gmail.com',
  github: 'https://github.com/acenmm23',
  instagram: 'https://www.instagram.com/ahsonmade/',
  linkedin: 'https://www.linkedin.com/in/ahsonmomin',
  betterkey: 'https://thebetterkey.com',
  littlefolio: 'https://mylittlefolio.com',
  littlefolioAppStore: 'https://apps.apple.com/us/app/littlefolio-daycare-app/id6807577244',
  flux: 'https://www.flux.ai',
  // No phone number in this version. Anything left null is not rendered.
  resume: '/Ahson-Momin-Resume.pdf',
}

const photo = (name, widths, width, height) => ({
  src: `/media/${name}-${widths[widths.length - 1]}.jpg`,
  srcSet: widths.map((w) => `/media/${name}-${w}.jpg ${w}w`).join(', '),
  width,
  height,
})

export const media = {
  betterkeyV11: photo('betterkey-v11-set', [1640, 800], 1640, 1093),
  betterkeyCad: photo('betterkey-cad', [1440, 800], 1440, 720),
  betterkeyV1V4: photo('betterkey-v1-v4', [1500, 800], 1500, 1000),
  betterkeyPrints: photo('betterkey-prints', [1320, 800], 1320, 700),
  perfboard: photo('ece118-perfboard', [1258, 800], 1258, 877),
  // Composed from the five schematic figures in the Lab 2 report (originals in media-originals/).
  schematic: photo('ece118-schematic', [2000, 1000], 2000, 1200),
  solderSide: photo('ece118-solder-side', [1400, 800], 1400, 933),
  // ECE 118 final project; originals in media-originals/robot/.
  robotField: photo('robot-field', [1600, 800], 1600, 900),
  robotDrivetrain: photo('robot-drivetrain', [1600, 800], 1600, 1259),
  robotFeed: photo('robot-feed', [1600, 800], 1600, 1794),
  robotSolenoid: photo('robot-solenoid', [1600, 800], 1600, 1356),
  // Littlefolio's own App Store artwork, set side by side. The names in it are sample data.
  littlefolioCard: photo('littlefolio-card', [1280, 760], 1280, 800),
  littlefolioScreens: photo('littlefolio-screens', [2000, 1000], 2000, 892),
  // Source is media-originals/seymour/system.html.
  seymourSystem: photo('seymour-system', [2000, 1000], 2000, 1250),
  scopeFft: photo('devices-scope-fft', [1536, 800], 1536, 1152),
  labOverhead: photo('lab-overhead', [1206, 700], 1206, 1706),
  // RF receiver PCB (V6 board, nRF52840 + DRV8213): exported from the routed KiCad 9 project
  // with kicad-cli (3D render, layer SVGs and the schematic sheet).
  // Full-size sources in media-originals/pcb/receiver-*.
  pcb3d: photo('receiver-3d', [1800, 900], 1800, 1080),
  pcb3dCard: photo('receiver-3d-card', [1280, 760], 1280, 800),
  pcbLayout: photo('receiver-layout', [2000, 1000], 2000, 1500),
  pcbLayoutCard: photo('receiver-layout-card', [1280, 760], 1280, 800),
  // Drawn from the schematic and BOM; source is media-originals/pcb/receiver-block.html.
  pcbBlock: photo('receiver-block', [2000, 1000], 2000, 1250),
  pcbPlacement: photo('receiver-placement', [1600, 800], 1600, 1200),
  pcbGround: photo('receiver-ground', [1600, 800], 1600, 1200),
  pcbSchematic: photo('receiver-schematic', [2400, 1200], 2400, 1697),
}

// Hero cutout, used as supplied. `cleanup` hides leftover background around the cutout
// without editing the photo itself. It is imported (not in public/) so the build gives it
// a content-hashed filename: every change gets a new URL and browsers can't show a stale one.
export const portrait = {
  src: '/media/portrait-cutout.webp',
  cleanup: cleanupMask,
  width: 1117,
  height: 1425,
}

// Selected Work, in display order. Adding a project = adding an entry here plus its
// page in ProjectPages.jsx and an HTML entry under site/projects/.
export const projects = [
  {
    slug: 'betterkey',
    href: '/projects/betterkey/',
    title: 'theBetterKey',
    category: 'Hardware Product Development',
    disciplines: ['Mechanical Design', 'Embedded Systems', 'Rapid Prototyping'],
    summary:
      'A retrofit that lets a dedicated RF key fob operate the deadbolt you already have. It started as a big green box on a test rig and is now two custom circuit boards and a much smaller enclosure.',
    status: 'V1 works on a test rig. V2 boards and enclosure are designed; fabrication is next.',
    site: { label: 'thebetterkey.com', href: links.betterkey },
    // First slide shows by default; the rest slide in on hover.
    slides: [
      { image: media.betterkeyV11 },
      { image: media.betterkeyV1V4 },
      { image: media.betterkeyPrints },
    ],
  },
  {
    slug: 'rf-pcb',
    href: '/projects/rf-pcb/',
    title: 'RF Receiver PCB',
    category: 'RF & Mixed-Signal PCB Design',
    disciplines: ['KiCad', '4-Layer Layout', 'Power & Motor Drive'],
    summary:
      'The lock-side board for theBetterKey V2: 62 × 62 mm, four layers, a 2.4 GHz nRF52840 radio module, a 3.3 V buck converter, a motor driver with stall detection and both battery holders.',
    status: 'Routed with zero DRC and ERC errors; in pre-fabrication review.',
    slides: [
      { image: media.pcb3dCard },
      { image: media.pcbLayoutCard },
      { image: media.pcbBlock },
    ],
  },
  {
    slug: 'robot',
    href: '/projects/robot/',
    title: 'Autonomous Robot',
    category: 'Mechatronics & Mechanical Design',
    disciplines: ['Onshape', 'Laser Cutting', 'ECE 118'],
    summary:
      'A ball-launching robot that finds its opponent by infrared beacon, follows a tape line to its targets and fires on its own. I was mechanical lead on a team of three.',
    status: 'Finished December 2026; passed its autonomous performance test.',
    slides: [
      { image: media.robotField },
      { image: media.robotFeed },
      { image: media.robotSolenoid },
    ],
  },
  {
    slug: 'seymour',
    href: '/projects/seymour/',
    title: 'Museum Wave Tank',
    category: 'Senior Capstone · In Development',
    disciplines: ['Power Distribution', 'Water Systems', 'Seymour Marine Discovery Center'],
    summary:
      'Two hands-on exhibits for the Seymour Marine Discovery Center in Santa Cruz, about coastal waves and groundwater. I own bench integration: the power and water both exhibits run on.',
    status: 'In development. Success criteria drafted; targets to be confirmed with the museum.',
    slides: [{ image: media.seymourSystem }],
  },
  {
    slug: 'littlefolio',
    href: '/projects/littlefolio/',
    title: 'Littlefolio',
    category: 'iOS App Development & Product Strategy',
    disciplines: ['SwiftUI', 'Web Development', 'Customer Discovery'],
    summary:
      'An iOS and web app for attendance, billing and records at home daycares. It started with my mom’s daycare and used to be called Little Ledger.',
    status: 'Live on the web and the App Store.',
    site: { label: 'mylittlefolio.com', href: links.littlefolio },
    slides: [{ image: media.littlefolioCard }],
  },
  {
    slug: 'ece118',
    href: '/projects/ece118/',
    title: 'Analog Beacon Detector',
    category: 'Analog Circuit Design & Signal Conditioning',
    disciplines: ['From Breadboard to Perfboard', 'ECE 118'],
    summary:
      'A single-supply analog circuit that picks a 2 kHz infrared beacon out of room light. Debugged on a breadboard, then rebuilt by hand on perfboard and brought up stage by stage.',
    status: 'Built on perfboard; stage gains measured after debugging.',
    slides: [
      { image: media.perfboard },
      { image: media.schematic, contain: true },
      { image: media.solderSide },
    ],
  },
  {
    slug: 'devices',
    href: '/projects/devices/',
    title: 'Device Characterization',
    category: 'Semiconductor Measurement',
    disciplines: ['I-V Sweeps', 'Parameter Extraction', 'ECE 171L'],
    summary:
      'Bench measurements of a 1N4148 diode and three transistor current mirrors, checked against the diode equation and datasheet values.',
    status: 'Finished summer 2026.',
    slides: [{ image: media.scopeFft }],
  },
]

export const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]))

// Door-test footage. `chapter` places each clip in the theBetterKey story: 'now' for the
// current mechanical version (shown first), 'v1' for the original prototype.
export const betterkeyVideos = [
  {
    chapter: 'v1',
    src: '/media/betterkey-v1-door.mp4',
    poster: '/media/betterkey-v1-door-poster.jpg',
    width: 2160,
    height: 3840,
    label: 'Video · V1',
    caption: 'V1 on a wooden test rig, with the electronics still spread across the bench.',
  },
]

// Silent clips cut from one recording of the final run.
export const robotVideos = {
  opponent: {
    src: '/media/robot-opponent.mp4',
    poster: '/media/robot-opponent-poster.jpg',
    width: 1280,
    height: 720,
    label: 'Video · Opponent',
    caption: 'The robot has found the black opponent box by its beacon and is firing at it. No one is driving.',
  },
  tape: {
    src: '/media/robot-tape.mp4',
    poster: '/media/robot-tape-poster.jpg',
    width: 720,
    height: 1280,
    label: 'Video · Tape line',
    caption: 'Following the tape around the edge of the field toward the next tower.',
  },
}

// Shown between the projects and the creator journey.
export const recognition = [
  ['1st place', 'AI + MCP Hardware Hackathon', '$1,000 prize'],
  ['1st place', 'UCSC Ideathon', '$1,000 prize, for theBetterKey'],
  ['Sponsored', 'Flux AI', 'PCB design software and prototype manufacturing'],
  ['400K+ views', '@ahsonmade', 'Videos about engineering and building products'],
  ['100+ conversations', 'theBetterKey', 'With potential customers, before designing V2'],
]

// 1N4148 forward sweep, ECE 171L Experiment 2, Table 3: [V_D in volts, I_D in mA].
// Points below 0.42 V are left out: the resistor drop there was too small to trust.
export const diodeSweep = [
  [0.42214, 0.025294], [0.45937, 0.044574], [0.48074, 0.069037], [0.51235, 0.133884],
  [0.54511, 0.268032], [0.56867, 0.445325], [0.60278, 0.905193], [0.62297, 1.401247],
  [0.64799, 2.380538], [0.67979, 4.476582], [0.69872, 6.437302], [0.70979, 7.912586],
  [0.7123, 8.251623],
]
