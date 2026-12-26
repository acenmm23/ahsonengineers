import { links, media, betterkeyVideos, robotVideos, projects, projectBySlug } from './content.js'
import { Header, Contact, Figure, Video, Arrow, Facts } from './components.jsx'
import DiodeChart from './DiodeChart.jsx'

function ProjectHead({ project, lede, children }) {
  const index = projects.indexOf(project) + 1
  return (
    <header className="project-head">
      <div className="project-id">
        <span className="mono">{String(index).padStart(2, '0')}</span>
        <span className="entry-category">{project.category}</span>
        <span className="project-disciplines">{project.disciplines.join(' · ')}</span>
      </div>
      <div className="project-title">
        <h1>{project.title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {children}
      </div>
    </header>
  )
}

function Chapter({ stage, title, children, media: mediaNode, wide }) {
  return (
    <section className={`chapter ${wide ? 'chapter-wide' : ''}`}>
      <div className="chapter-stage mono">{stage}</div>
      <div className="chapter-body">
        <h2>{title}</h2>
        <div className="chapter-text">{children}</div>
      </div>
      {mediaNode && <div className="chapter-media">{mediaNode}</div>}
    </section>
  )
}

function ProjectLayout({ project, children }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <>
      <a className="skip" href="#project">Skip to content</a>
      <Header />
      <main className="project-page shell" id="project">
        <a className="back-link" href="/#work"><Arrow dir="left" /> Selected work</a>
        <article className="project">{children}</article>
        <nav className="next-project" aria-label="Next project">
          <span className="mono">Next project</span>
          <a href={next.href}>{next.title} <Arrow dir="right" /></a>
        </nav>
      </main>
      <Contact />
    </>
  )
}

export function BetterKeyPage() {
  const project = projectBySlug.betterkey
  const nowClips = betterkeyVideos.filter((v) => v.chapter === 'now')
  const v1Clips = betterkeyVideos.filter((v) => v.chapter === 'v1')

  return (
    <ProjectLayout project={project}>
      <ProjectHead
        project={project}
        lede="Building the simplest possible solution is often a complicated engineering process."
      >
        <p className="body">
          theBetterKey is a retrofit for the deadbolt you already have. A dedicated RF key fob operates
          it, the way you unlock a car, while the existing lock and key keep working by hand. The
          idea is simple. Getting a motor, batteries and electronics to fit neatly on the back of a
          door is where most of the engineering has gone.
        </p>
        <Facts items={[
          ['Problem', 'Most smart locks replace the lock and put an app, an account and often a subscription between you and your own door.'],
          ['Approach', 'Keep the existing deadbolt and manual operation. Add a dedicated RF fob and a motor unit that turns the thumbturn.'],
          ['Status', 'Prototypes built and tested on a rig. V11 enclosure, key fob and both circuit boards are designed. The boards have not been made yet.'],
          ['See it', <a href={links.betterkey} target="_blank" rel="noreferrer">thebetterkey.com <Arrow /></a>],
        ]} />
      </ProjectHead>

      <p className="story-note mono">Newest first, working back to the first prototype</p>

      <Chapter
        stage="Now"
        title="A smaller box, and a button for your key"
        media={
          <Figure
            image={media.betterkeyV11}
            sizes="(max-width: 900px) 100vw, 880px"
            alt="Render of the V11 lock, a white rounded box, beside two house keys, one with a white fob and one with a black fob"
            label="CAD render · V11"
            caption="The V11 enclosure and the key fob, rendered from CAD. The product site has a demo you can turn."
            eager
          />
        }
      >
        <p>
          V1 was built from development boards. V2 replaces them with two boards I designed: a{' '}
          <a href={projectBySlug['rf-pcb'].href}>four-layer receiver</a> for the lock and a two-layer
          board for the fob. After they were laid out, I went back through them to bring the cost
          down, and redesigned the enclosure with manufacturing in mind.
        </p>
        <p>
          The fob fits over the house key you already carry, so the key still works like a key. More
          than 100 conversations with potential customers shaped this version. They cared most about
          battery life, size and security.
        </p>
        <p>
          <a href={links.betterkey} target="_blank" rel="noreferrer">Try the demo at thebetterkey.com <Arrow /></a>
        </p>
      </Chapter>

      <Chapter
        stage="V4"
        title="Packing everything into one enclosure"
        media={
          <>
            {nowClips.map((c) => <Video key={c.src} clip={c} />)}
            <Figure
              image={media.betterkeyCad}
              sizes="(max-width: 900px) 100vw, 880px"
              alt="CAD model of the V4A3 theBetterKey enclosure in Fusion 360, with two cylindrical batteries side by side under a sliding lid"
              label="CAD model · V4A3"
              caption="An earlier design in Fusion 360, with the sliding battery lid partly open."
            />
          </>
        }
      >
        <p>
          V4 was about packaging: two CR123A cells under a sliding lid, a removable housing for the
          motor and a cover for the electronics.
        </p>
      </Chapter>

      <Chapter
        stage="V1 → V4"
        title="Same job, much smaller"
        wide
        media={
          <Figure
            image={media.betterkeyV1V4}
            sizes="(max-width: 900px) 100vw, 1320px"
            alt="A small white theBetterKey enclosure labeled V4 next to the much larger green V1 enclosure, side by side on a notebook"
            label="Printed prototypes · V4 and V1"
            caption="V4 (white) beside V1 (green), both printed. The difference in size is the story of every version in between."
          />
        }
      >
        <p>
          V1 was large on purpose. It only had to prove that pressing a button could turn a real
          deadbolt, so I gave the motor, batteries and wiring as much room as they needed and built
          it quickly. Once that worked, the problem changed. Every version since has been about
          fitting the same parts, and the interface to the thumbturn, into less space.
        </p>
      </Chapter>

      <Chapter
        stage="In between"
        title="What the prints showed that CAD did not"
        media={
          <Figure
            image={media.betterkeyPrints}
            sizes="(max-width: 900px) 100vw, 880px"
            alt="Several 3D-printed theBetterKey enclosures in navy, orange, green and white on a desk with a gearmotor, battery pack and digital calipers"
            label="Printed prototypes"
            caption="Enclosures from several iterations, with a gearmotor, a battery pack and calipers on the desk."
          />
        }
      >
        <p>
          A design can look right on screen and still fail in your hand. Printing each version
          exposed problems I could not see in CAD, in how parts fit, how they go together and how
          everything packs around the lock. The pattern has been the same each time: build it, find
          what fails, fix it, print the next one.
        </p>
      </Chapter>

      <Chapter
        stage="V1"
        title="Proving the idea first"
        media={v1Clips.length > 0 && v1Clips.map((c) => <Video key={c.src} clip={c} />)}
      >
        <p>
          The first prototype was about speed, not size. It was mounted on a wooden test rig with
          the electronics still on the bench, which was enough to start learning what the real
          design would need.
        </p>
      </Chapter>

      <Chapter stage="Next" title="What I'm working on">
        <p>
          Getting the first V2 boards made, powering them on, and testing the complete unit on a real
          door rather than the rig. <a href={links.flux} target="_blank" rel="noreferrer">Flux</a> is
          sponsoring the design software and prototype manufacturing.
        </p>
      </Chapter>
    </ProjectLayout>
  )
}

