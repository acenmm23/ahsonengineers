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
  ccBySa: 'https://creativecommons.org/licenses/by-sa/2.0/',
  flux: 'https://www.flux.ai',
  reefPaper: 'https://doi.org/10.1038/ncomms4794',
  rechargePaper: 'https://doi.org/10.1038/s44221-023-00141-1',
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
  // The exploded view from thebetterkey.com (V11). Frames are in media/exploded/.
  betterkeyExploded: { src: '/media/exploded/wide-00.webp', width: 1640, height: 1000 },
  betterkeyRig: photo('betterkey-rig', [1280, 760], 1280, 800),
  betterkeyCad: photo('betterkey-cad', [1440, 800], 1440, 720),
  betterkeyV1V4: photo('betterkey-v1-v4', [1500, 800], 1500, 1000),
  betterkeyPrints: photo('betterkey-prints', [1320, 800], 1320, 700),
  perfboard: photo('ece118-perfboard', [1258, 800], 1258, 877),
  // Composed from the five schematic figures in the Lab 2 report (originals in media-originals/).
  schematic: photo('ece118-schematic', [2000, 1000], 2000, 1200),
  solderSide: photo('ece118-solder-side', [1400, 800], 1400, 933),
  // ECE 118 final project; originals in media-originals/robot/.
  robotField: photo('robot-field', [1600, 800], 1600, 900),
  robotClip: { src: '/media/robot-opponent-poster.jpg', width: 1280, height: 720 },
  robotDrivetrain: photo('robot-drivetrain', [1600, 800], 1600, 1259),
  robotFeed: photo('robot-feed', [1600, 800], 1600, 1794),
  robotSolenoid: photo('robot-solenoid', [1600, 800], 1600, 1356),
  // Littlefolio's own App Store artwork, set side by side. The names in it are sample data.
  littlefolioCard: photo('littlefolio-card', [1280, 760], 1280, 800),
  littlefolioScreens: photo('littlefolio-screens', [2000, 1000], 2000, 892),
  // Littlefolio site ribbons and device cutouts, plus a Gemini laptop with the real web app on its
  // display. Built by media-originals/littlefolio/devices.html.
  littlefolioDevices: photo('littlefolio-devices', [1920, 960], 1920, 1200),
  littlefolioWeb: photo('littlefolio-web', [1600, 800], 1600, 1000),
  // Building: Ken Chan. Coast: Smart Destinations. Both CC BY-SA 2.0 on Wikimedia Commons;
  // credit them wherever they appear.
  seymourBuilding: photo('seymour-building', [800], 800, 532),
  seymourCoast: photo('seymour-coast', [1600, 800], 1600, 1000),
  // Exported from the team's draw.io concept drawings (V10 front, V09 oblique, block diagram).
  seymourWaveFront: photo('seymour-wave-front', [2000, 900], 2000, 1250),
  seymourWaveOblique: photo('seymour-wave-oblique', [2000, 900], 2000, 1250),
  seymourWaveSignals: photo('seymour-wave-signals', [2000, 900], 2000, 1250),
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
  pcbMotor: photo('receiver-motor', [2400, 1200], 2400, 1560),
  // Transmitter TX-R1 and the receiver at the same scale, from their KiCad files.
  boardsPair: photo('boards-pair', [1800, 900], 1800, 1125),
  transmitter3d: photo('transmitter-3d', [1800, 900], 1800, 1080),
  transmitterLayout: photo('transmitter-layout', [1800, 900], 1800, 1100),
  transmitterBlock: photo('transmitter-block', [2000, 1000], 2000, 950),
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
// page in ProjectPages.jsx and an HTML entry under site/projects/. Each slide has a short
// caption that says what it is (render, prototype, concept). `frames` plays the exploded view;
// `clip` plays a silent video.
export const projects = [
  {
    slug: 'betterkey',
    href: '/projects/betterkey/',
    title: 'theBetterKey',
    category: 'Hardware Product Development',
    disciplines: ['Mechanical Design', 'Embedded Systems', 'Rapid Prototyping'],
    summary:
      'A box that fits over the deadbolt you already have, and a button for your key that opens it. It started as a big green prototype on a test rig and is now down to a small enclosure with its own electronics.',
    status: 'V1 works on a test rig. The V11 enclosure and both circuit boards are designed; making them is next.',
    site: { label: 'thebetterkey.com', href: links.betterkey },
    slides: [
      { image: media.betterkeyV11, caption: 'Latest design with key fobs · render' },
      { image: media.betterkeyExploded, frames: 'wide', caption: 'Everything inside the lock · render' },
      { image: media.betterkeyV1V4, caption: 'V4 beside V1 · printed' },
      { image: media.betterkeyPrints, caption: 'Versions in between · printed' },
      { image: media.betterkeyRig, caption: 'V1 on the test rig · prototype' },
    ],
  },
  {
    slug: 'rf-pcb',
    href: '/projects/rf-pcb/',
    title: 'theBetterKey — Wireless Electronics',
    category: 'PCB Design & RF Systems',
    disciplines: ['KiCad', '2.4 GHz Radio', 'Power & Motor Drive'],
    summary:
      'The two circuit boards behind theBetterKey. A four-layer receiver in the lock runs the motor and watches for a jam. A two-layer transmitter, 19 mm wide, fits on your key and runs off a coin cell.',
    status: 'Both boards are routed and pass every KiCad check. Neither has been built or tested yet.',
    slides: [
      { image: media.boardsPair, caption: 'Receiver and transmitter, same scale · render' },
      { image: media.pcb3dCard, caption: 'Receiver, 62 × 62 mm · render' },
      { image: media.transmitter3d, caption: 'Transmitter, 19 × 32.8 mm · render' },
      { image: media.pcbLayoutCard, caption: 'Receiver, top copper' },
    ],
  },
  {
    slug: 'seymour',
    href: '/projects/seymour/',
    title: 'Seymour Marine Discovery Center — Exhibit Engineering',
    category: 'Project Management & Electrical Systems · Senior Capstone',
    disciplines: ['Power Distribution', 'Plumbing & Filtration', 'System Integration'],
    summary:
      'Two hands-on exhibits for a real marine science center, one about how reefs protect a coast and one about groundwater. I manage the project and own the power, plumbing and filtration that both exhibits share.',
    status: 'In development, 2026–2027. Concept stage; nothing is built yet.',
    slides: [
      { image: media.seymourBuilding, caption: <>The Seymour Center · photo: Ken Chan, <a href={links.ccBySa} target="_blank" rel="noreferrer">CC BY-SA 2.0</a>, cropped</> },
      { image: media.seymourWaveFront, contain: true, caption: 'Wave exhibit, front · concept' },
      { image: media.seymourWaveOblique, contain: true, caption: 'Wave exhibit, from above · concept' },
      { image: media.seymourSystem, contain: true, caption: 'Power and water for both exhibits' },
      { image: media.seymourWaveSignals, contain: true, caption: 'Wave exhibit, sensors and controls' },
    ],
  },
  {
    slug: 'littlefolio',
    href: '/projects/littlefolio/',
    title: 'Littlefolio',
    category: 'Software Product Development & Commercialization',
    disciplines: ['SwiftUI', 'Next.js & Supabase', 'Pricing & Outreach'],
    summary:
      'An iPhone, iPad and web app for the paperwork behind a home daycare. I built it for my mom’s, then had to learn everything that comes after the code: payments, App Review, pricing and finding customers.',
    status: 'Live on the App Store and the web since December 2026.',
    site: { label: 'mylittlefolio.com', href: links.littlefolio },
    appStore: links.littlefolioAppStore,
    slides: [
      { image: media.littlefolioDevices, caption: 'Web, iPad and iPhone · real screens, sample data' },
      { image: media.littlefolioCard, caption: 'iPhone app · sample data' },
      { image: media.littlefolioWeb, caption: 'Web app · sample data' },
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
      { image: media.robotField, caption: 'On the field, loaded' },
      { image: media.robotClip, clip: '/media/robot-opponent-short.mp4', caption: 'Firing at its opponent · video' },
      { image: media.robotFeed, caption: 'Ball feed, during assembly' },
      { image: media.robotSolenoid, caption: 'Solenoid gate' },
    ],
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
      { image: media.perfboard, caption: 'Soldered board' },
      { image: media.schematic, contain: true, caption: 'Schematic, as built' },
      { image: media.solderSide, caption: 'Solder side' },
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
    slides: [{ image: media.scopeFft, caption: 'Diode distortion on the scope' }],
  },
]

export const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]))

// Door-test footage. `chapter` places each clip in the theBetterKey story: 'now' for the
// current mechanical version (shown first), 'v1' for the original prototype.
export const betterkeyVideos = [
  {
    chapter: 'v1',
    src: '/media/betterkey-v1-door-1080.mp4',
    poster: '/media/betterkey-v1-door-poster.jpg',
    width: 1080,
    height: 1920,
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
