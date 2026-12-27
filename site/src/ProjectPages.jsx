import { useEffect, useRef, useState } from 'react'
import { links, media, betterkeyVideos, robotVideos, projects, projectBySlug } from './content.jsx'
import { Header, Contact, Figure, Video, Arrow, Facts, AppStoreBadge } from './components.jsx'
import DiodeChart from './DiodeChart.jsx'
import Exploded from './Exploded.jsx'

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

// Opens once when it scrolls into view, then the button takes over. Phones get the upright view.
function ExplodedFigure() {
  const ref = useRef(null)
  const [near, setNear] = useState(false)
  const [open, setOpen] = useState(false)
  const [tall, setTall] = useState(() => window.matchMedia('(max-width: 700px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 700px)')
    const change = () => setTall(mq.matches)
    mq.addEventListener('change', change)
    const load = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); load.disconnect() } }, { rootMargin: '300px' })
    const play = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOpen(true); play.disconnect() } }, { threshold: 0.6 })
    load.observe(ref.current)
    play.observe(ref.current)
    return () => { mq.removeEventListener('change', change); load.disconnect(); play.disconnect() }
  }, [])
  return (
    <figure className="figure">
      <div ref={ref}>
        <Exploded
          view={tall ? 'tall' : 'wide'}
          open={open}
          load={near}
          alt="Render of the V11 lock separated into its parts: door plate, coupling, housing, motor, circuit board, battery holders, two batteries, inner cover and lid"
        />
      </div>
      <button type="button" className="explode-toggle" onClick={() => setOpen((v) => !v)}>
        {open ? 'Put it back together' : 'Take it apart'}
      </button>
      <figcaption>
        <span className="mono">CAD render · V11</span>
        The mounting plate and coupling to the deadbolt, the housing, then the motor, circuit board, batteries, inner cover and lid.
      </figcaption>
    </figure>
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
          V1 was built from development boards. V2 replaces them with two boards I designed: a four-layer
          receiver for the lock and a two-layer
          board for the fob. The{' '}
          <a href={projectBySlug['rf-pcb'].href}>electronics page</a> goes through both. After they were laid out, I went back through them to bring the cost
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

      <Chapter stage="Inside" title="Everything has to share one small box" wide media={<ExplodedFigure />}>
        <p>
          The batteries sit on either side of the motor, so the circuit board is a U that wraps around
          it. The lid slides off to change the batteries without taking anything off the door. Each of
          those choices depended on the others, so the board and the enclosure were designed together.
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
  const full = '(max-width: 900px) 100vw, 1320px'
  return (
    <ProjectLayout project={project}>
      <ProjectHead
        project={project}
        lede="One board on your key, one board on your door, and a radio link between them."
      >
        <p className="body">
          The story of the product, from the idea to the enclosure and prototypes, is on{' '}
          <a href={projectBySlug.betterkey.href}>its own page</a>. This page is the electrical side. V1 ran on
          development boards. For V2 I designed two boards in KiCad, a receiver that turns the lock and
          a transmitter small enough to live on a key.
        </p>
        <Facts items={[
          ['Receiver', '62 × 62 mm, 4 layers. nRF52840 radio module, DRV8213 motor driver, two CR123A cells'],
          ['Transmitter', '19 × 32.8 mm, 2 layers, 0.8 mm thick. nRF52805 radio module, one CR2016 coin cell'],
          ['Checks', 'Zero KiCad errors on both boards, and a second review of each in Flux'],
          ['Status', 'Designed and routed. Neither board has been built, powered on or tested yet, and the firmware still has to be written.'],
        ]} />
      </ProjectHead>

      <Figure
        className="figure-lead"
        image={media.boardsPair}
        sizes={full}
        alt="Top views of both boards at the same scale: a U-shaped receiver with electronics across the top and a battery position on each leg, and a much smaller transmitter with two button positions"
        label="Receiver and transmitter · same scale"
        caption="KiCad renders. The radio modules, buttons and battery holders have no 3D models, so they show as bare pads."
        eager
      />

      <h2 className="board-title">The receiver</h2>

      <Chapter
        stage="System"
        title="Listen, turn the lock, know when to stop"
        wide
        media={
          <Figure
            image={media.pcbBlock}
            zoomable
            sizes={full}
            alt="Block diagram: two CR123A cells feed a protection block, then the battery rail splits to a 3.3 V buck converter powering the radio and MCU, a battery-sense divider, the DRV8213 motor driver for the 6 V worm-gear motor, and a brake dump circuit"
            label="Receiver · block diagram"
            caption="How power and signals move through the board."
          />
        }
      >
        <p>
          The receiver waits for the key, then drives a 6 V worm-gear motor that turns the deadbolt.
          The radio and the motor share the same two batteries, and most of the design is about
          keeping them from upsetting each other.
        </p>
      </Chapter>

      <Chapter stage="Power" title="Protect the batteries from the motor">
        <p>
          Power goes through a fuse, a reverse-polarity diode and a controlled startup chip before it
          reaches anything else. A buck converter then makes a steady 3.3 V for the radio.
        </p>
        <p>
          A motor can push energy back into the supply when it stops, and these cells are not
          rechargeable. The diode keeps that energy out of them. If it raises the motor supply to about
          7.9 V, a detector switches in a 7.5 Ω resistor to burn it off.
        </p>
      </Chapter>

      <Chapter
        stage="Motor"
        title="A jam might not look like a jam"
        wide
        media={
          <Figure
            image={media.pcbMotor}
            zoomable
            sizes={full}
            alt="Schematic sheet for the DRV8213 motor driver, with its current-sense resistor, stall timing capacitor, reference divider, fault and stall outputs, and motor connector"
            label="Receiver · motor driver schematic"
            caption="R16 sets the current limit and C17 sets how long the driver waits before calling a stall."
          />
        }
      >
        <p>
          The DRV8213 measures motor current without a separate sense resistor in the motor path. I set
          it to limit at about 620 mA. If the current stays there for about 65 ms, longer than a normal
          start should take, it shuts the motor off and tells the processor. Faults have their own
          signal.
        </p>
        <p>
          The catch is weak batteries. The motor draws about 650 mA stalled at 6 V. If the supply sags to
          5.5 V, I estimate a stall of about 580 mA, which is below the limit, so the driver might never
          notice. The firmware also needs a hard time limit on every move. The board has no position
          sensor, so it cannot assume where the bolt is.
        </p>
      </Chapter>

      <Chapter
        stage="Layout"
        title="Build the board around the motor and batteries"
        wide
        media={
          <>
            <Figure
              image={media.pcbLayout}
              zoomable
              sizes={full}
              alt="Top copper layer of the routed receiver in red, inside the U-shaped board outline"
              label="Receiver · top copper"
              caption="The empty area at the top left is kept clear for the antenna."
            />
            <Figure
              image={media.pcbGround}
              zoomable
              sizes={full}
              alt="The first inner layer as one continuous ground fill in the shape of the board, with a rectangular cut-out at the top left under the antenna"
              label="Receiver · ground layer"
              caption="One unbroken ground plane under the parts, with the same corner cut out."
            />
          </>
        }
      >
        <p>
          My first layout was a 64 × 21 mm strip with the batteries wired in separately. This one is a U
          that carries both batteries and leaves the middle open for the motor. It is a bigger board,
          but it means fewer wires to route and assemble.
        </p>
        <p>
          The radio sits in one top corner and the motor supply in the other. The noisiest trace on the
          board, the buck converter's switch node, is about 4 mm long and never changes layers. Four
          layers let me keep one of them as solid ground, and copper stays off every layer under the
          antenna.
        </p>
      </Chapter>

      <h2 className="board-title">The transmitter</h2>

      <Chapter
        stage="Packaging"
        title="A radio that fits on a key"
        wide
        media={
          <>
            <Figure
              image={media.transmitter3d}
              sizes={full}
              alt="Angled render of the small transmitter board, with a notch in the upper right, two button positions marked lock and unlock, a status LED and programming pads"
              label="Transmitter · render"
              caption="The notch at the upper right makes room for the keyring hole."
            />
            <Figure
              image={media.transmitterBlock}
              zoomable
              sizes={full}
              alt="Block diagram: a CR2016 coin cell feeds a set of capacitors and then the nRF52805 radio module, with two buttons, a status LED and programming pads, and a radio link to the receiver"
              label="Transmitter · block diagram"
              caption="Eleven parts, and a battery holder that is wired in by hand."
            />
          </>
        }
      >
        <p>
          The fob has to hold the head of a real house key, a coin cell, two buttons and this board
          inside a 26 × 36 × 12 mm case. So the board is thin, has parts on one side only, and uses a
          smaller radio module than the receiver. It is programmed through six bare pads, because even a
          tiny connector would take up space.
        </p>
      </Chapter>

      <Chapter stage="Coin cell" title="No regulator, on purpose">
        <p>
          The radio runs straight from the 3 V cell. That saves space and parts, and avoids the power a
          regulator would use. The trade-off is that the module is only guaranteed its full output at
          3.3 V or more, so I can't promise a range yet.
        </p>
        <p>
          Coin cells also struggle with short bursts of current, which is exactly what a radio asks
          for. I put 47 µF, 10 µF and 100 nF capacitors next to the module to help. A cold or
          nearly empty cell is the first thing I want to measure.
        </p>
      </Chapter>

      <Chapter
        stage="Antenna"
        title="A metal key is a bad neighbor"
        wide
        media={
          <Figure
            image={media.transmitterLayout}
            zoomable
            sizes={full}
            alt="Front copper in red and back copper in blue for the transmitter, both stopping short of the top of the board where the antenna sits"
            label="Transmitter · front and back copper"
            caption="Both layers stop before the top edge, where the antenna sits."
          />
        }
      >
        <p>
          Metal near an antenna weakens it, and this antenna shares a case with a key, a keyring and a
          battery. I moved the module 2 mm up and 1.5 mm across to get it further from the key, and kept
          copper off the full width of the board around the antenna. In CAD that leaves about 4.5 mm to
          the key and 3.7 mm to the battery holder. Whether that is enough is a question for the real thing.
        </p>
      </Chapter>

      <h2 className="board-title">Getting them made</h2>

      <Chapter stage="Manufacturing" title="What the factory needs to know">
        <p>
          The receiver has sixteen vias that land inside solder pads. Left open, they can pull solder
          away from the part, so they have to be filled and capped with copper. That is an extra process
          and an extra cost, and it goes out as a written requirement with the order. The transmitter
          was laid out to avoid it.
        </p>
        <p>
          I also went back through both designs to bring the cost down. The battery holders and motor
          wires are soldered by hand on this first round.
        </p>
      </Chapter>

      <Chapter stage="Next" title="The first time I turn them on">
        <p>
          Zero errors in KiCad means the files agree with each other. It doesn't mean the boards work.
          The plan is a small first batch, starting on a current-limited bench supply with the motor
          disconnected from any door.
        </p>
        <ol className="steps">
          {[
            ['Power', 'Check the 3.3 V supply and make sure the motor never twitches on startup or reset.'],
            ['Programming', 'Load firmware onto both boards and confirm they can always be recovered.'],
            ['Motor', 'Run it both ways, then jam it on purpose. Compare the real current limit and timing with the design.'],
            ['Stopping', 'Watch the supply on a scope while the motor stops and reverses, to see whether the energy dump does its job.'],
            ['Batteries', 'Repeat with fresh, cold and nearly empty cells, on both boards.'],
            ['Radio', 'Measure range with the case closed, a key in the fob and the lock on a door.'],
          ].map(([name, text], i) => (
            <li key={name}>
              <span className="mono step-no">{String(i + 1).padStart(2, '0')}</span>
              <span className="step-name">{name}</span>
              <span className="step-text">{text}</span>
            </li>
          ))}
        </ol>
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
          Littlefolio is an iPhone, iPad and web app for the paperwork behind a home daycare:
          attendance, billing and records. It started with watching my mom run hers. I piloted it
          there, then launched it on the web and the App Store. It was called Little Ledger until
          December 2026.
        </p>
        <div className="project-links">
          <AppStoreBadge href={links.littlefolioAppStore} />
          <a className="explore" href={links.littlefolio} target="_blank" rel="noreferrer">Open the web app <Arrow /></a>
        </div>
        <Facts items={[
          ['For', 'Home daycares, usually one provider and maybe an assistant'],
          ['My part', 'All of it: design, code, launch, pricing and outreach'],
          ['Built with', 'SwiftUI for iPhone and iPad, Next.js for the web, Supabase behind both'],
          ['Price', 'First month free, then $14.99 a month with everything included'],
          ['Status', 'On the App Store since December 2026, and live on the web. Early days for customers.'],
        ]} />
      </ProjectHead>

      <Figure
        className="figure-lead"
        image={media.littlefolioDevices}
        zoomable
        sizes="(max-width: 900px) 100vw, 1320px"
        alt="Littlefolio on three devices: yearly reports on a laptop, today's attendance on an iPad and November billing on an iPhone"
        label="Web, iPad and iPhone"
        caption="Mockup devices, real app. The daycare and its numbers are made up."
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

      <Chapter
        stage="What it does"
        title="From sign-in to a finished bill"
        media={
          <Figure
            image={media.littlefolioScreens}
            zoomable
            sizes="(max-width: 900px) 100vw, 880px"
            alt="Five Littlefolio App Store screens: today's attendance, a monthly bill, a parent signing out a child, billing from paper sheets, and assistant accounts"
            label="App Store screens"
            caption="The artwork I made for the App Store. The names are sample data."
          />
        }
      >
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

      <Chapter
        stage="How it's built"
        title="Two apps, one set of records"
        media={
          <Figure
            image={media.littlefolioWeb}
            zoomable
            sizes="(max-width: 900px) 100vw, 880px"
            alt="Littlefolio's Reports page in a web browser, with a year of billing for a sample daycare and links to attendance, sleep and tax records"
            label="Web app"
            caption="Reports on the web. The daycare and every number in it are made up."
          />
        }
      >
        <p>
          The website is Next.js. My first plan for the iPhone was to wrap that website in an app shell,
          but I ended up writing it in SwiftUI. Both use the same Supabase database, so a parent can sign
          a child in on an iPad and the provider can make the bill on a laptop.
        </p>
        <p>
          Sharing one database was harder than sharing one design. At one point the two apps stored the
          end of a billing period differently: one saved the last day, the other saved the day after. I
          had to write down exactly what each record means and make both apps follow it, without
          changing any bill that already existed.
        </p>
      </Chapter>

      <Chapter stage="Privacy" title="These are other people's children">
        <p>
          The records include children's names, schedules and parents' signatures. Every daycare's rows
          are separated by rules in the database itself, so a mistake in the app should not be enough to
          show one provider another's families. The app never gets to say which daycare it belongs to.
          The server works that out from who is signed in.
        </p>
        <p>
          The release checklist uses two accounts. Signed in as the second, I try to read, change and
          delete the first one's records and open its files. If anything comes back, it doesn't ship.
        </p>
      </Chapter>

      <h2 className="board-title">Building it was the first half</h2>

      <Chapter stage="App Review" title="Three months to get through the door">
        <p>
          I first submitted the app in September. Apple sent it back several times before approving it
          on December 14. An app that works is only part of what they look at. If it offers Google
          sign-in, it needs Sign in with Apple too. Anyone who makes an account has to be able to delete
          it inside the app. The reviewer needs a working demo account and a clear explanation of who
          the app is for.
        </p>
        <p>The update that renamed it Littlefolio was approved a week later.</p>
      </Chapter>

      <Chapter stage="Payments" title="Two ways to pay, one subscription">
        <p>
          I planned to take payments only through Stripe on the website. The iPhone app now has its own
          subscription through Apple, which works differently and reports back differently. A provider
          can pay either way and it has to unlock the same account on every device.
        </p>
        <p>
          Most of the work was in the unusual cases: a card that fails, a refund, a free month that has
          already been used, or someone who starts checking out on the website and then subscribes on
          their phone. They should not end up paying twice.
        </p>
      </Chapter>

      <Chapter stage="Price" title="One price, because it's one person">
        <p>
          There is one plan: the first month free, then $14.99 a month with every feature. The person
          choosing it is usually also the one cooking lunch, so I didn't want them working out which tier
          they need.
        </p>
      </Chapter>

      <Chapter stage="Finding customers" title="Nobody was waiting for it">
        <p>
          Being on the App Store doesn't mean anyone finds you. I have been calling home daycare
          providers, and I tried a small first batch of emails. Email turned out to be its own
          engineering problem. You need a separate sending address with a good reputation, a list of who
          has already heard from you, and a way for people to say no that always works.
        </p>
        <p>
          It is too early to say what works. The calls are worth it either way, because they also
          decide what I build next.
        </p>
      </Chapter>
    </ProjectLayout>
  )
}