export function RfPcbPage() {
  const project = projectBySlug['rf-pcb']
  return (
    <ProjectLayout project={project}>
      <ProjectHead
        project={project}
        lede="The board that turns theBetterKey from a bench of modules into one thing that fits behind a door."
      >
        <p className="body">
          This is the lock-side receiver for theBetterKey V2. It listens for the fob over a 2.4 GHz
          radio, runs off two CR123A cells, and drives the worm-gear motor that turns the deadbolt.
          The first layout was a 64 × 21 mm strip with the battery pack wired in separately. This one
          is a 62 × 62 mm U that carries both battery holders and leaves the middle open for the motor.
        </p>
        <Facts items={[
          ['Board', '62 × 62 mm, 4 layers, 49 fitted parts'],
          ['Radio', 'Ebyte E73-2G4M08S1C module (Nordic nRF52840) with an integrated antenna'],
          ['Power', 'Two CR123A cells in series, fuse, reverse-polarity diode and TI LM73100 controlled startup, then a TI TPS629203 buck to 3.3 V'],
          ['Motor', 'TI DRV8213 driver with stall detection for the 6 V worm-gear motor'],
          ['Status', 'Schematic and layout done in KiCad 9 with zero DRC and ERC errors. In pre-fabrication review; not built or tested yet.'],
          ['Part of', <a href={projectBySlug.betterkey.href}>theBetterKey <Arrow /></a>],
        ]} />
      </ProjectHead>

      <Figure
        className="figure-lead"
        image={media.pcb3d}
        sizes="(max-width: 900px) 100vw, 1320px"
        alt="3D render of the U-shaped 62 by 62 millimetre board at an angle: radio module pads at the top left, power and motor electronics across the top right, and two battery positions running down either side of the motor opening"
        label="Routed board · 3D"
        caption="Radio at the top left, power and motor electronics along the top right, and a battery position on each side of the motor opening. The radio module, inductor and battery holders have no 3D models yet, so they show as bare pads."
        eager
      />

      <p className="story-note mono">How it works, in order</p>

      <Chapter
        stage="01 · Schematic"
        title="Start from what the board has to do"
        wide
        media={
          <>
          <Figure
            image={media.pcbBlock}
            sizes="(max-width: 900px) 100vw, 1320px"
            alt="Block diagram: two CR123A cells feed a protection block, then the battery rail splits to a 3.3 V buck converter powering the radio and MCU, a battery-sense divider into the MCU's ADC, the DRV8213 motor driver for the 6 V worm-gear motor, and a brake dump circuit. SWD pads connect to the MCU, which controls the motor driver."
            label="Block diagram"
            caption="How power and signals move through the board. The dashed box is off-board."
          />
          <Figure
            image={media.pcbSchematic}
            zoomable
            sizes="(max-width: 900px) 100vw, 1320px"
            alt="Schematic sheet for the nRF52840 radio module, SWD programming pads, battery-voltage divider and test LED"
            label="Schematic · radio and programming"
            caption="The radio module with its programming pads, decoupling and battery-voltage measurement. The pads are mapped for programming from a Nordic nRF54L15 development kit."
          />
          </>
        }
      >
        <p>
          The circuit is split into four sheets: battery and 3.3 V regulation, the radio module with
          its programming pads, the motor driver, and power protection.
        </p>
        <p>
          A motor can push energy back into the supply when it stops, and these cells are not
          rechargeable. The input diode blocks that current from reaching them, and a separate
          detector switches in a 7.5 Ω resistor to burn it off if the motor rail climbs to about 7.9 V.
        </p>
      </Chapter>

      <Chapter
        stage="02 · Placement"
        title="Build the board around the motor and batteries"
        wide
        media={
          <Figure
            image={media.pcbPlacement}
            sizes="(max-width: 900px) 100vw, 1320px"
            alt="Component outlines and pads on the U-shaped board with no traces, showing the electronics across the top and pads for a battery holder on each leg"
            label="Placement · 62 × 62 mm"
            caption="Parts only, no traces. The electronics sit across the top, with a battery holder on each leg."
          />
        }
      >
        <p>
          The outline follows the enclosure: one cell on each side and the motor between them. That
          leaves a band across the top for the electronics. The radio goes in the top-left corner so
          its antenna sits at the board edge, away from the motor supply parts on the right. The motor
          pads are at the top of the opening, and six SWD pads sit beside the radio for a pogo-pin
          fixture.
        </p>
      </Chapter>

      <Chapter
        stage="03 · Routing"
        title="Keep the noisy and high-current paths short"
        wide
        media={
          <Figure
            image={media.pcbLayout}
            zoomable
            sizes="(max-width: 900px) 100vw, 1320px"
            alt="Top copper layer of the routed board in red, inside the U-shaped board outline"
            label="Routed layout · top copper"
            caption="The top copper layer, exported from KiCad. The empty area at the top left is the antenna keep-out."
          />
        }
      >
        <p>
          The buck converter's switch node is the noisiest net on the board, so it stays on the top
          layer, about 4 mm long, with no vias. The motor outputs run mostly at 0.8 mm wide, while
          most logic signals use 0.15 to 0.2 mm.
        </p>
        <p>
          Sixteen vias land inside solder pads, which can pull solder away during assembly. Those need
          to be filled and capped by the fabricator, so that requirement goes out with the order files.
        </p>
      </Chapter>

      <Chapter
        stage="04 · RF"
        title="Keep copper away from the antenna"
        wide
        media={
          <Figure
            image={media.pcbGround}
            sizes="(max-width: 900px) 100vw, 1320px"
            alt="The first inner layer as one continuous ground fill in the shape of the board, with a rectangular cut-out at the top left under the antenna"
            label="Inner layer 1 · ground plane"
            caption="One continuous ground plane, with the antenna keep-out cut from the top-left corner."
          />
        }
      >
        <p>
          The first inner layer is a solid ground plane with no traces on it, which gives signals a
          short return path. Under the module's antenna, a keep-out area blocks copper on all four
          layers. What still has to be checked is how the batteries, enclosure and the metal of the
          lock affect the radio once everything is assembled.
        </p>
      </Chapter>

      <Chapter stage="05 · Checks" title="Zero errors before anything is ordered">
        <p>
          KiCad reports zero design-rule violations, zero electrical-rule violations and zero
          unconnected pads, and the schematic and board match. That proves the files are consistent.
          It does not prove the board works, which is what the first prototype is for.
        </p>
      </Chapter>

      <Chapter stage="Next" title="Order it, then test it">
        <p>
          The design is in review before the first boards are ordered. On the first prototype I'll
          check motor start-up and stall current, what the supply does when the motor stops, and radio
          range through the enclosure.
        </p>
      </Chapter>
    </ProjectLayout>
  )
}

const beaconStages = [
  ['Power and reference', <>6–12 V in through a reverse-polarity diode and a 3.3 V low-dropout regulator. Two 12 kΩ resistors and a buffer make a <strong>1.65 V mid-rail (VREF)</strong>, so every stage can swing both ways on a single supply.</>],
  ['Pickup', <>An IR phototransistor feeds a <strong>transimpedance amplifier</strong> with 1 kΩ feedback. The gain is kept low on purpose so ambient light cannot saturate the first stage.</>],
  ['Filtering and amplification', <><strong>Eight cascaded multiple-feedback band-pass stages</strong> tuned near 2 kHz, Q of about 5. Stages 1–4 give about 2.5× each, 5–6 about 1.5×, 7–8 about 1×. In series they reject the 1.5 kHz and 2.5 kHz beacons and the DC and 120 Hz parts of room light.</>],
  ['Peak detection', <>A <strong>precision peak detector</strong>: op-amp, diode, 0.1 µF hold capacitor and 47 kΩ discharge, about a 5 ms time constant. Taking feedback after the diode cancels its forward drop.</>],
  ['Threshold', <>A <strong>comparator with hysteresis</strong> (12 kΩ / 24 kΩ divider, 82 kΩ positive feedback) switches when the peak rises above about 2.3 V and releases below about 2.0 V. The 0.3 V band stops it chattering at the edge of range.</>],
  ['Output', <>A buffer isolates the comparator so the LED (220 Ω) cannot shift the threshold. The same signal drives an active-low digital output.</>],
]