export function SeymourPage() {
  const project = projectBySlug.seymour
  const full = '(max-width: 900px) 100vw, 1320px'
  return (
    <ProjectLayout project={project}>
      <ProjectHead project={project} lede="An exhibit has to survive kids, water and a whole day with nobody watching it.">
        <p className="body">
          The Seymour Center is a marine science center on the coast in Santa Cruz. For my senior
          capstone, our team is designing two hands-on exhibits for its visitors. One lets people make a
          storm and protect a beach from it. The other shows how groundwater moves. I manage the project
          across both exhibits and own the power, plumbing and filtration that they share.
        </p>
        <Facts items={[
          ['For', 'Seymour Marine Discovery Center, UC Santa Cruz'],
          ['My role', 'Project management, including stakeholder communication and the budget, plus the shared power, plumbing and filtration for both exhibits'],
          ['Status', 'In development, 2026–2027. The concept and success criteria are drafted; nothing has been built or tested yet.'],
        ]} />
      </ProjectHead>

      <Figure
        className="figure-lead"
        image={media.seymourCoast}
        sizes={full}
        alt="The Seymour Center's low gabled buildings on a green bluff above the ocean, with waves reaching the cliffs"
        label="The Seymour Center"
        caption={<>The coast in the exhibit is right outside the building. Photo: <a className="figure-zoom-link" href="https://commons.wikimedia.org/wiki/File:Sunrise_view_from_the_Seymour_Center_@_Long_Marine_Lab_(2126867065).jpg" target="_blank" rel="noreferrer">Smart Destinations</a>, <a className="figure-zoom-link" href={links.ccBySa} target="_blank" rel="noreferrer">CC BY-SA 2.0</a>, cropped.</>}
        eager
      />

      <Chapter stage="Research" title="Turning the science into something you can touch">
        <p>
          Each exhibit starts from a published study. The hard part is showing its idea to someone who
          walks up, plays for a minute and moves on. So we start with the one thing a visitor should
          notice, and work out what they need to turn, press or see for that to happen.
        </p>
        <ul className="bullets research">
          <li>
            <strong>Reefs:</strong> a 2014 review found that coral reefs cut wave energy by 97% on
            average, most of it at the reef crest. In our tank the visitor controls the height of the reef,
            and a sensor on each side shows how much it takes out. It is there to show the effect, not to
            reproduce the number.
            <cite><a href={links.reefPaper} target="_blank" rel="noreferrer">Ferrario et al., Nature Communications, 2014 <Arrow /></a></cite>
          </li>
          <li>
            <strong>Groundwater:</strong> a 2023 study looked at a program in the Pajaro Valley, just down the
            coast, that gives landowners rebates for getting stormwater back into the ground. The
            aquifer exhibit is about the part nobody gets to see: what happens to water once it is down
            there.
            <cite><a href={links.rechargePaper} target="_blank" rel="noreferrer">Bruce et al., Nature Water, 2023 <Arrow /></a></cite>
          </li>
        </ul>
      </Chapter>

      <Chapter
        stage="Exhibit 1 · Waves"
        title="Can you protect the coast?"
        wide
        media={
          <>
            <Figure
              image={media.seymourWaveFront}
              zoomable
              sizes={full}
              alt="Concept drawing of the wave tank from the front: a wave paddle, a floating wave display, an adjustable reef, a sensor near the shore, and a rocky beach with a house, above a panel with storm power, reef height and beach reset controls"
              label="Concept drawing · front"
              caption="Our V10 concept, not to scale. The sizes and the rock mechanism still have to be tested."
            />
            <Figure
              image={media.seymourWaveOblique}
              zoomable
              sizes={full}
              alt="Concept drawing of the wave tank from above at an angle, with the reef running across the full width of the tank"
              label="Concept drawing · from above"
              caption="The reef spans the tank, so waves have to go over it instead of around it."
            />
          </>
        }
      >
        <p>
          A visitor turns one control to make bigger waves and another to raise the reef. Pressure
          sensors before and after the reef measure the waves, and two light displays show the
          difference. If the waves reach the beach too hard, the rocks start to slide toward the sea. A
          button puts the beach back for the next person.
        </p>
      </Chapter>

      <Chapter stage="Exhibit 2 · Groundwater" title="Showing what happens underground">
        <p>
          The second exhibit is about aquifers, the water held in the ground beneath us. It has to
          speed up something slow and open up something hidden. It shares its power, pumps and filters
          with the wave tank, which is where my part of the work comes in.
        </p>
      </Chapter>

      <Chapter
        stage="Systems"
        title="One power and water system for both"
        wide
        media={
          <>
            <Figure
              image={media.seymourSystem}
              zoomable
              sizes={full}
              alt="Overview diagram: a DC supply and protected distribution feed power to the wave and aquifer exhibits, while water fill, pumps, filters and a drain serve both"
              label="System overview · concept"
              caption="How power and water reach the two exhibits. The dark boxes are my part."
            />
            <Figure
              image={media.seymourWaveSignals}
              zoomable
              sizes={full}
              alt="Block diagram of the wave exhibit: two pressure sensors and the visitor controls feed a microcontroller board, which drives two LED displays, the wave generator and the erosion mechanism"
              label="Wave exhibit · sensors and controls"
              caption="Everything marked Vin has to come out of the same power budget."
            />
          </>
        }
      >
        <p>
          Motors, pumps, sensors, lights and controllers all run from the same supply. I am working out
          the power budget, how power is distributed, and what protects each branch if something fails.
          That includes how the sensors and controls connect, so both exhibits come together as one
          system.
        </p>
      </Chapter>

      <Chapter stage="Project management" title="Keeping two exhibits on one plan">
        <p>
          The two exhibits share a bench, a power supply and a water system, so a change on one side
          can break the other. I coordinate the two teams, keep the center up to date, look after the
          budget, set the requirements for the shared systems, and define how we will prove each part
          works.
        </p>
      </Chapter>

      <Chapter stage="Public use" title="Built for a full day of visitors">
        <p>
          A museum exhibit runs all day around children and water, and the staff have to be able to
          look after it. These are the targets I wrote for our testing. We still need to confirm them
          with the center, and the electrical safety checks need faculty and facilities review.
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