const beaconFixes = [
  {
    title: 'Op-amp inputs swapped',
    problem: 'Our hand-drawn schematic had + and − reversed on the transimpedance amp and all eight filter stages. The breadboard was right; we soldered from the drawing, which put every feedback resistor on the + input.',
    fix: 'Moved each feedback node to the − pin and tied each + pin to VREF.',
  },
  {
    title: 'Stages attenuating instead of amplifying',
    problem: 'With the polarity fixed, every output sat correctly at 1.65 V DC, but injecting a 2 kHz sine and probing in order showed stages 1, 3 and 4 at about 0.7× and stage 7 at about 0.3×.',
    fix: 'Continuity checks found those stages’ shunt resistors were never connected to VREF. Connecting them brought stage 1 to 2.6×, the first two stages together to about 6–7×, and with a 200 mV input the later stages swung rail to rail.',
  },
  {
    title: 'Reference buffer with no power',
    problem: 'The VREF buffer’s 0.1 µF decoupling capacitor had been placed in series between the 3.3 V rail and pin 4.',
    fix: 'Wired pin 4 straight to the rail and moved the capacitor across pins 4 and 11 on every chip, re-routing the rails so each sits next to its pin.',
  },
  {
    title: 'Comparator that could not switch',
    problem: 'The values from our Lab 1 drawing could not place both thresholds between the no-beacon and beacon peak levels.',
    fix: 'Redesigned it with the 12 kΩ / 24 kΩ / 82 kΩ network and removed the pull-up, since the MCP6004 output is push-pull.',
  },
]

export function Ece118Page() {
  const project = projectBySlug.ece118
  return (
    <ProjectLayout project={project}>
      <ProjectHead
        project={project}
        lede="A single-supply analog circuit that picks a 2 kHz infrared beacon out of room light and turns it into a clean digital output."
      >
        <p className="body">
          Built for ECE 118 at UC Santa Cruz with lab partners. We assembled the detector on a
          breadboard in Lab 1, then rebuilt it on perfboard in Lab 2 and brought it up one stage at a
          time. Most of what I learned came from the parts that did not work the first time.
        </p>
        <Facts items={[
          ['Core parts', 'Four MCP6004 quad op-amps, IR phototransistor, 3.3 V LDO regulator'],
          ['Board', '39 × 27 hole perfboard, hand-soldered'],
          ['Status', 'Built on perfboard; stage gains measured after debugging. One intermittent reference dropout is still to be traced.'],
        ]} />
      </ProjectHead>

      <Figure
        className="figure-lead"
        image={media.perfboard}
        sizes="(max-width: 900px) 100vw, 1258px"
        alt="Hand-soldered perfboard with four quad op-amp chips in a row, filter resistors and capacitors, a blue screw terminal and a green LED"
        label="Component side"
        caption="Power input, regulator and its capacitors along the top edge. The four op-amp chips sit in a row with each stage’s parts beside it; the green LED is at the left edge."
        eager
      />

      <Chapter
        stage="Signal path"
        title="Six stages from light to logic"
        wide
        media={
          <Figure
            image={media.schematic}
            zoomable
            sizes="(max-width: 900px) 100vw, 1320px"
            alt="Full schematic of the beacon detector: power and 1.65 V reference, phototransistor and transimpedance amplifier, eight band-pass stages, precision peak detector, comparator with hysteresis and LED output buffer"
            label="Full schematic, as built"
            caption="Redrawn after the perfboard bring-up so it matches the board, including the corrected op-amp inputs and the redesigned comparator."
          />
        }
      >
        <ol className="steps">
          {beaconStages.map(([name, text], i) => (
            <li key={name}>
              <span className="mono step-no">{String(i + 1).padStart(2, '0')}</span>
              <span className="step-name">{name}</span>
              <span className="step-text">{text}</span>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter stage="Design choice" title="Eight gentle filters instead of a few sharp ones">
        <p>
          The MCP6004 cannot support high-Q stages, so a narrow 2 kHz passband had to come from
          cascading many low-Q stages rather than from one or two sharp ones. The trade-off is board
          space and part count, which is also why the design outgrew the original 7 × 9 cm board.
        </p>
      </Chapter>

      <Chapter stage="Breadboard" title="Built, but never reliable">
        <p>
          In Lab 1 we assembled the complete eight-stage detector on a breadboard. It never produced
          a stable, correct output: during testing, one filter op-amp sat near the 3.3 V rail instead
          of its 1.65 V bias, and we did not confirm a fix before the deadline. The checkoff moved to
          the soldered version.
        </p>
      </Chapter>

      <Chapter
        stage="Perfboard"
        title="Debugging the soldered board"
        media={
          <Figure
            image={media.solderSide}
            sizes="(max-width: 900px) 100vw, 880px"
            alt="Solder side of the perfboard, with bare-wire power and reference rails running across the board and insulated jumpers between stages"
            label="Solder side"
            caption="Bare-wire buses carry +3.3 V, ground and VREF; insulated jumpers carry signals between stages and power to each chip."
          />
        }
      >
        <p>
          Almost every fault traced back to the schematic we soldered from, not to the soldering
          itself. Testing stage by stage with a scope, DC bias first and then AC gain, found each one.
        </p>
        <ul className="fixes">
          {beaconFixes.map((f) => (
            <li key={f.title}>
              <h3>{f.title}</h3>
              <dl>
                <dt>Found</dt><dd>{f.problem}</dd>
                <dt>Fix</dt><dd>{f.fix}</dd>
              </dl>
            </li>
          ))}
        </ul>
      </Chapter>

      <Chapter stage="Same lab" title="Track-wire sensing">
        <p>
          The same lab used this signal chain to sense a 24–26 kHz track wire. A 10 mH pickup coil
          with a 3.3 nF capacitor forms an LC tank with an ideal resonance of about 27.7 kHz. With the
          wire on, the tank showed a 25.55 kHz waveform at 35.0 mVpp; with it off, about 1.2 mVpp and
          no stable signal.
        </p>
        <p>
          That breadboard detector never reached a reliable logic output. The peak detector produced
          roughly 70–90 mV with the wire close, far below the 1.8 V comparator threshold it was
          designed against. It taught me the same lesson as the beacon board: a correct signal at the
          sensor does not guarantee a usable output, and each stage has to hand the next one a signal
          that is large enough and correctly biased.
        </p>
      </Chapter>

      <Chapter stage="Next" title="What is left">
        <p>
          VREF dropped out once during testing and recovered on its own, which points to a marginal
          solder joint we still need to find. Scope captures will be added here.
        </p>
      </Chapter>
    </ProjectLayout>
  )
}

export function RobotPage() {
  const project = projectBySlug.robot
  return (
    <ProjectLayout project={project}>
      <ProjectHead
        project={project}
        lede="It finds its opponent, hits it, then goes looking for the towers. Nobody touches it after the start."
      >
        <p className="body">
          This was the final project for ECE 118, Mechatronics, at UC Santa Cruz. Three of us had five
          weeks to build a robot that could hit an opponent with ping-pong balls and put balls through
          the right holes in two tower targets, in under two minutes. I was mechanical lead, working
          with a software lead and an electrical lead.
        </p>
        <Facts items={[
          ['My part', 'Mechanical lead: chassis, drivetrain mounts, ball feed and launcher, designed in Onshape'],
          ['Size', 'Had to start inside an 11 × 11 × 11 in cube'],
          ['Built with', 'Laser-cut plywood, 3D-printed parts, PVC half-pipe, two gearmotors, a flywheel launcher and a solenoid gate'],
          ['Status', 'Finished December 2026; passed the autonomous minimum-specification challenge.'],
        ]} />
      </ProjectHead>

      <div className="figure-lead"><Video clip={robotVideos.opponent} /></div>

      <Chapter
        stage="Chassis"
        title="Flat parts that slot together"
        media={
          <Figure
            image={media.robotDrivetrain}
            sizes="(max-width: 900px) 100vw, 880px"
            alt="Laser-cut plywood baseplate with two gearmotors held between slotted plywood supports, each driving a blue wheel"
            label="Drivetrain · mid-November"
            caption="Two gearmotors in slotted plywood mounts. Driving the wheels separately lets the robot turn in place, which is also how it aims."
          />
        }
      >
        <p>
          I designed the body as flat plywood panels joined with tabs and slots. That made it quick to
          change: when something did not fit, we could edit one panel in Onshape and cut it again
          without rebuilding the rest. The base is 10 × 10 in, which left a little room inside the
          size limit for bumpers and wheels.
        </p>
      </Chapter>

      <Chapter
        stage="Ball feed"
        title="Let gravity do the work"
        media={
          <Figure
            image={media.robotFeed}
            sizes="(max-width: 900px) 100vw, 880px"
            alt="Upper deck of the robot during assembly: two white PVC half-pipe runs joined by red printed elbows on plywood pillars, beside a red launcher tube"
            label="Upper deck · late November"
            caption="The track folds back on itself to hold more balls in the same footprint, then drops them toward the launcher."
          />
        }
      >
        <p>
          Balls roll down a folded track made from PVC half-pipe and printed elbows. A solenoid at the
          bottom lets them through to a spinning flywheel. Using gravity meant one less motor to
          mount, power and control.
        </p>
      </Chapter>

      <Chapter
        stage="What went wrong"
        title="The gate that worked until the flywheel spun"
        media={
          <Figure
            image={media.robotSolenoid}
            sizes="(max-width: 900px) 100vw, 880px"
            alt="A small solenoid on a red printed bracket, its plunger reaching into the side of the red launcher guide"
            label="Solenoid gate"
            caption="The plunger enters from the side to hold the next ball back."
          />
        }
      >
        <p>
          The larger solenoids had run out, so we used a smaller one with less travel. It held the
          balls when everything was still. With the flywheel running, vibration sometimes shook extra
          balls past the closed gate, and the robot fired more than it meant to.
        </p>
        <p>
          We carried enough balls to pass anyway, but I would not call it solved. Next time I would
          give the gate more overlap, and test it loaded with the flywheel running from the start.
          Each part had worked alone. The problem only showed up once they were together.
        </p>
      </Chapter>

      <Chapter
        stage="The run"
        title="Find it, follow the tape, fire"
        media={
          <>
            <Video clip={robotVideos.tape} />
            <Figure
              image={media.robotField}
              sizes="(max-width: 900px) 100vw, 880px"
              alt="The finished plywood robot on a white field with black tape edges, with orange balls loaded in its track"
              label="Final robot · December 3"
              caption="Loaded and on the field."
            />
          </>
        }
      >
        <p>
          The robot spins until it picks up the opponent’s 2 kHz infrared beacon, then fires. After
          that it follows the tape around the edge of the field, stops when a sensor sees a tower’s
          white banner, and shoots. Bumper switches tell it when it has hit something so it can back
          away.
        </p>
      </Chapter>
    </ProjectLayout>
  )
}

export function LittlefolioPage() {
  const project = projectBySlug.littlefolio
  return (
    <ProjectLayout project={project}>
      <ProjectHead project={project} lede="Built for a problem close to home.">
        <p className="body">
          Littlefolio is an iOS and web app for the paperwork behind a home daycare: attendance,
          billing and records. It started with watching my mom run hers. I piloted it there, then
          launched it on the web and the App Store. It was called Little Ledger until December 2026.
        </p>
        <Facts items={[
          ['For', 'Home daycares, usually one provider and maybe an assistant'],
          ['Built with', 'Next.js, Supabase with row-level security, Stripe; SwiftUI for iOS'],
          ['Status', 'On the App Store since December 2026, and live on the web.'],
          ['Website', <a href={links.littlefolio} target="_blank" rel="noreferrer">mylittlefolio.com <Arrow /></a>],
          ['iPhone', <a href={links.littlefolioAppStore} target="_blank" rel="noreferrer">App Store <Arrow /></a>],
        ]} />
      </ProjectHead>

      <Figure
        className="figure-lead"
        image={media.littlefolioScreens}
        zoomable
        sizes="(max-width: 900px) 100vw, 1320px"
        alt="Five Littlefolio App Store screens: today's attendance, a monthly bill, a parent signing out a child, billing from paper sheets, and assistant accounts"
        label="App Store screens"
        caption="Attendance, bills, parent signatures, billing from paper sheets and assistant accounts. The names are sample data."
        eager
      />

      <Chapter stage="The problem" title="A daycare is also a small business">
        <p>
          My mom runs a small in-home daycare. I saw how much of her time went to the work
          around the kids: attendance records, billing each family under its own arrangement,
          tracking payments and expenses, and keeping paperwork an accountant can use.
        </p>
        <p>
          Most childcare software is built for centers with staff and a front desk. A home provider
          is usually one person who needs the same records without the overhead, which is the gap I
          decided to build for.
        </p>
      </Chapter>

      <Chapter stage="Discovery" title="Talking to providers">
        <p>
          Beyond my mom’s daycare, I called and talked with other home daycare providers to
          understand how they handle attendance, billing and records, where the time goes, and which
          problems are worth solving first. Those conversations decide what gets built and what gets
          left out.
        </p>
      </Chapter>

      <Chapter stage="What it does" title="From sign-in to a finished bill">
        <ul className="bullets">
          <li><strong>Attendance:</strong> parents sign children in and out on the device, and missed times can be fixed later.</li>
          <li><strong>Billing:</strong> attendance becomes a bill, with custom rates, overtime and billing periods for each family.</li>
          <li><strong>Paper sheets:</strong> take a photo of a paper sign-in sheet to import it.</li>
          <li><strong>Payments and expenses:</strong> track what has been paid, and scan receipts.</li>
          <li><strong>Sleep log:</strong> start and stop naps from the Today screen.</li>
          <li><strong>Assistants:</strong> each helper gets their own login, and the provider chooses what they can open.</li>
          <li><strong>Reports:</strong> see each month at a glance.</li>
        </ul>
      </Chapter>

      <Chapter stage="Decisions" title="What I held on to">
        <ul className="bullets">
          <li><strong>A smart notebook, not a dashboard.</strong> Plain English, no accounting jargon, and it has to work without live support.</li>
          <li><strong>Every number shows its work.</strong> Totals show how they were calculated, and the provider can review and adjust them.</li>
          <li><strong>Records for an accountant, not tax advice.</strong> It organizes income, expenses and reports; it never files taxes.</li>
          <li><strong>Each provider’s data stays separate.</strong> It is isolated at the database level.</li>
        </ul>
        <p>
          Each feature has to make sense to a provider who may not be comfortable with software, on a
          phone, at the end of a long day.
        </p>
      </Chapter>
    </ProjectLayout>
  )
}

export function SeymourPage() {
  const project = projectBySlug.seymour
  return (
    <ProjectLayout project={project}>
      <ProjectHead project={project} lede="An exhibit has to survive kids, water and a whole day with nobody watching it.">
        <p className="body">
          For my senior capstone, our team is building two hands-on exhibits for the Seymour Marine
          Discovery Center in Santa Cruz. One lets visitors make a storm and protect a beach from it.
          The other shows how groundwater moves. I manage the project across both exhibits and own
          the electrical and water systems that they run on.
        </p>
        <Facts items={[
          ['For', 'Seymour Marine Discovery Center, UC Santa Cruz'],
          ['My role', 'Project management, electrical systems, power distribution, water systems, and integration across both exhibits'],
          ['Status', 'In development, 2026–2027. The concept and success criteria are drafted; my systems have not been built or tested yet.'],
        ]} />
      </ProjectHead>

      <Figure
        className="figure-lead"
        image={media.seymourSystem}
        zoomable
        sizes="(max-width: 900px) 100vw, 1320px"
        alt="Overview diagram: a DC supply and protected distribution feed power to the wave and aquifer exhibits, while water fill, pumps, filters and a drain serve both"
        label="System overview · concept"
        caption="How power and water reach the two exhibits."
        eager
      />

      <Chapter stage="Research" title="Turning the science into something you can touch">
        <p>
          A reef protects a beach by breaking waves before they arrive. Groundwater moves slowly
          through sand and rock where nobody can see it. The hard part is showing each idea to
          someone who walks up, plays for a minute and moves on.
        </p>
        <p>
          In the wave exhibit, a visitor turns a knob to make bigger waves and a crank to raise a
          reef. Pressure sensors before and after the reef measure the waves, and lights show the
          difference. If the waves reach the beach too hard, the rocks start to slide. A button puts
          the beach back for the next person.
        </p>
      </Chapter>

      <Chapter stage="Project management" title="Keeping two exhibits on one plan">
        <p>
          The two exhibits share a bench, a power supply and a water system, so a change on one side
          can break the other. I coordinate the two teams, set the requirements for the shared
          systems, track deliverables, and define how we will prove each part works.
        </p>
      </Chapter>

      <Chapter stage="Electrical" title="One power system for everything">
        <p>
          Motors, pumps, sensors, lights and controllers all run from the same supply. I am working
          out the power budget, how power is distributed, and what protects each branch if something
          fails. That includes how the sensors and controls connect, so both exhibits come together
          as one system.
        </p>
      </Chapter>

      <Chapter stage="Public use" title="Built for a full day of visitors">
        <p>
          A museum exhibit runs all day around children and water, and the staff have to be able to
          look after it. These are the targets I wrote for our testing. We still need to confirm them
          with the museum, and the electrical safety checks need faculty and facilities review.
        </p>
        <ul className="bullets">
          <li><strong>Safety:</strong> no hazardous voltage anywhere a visitor can reach.</li>
          <li><strong>Leaks:</strong> no water in the electrical compartments during a 30-minute run.</li>
          <li><strong>Refill:</strong> one staff member can top up each exhibit in 5 minutes.</li>
          <li><strong>Drain:</strong> at least 95% of the water out within 10 minutes.</li>
          <li><strong>Filters:</strong> catch all large debris and keep at least 90% of the normal flow.</li>
          <li><strong>Repairs:</strong> any pump or filter out in 5 minutes with ordinary tools.</li>
        </ul>
      </Chapter>

      <Chapter stage="Next" title="From concept to bench">
        <p>
          Next is a power budget from the real parts, then the first bench tests of the power and
          water systems. I will add photos and results here as they happen.
        </p>
      </Chapter>
    </ProjectLayout>
  )
}

export function DevicesPage() {
  const project = projectBySlug.devices
  return (
    <ProjectLayout project={project}>
      <ProjectHead project={project} lede="Measure the part, fit the model, then find where the model stops being true.">
        <p className="body">
          Two experiments from ECE 171L, the analog electronics lab at UC Santa Cruz. The first pulled
          the parameters out of a diode. The second compared three ways to copy a current with
          transistors.
        </p>
        <Facts items={[
          ['Parts', '1N4148 diode, CA3086 transistor array, LM348 op-amps'],
          ['Tools', 'Keysight oscilloscope, waveform generator and multimeter'],
          ['Diode result', 'Ideality factor 1.66 ± 0.34 (four bias points); scale current 0.82 ± 0.12 nA (eight points)'],
        ]} />
      </ProjectHead>

      <Chapter stage="Diode" title="Where the equation runs out" media={<DiodeChart />}>
        <p>
          I swept the diode in 20 steps and used the middle of the curve to work out its scale
          current. The ideality factor came from a separate test: swap the diode for known resistors
          until the small-signal response matches, at four bias points.
        </p>
        <p>
          The measured points track the ideal equation through the middle, then fall below it above
          roughly 0.65 V. At the top of the sweep the equation predicts about 13 mA and the diode
          carried 8.25 mA. The simple equation leaves out series resistance and self-heating, which
          matter more as current rises.
        </p>
        <p>
          One of the four bias points gave an ideality factor of 1.16 while the others were 1.77 to
          1.94. I kept it in the average. The method depends on subtracting two close voltages, so a
          few millivolts of error moves the answer a lot.
        </p>
      </Chapter>

      <Chapter
        stage="Distortion"
        title="How small is a small signal?"
        media={
          <Figure
            image={media.scopeFft}
            sizes="(max-width: 900px) 100vw, 880px"
            alt="Keysight oscilloscope showing a 25 kHz sine wave and its FFT, with peaks at 25, 50 and 75 kHz"
            label="Scope capture · 64 mVpp"
            caption="The purple trace is the FFT. The peaks at 50 and 75 kHz are distortion added by the diode."
          />
        }
      >
        <p>
          A diode only looks like a resistor for tiny signals. I drove it at 25 kHz and watched the
          FFT as the level went up. At 2 mVpp, any distortion was lost in the noise. At 16 mVpp a second
          harmonic appeared. By 64 mVpp it was obvious, 33 dB below the main tone.
        </p>
      </Chapter>

      <Chapter stage="Current mirrors" title="Three ways to copy a current">
        <p>
          A current mirror should deliver the same current whatever the output voltage. I swept three
          designs from near 0 to about 15 V.
        </p>
        <div className="table-scroll">
          <table className="data-table">
            <thead><tr><th>Mirror</th><th>Output ÷ reference</th><th>Output resistance</th></tr></thead>
            <tbody>
              <tr><td>Basic</td><td>1.001</td><td>67 kΩ (datasheet estimate 64 kΩ)</td></tr>
              <tr><td>Base-current compensated</td><td>0.994</td><td>125 kΩ, uncertain</td></tr>
              <tr><td>Wilson</td><td>0.948</td><td>Above 140 kΩ, limit of my data</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          The Wilson mirror was the flattest, as expected. My readings moved in 0.1 mA steps, too
          coarse to measure its real resistance, which theory puts in the megohms. If I did it again, I
          would use a larger sense resistor to see smaller changes.
        </p>
      </Chapter>
    </ProjectLayout>
  )
}
