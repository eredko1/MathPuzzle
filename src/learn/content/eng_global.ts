import { lesson } from '../types'

export const engGlobalLessons = [
  lesson({
    id: 'math-vector-fields', subject: 'math', title: 'Vector fields, divergence and curl', level: 3, minutes: 5,
    summary: 'What a vector field is, how to read divergence and curl, and what Green, Stokes and the divergence theorem say.',
    body: `A **vector field** assigns an arrow to every point: wind velocity on a weather map, the electric field around charges, the flow of water in a river.

## Reading a field
- **Divergence** $\\nabla\\cdot\\mathbf{F}$: a *number* at each point telling how much the field **spreads out** (source, positive) or **flows in** (sink, negative). Incompressible water has zero divergence away from taps and drains.
- **Curl** $\\nabla\\times\\mathbf{F}$: a *vector* telling how much the field **rotates** around a point and about which axis (paddle-wheel test: a small wheel placed in the flow spins if the curl is nonzero).
- **Gradient** $\\nabla f$: turns a scalar (height, temperature) into a field pointing uphill.

! Gradient fields have zero curl; and the curl of any field always has zero divergence.

## Line and surface integrals
- A **line integral** $\\int \\mathbf{F}\\cdot d\\mathbf{r}$ adds up the push of the field along a path: **work**.
- A **flux integral** $\\iint \\mathbf{F}\\cdot d\\mathbf{S}$ adds up how much of the field passes **through** a surface.

## Conservative fields
If the curl is zero in a simply connected region, the field is **conservative**: the line integral depends only on endpoints (a potential energy exists). Gravity and static electric fields are conservative; friction isn't.

## The big theorems
All say the same thing: **what happens on the boundary equals the total of what happens inside.**
- **Fundamental theorem of line integrals:** work along a path equals the change in potential.
- **Green's theorem** (plane): circulation around a loop equals the total curl inside.
- **Stokes' theorem:** circulation around a curve equals the flux of the curl through any surface it bounds.
- **Divergence (Gauss) theorem:** flux out of a closed surface equals the total divergence inside.

## Where you meet them
Maxwell's equations are written with exactly div and curl; fluid flow, heat flow and gravity all use them.`,
    quiz: [
      ['Vector fields lesson', 3, 'A small paddle wheel placed in a flow spins. This indicates the field has', 'nonzero curl there', ['nonzero divergence only', 'zero gradient', 'zero circulation'], 'Rotation.', 'Curl measures local spinning.'],
      ['Vector fields lesson', 3, 'A field that spreads out from a point like water from a tap has', 'positive divergence at the source', ['zero divergence everywhere', 'negative curl', 'a constant gradient'], 'Sources and sinks.', 'Divergence measures net outflow per volume.'],
      ['Vector fields lesson', 3, 'The divergence theorem says the flux out of a closed surface equals', 'the total divergence inside the enclosed volume', ['the curl on the surface', 'the gradient on the boundary', 'zero always'], 'Boundary equals interior total.', 'Gauss’s law is a physical version.'],
      ['Vector fields lesson', 3, 'If a field is conservative, the work it does moving a particle between two points', 'depends only on the endpoints, not the path', ['depends on the path length', 'is always zero', 'depends on speed'], 'A potential exists.', 'Gravity is an example.'],
    ],
  }),
  lesson({
    id: 'phys-statics', subject: 'physics', title: 'Statics: forces in equilibrium', level: 1, minutes: 4,
    summary: 'Free-body diagrams, moments, two-force members and why structures stand.',
    body: `**Statics** studies things that **don't move**: bridges, cranes, shelves. Two conditions describe equilibrium:
- The **sum of forces** is zero (no net push in any direction).
- The **sum of moments** (torques) about any point is zero (no net tendency to rotate).

## Free-body diagrams
The most valuable habit in engineering mechanics: **isolate** the object, draw it alone, and draw **every force and moment** acting on it (weights, supports, applied loads). Choose axes, then write equations. Most mistakes come from missing a force or drawing the wrong direction for a reaction.

## Supports and reactions
- A **roller** gives one reaction force (perpendicular to the surface).
- A **pin** gives two (horizontal and vertical).
- A **fixed support** (cantilever) gives two forces and a **moment**.

## Moments
A force's turning effect is **force times perpendicular distance** from the pivot. A longer wrench takes less force. Choose the point to take moments about so that unknown forces drop out.

## Trusses and two-force members
In an ideal truss, every member is a **two-force member**: loaded only at its ends by pins, so the force acts **along the member**, in **tension** (pulling) or **compression** (pushing). Methods: **joints** (equilibrium at each pin) and **sections** (cut and balance a piece).

! Long thin members in compression can **buckle** at loads far below crushing; that's why compression members are stocky or braced.

## Friction
Static friction resists sliding up to a **maximum** ($\\mu_s N$); once sliding, kinetic friction is usually lower. A block on a slope slides when the slope angle's tangent exceeds the friction coefficient.

## Center of gravity and stability
A body is stable if the **line of its weight** falls within its **base of support**. Wide, low shapes resist tipping.

## Why it matters
Every structure must hold up under loads with a safety factor; statics is where the engineering instinct for load paths begins.`,
    quiz: [
      ['Statics lesson', 1, 'For a structure to be in equilibrium, which conditions must hold?', 'the forces sum to zero and the moments sum to zero', ['only the forces sum to zero', 'only the weights are equal', 'kinetic energy is zero only'], 'No push and no twist.', 'Both translation and rotation balance.'],
      ['Statics lesson', 1, 'The most important first step in solving a statics problem is to', 'draw a free-body diagram with every force on the isolated object', ['guess the answer', 'compute stress', 'pick the material'], 'Isolate and show all forces.', 'Missing a force is the classic error.'],
      ['Statics lesson', 1, 'In an ideal truss, a member loaded only at its pinned ends carries force', 'along its own length, in tension or compression', ['perpendicular to its length', 'as a bending moment only', 'only when it moves'], 'Two-force member.', 'No bending in the ideal case.'],
      ['Statics lesson', 1, 'Long slender compression members are braced mainly to prevent', 'buckling', ['corrosion', 'melting', 'creep'], 'They fail sideways.', 'Buckling occurs well below crushing strength.'],
    ],
  }),
  lesson({
    id: 'phys-circuits', subject: 'physics', title: 'Circuits you can reason about', level: 1, minutes: 4,
    summary: 'Voltage, current, resistance, Kirchhoff, series and parallel, capacitors and the intuition behind op-amps.',
    body: `Circuits are about two things: **how much charge flows** (current) and **what pushes it** (voltage).

## The water analogy
Voltage is **pressure**, current is **flow rate**, resistance is a **narrow pipe**, a capacitor is a **tank with a flexible membrane**, an inductor is a **heavy paddle wheel** that resists changes in flow, and a diode is a **one-way valve**.

## The key laws
- **Ohm's law:** voltage across a resistor equals current times resistance.
- **Kirchhoff's current law (KCL):** current into a node equals current out (charge isn't created or lost).
- **Kirchhoff's voltage law (KVL):** voltage rises and drops around any loop sum to zero (energy conservation).

## Series and parallel
- **Series:** the same current through each; resistances add; voltage divides (a **voltage divider**).
- **Parallel:** the same voltage across each; currents add; total resistance is smaller than the smallest branch. Household outlets are parallel so each device sees full voltage.

## Capacitors and RC circuits
A capacitor stores charge and **blocks steady DC while passing changes**. An **RC** circuit charges gradually; its **time constant** (resistance times capacitance) sets how quickly: after one time constant it's about 63% of the way. This is the root of timers and filters.

## Power
Power is voltage times current; it appears as **heat in resistors**, which is why wires warm up and why higher voltage transmission loses less energy for the same power.

## Op-amps (the intuition)
An ideal **operational amplifier** has huge gain; with **negative feedback** it works to keep its two inputs at the same voltage. That one rule explains inverting and non-inverting amplifiers, buffers and many filters.

! Feedback is the superpower: it trades raw gain for accuracy and stability.

## Digital vs. analog
Transistors act as switches for logic; analog circuits handle continuous signals; real systems need both plus clean power and grounding.`,
    quiz: [
      ['Circuits lesson', 1, 'Household outlets are wired in parallel so that', 'each device sees the full supply voltage and can work independently', ['the current is the same everywhere', 'devices add their resistances', 'one failure turns everything off'], 'Parallel keeps voltage constant.', 'Currents add, voltages are shared.'],
      ['Circuits lesson', 1, 'Kirchhoff’s current law states that the current into a node', 'equals the current out of it', ['is always zero', 'depends on resistance only', 'doubles at each junction'], 'Conservation of charge.', 'Charge does not accumulate at a node.'],
      ['Circuits lesson', 1, 'A capacitor in a steady DC circuit eventually behaves like', 'an open circuit with no current flowing', ['a short circuit', 'a resistor', 'a battery'], 'Fully charged.', 'It blocks DC but passes changes.'],
      ['Circuits lesson', 1, 'With negative feedback, an ideal op-amp acts to keep', 'its two input terminals at the same voltage', ['its output at zero', 'its gain at one', 'its supply constant'], 'The golden rule.', 'This lets you analyze amplifiers simply.'],
    ],
  }),
  lesson({
    id: 'phys-signals', subject: 'physics', title: 'Signals, Fourier and filters', level: 2, minutes: 4,
    summary: 'Any signal is a sum of waves; what frequency means, how filters work, and why sampling needs care.',
    body: `A **signal** is information carried by a changing quantity: voltage, pressure, light.

## Frequency domain
Joseph Fourier's insight: **any reasonable signal is a sum of sine waves** of different frequencies, amplitudes and phases. The **Fourier transform** shows how much of each frequency is present, like a graphic equalizer view of a song or a spectrogram of speech.
- Smooth, slowly varying signals: low frequencies.
- Sharp edges and fast changes: high frequencies (a square wave needs many odd harmonics).
- A pure tone is a single spike in the spectrum.

## Filters
- **Low-pass:** keeps low frequencies (smooths, removes hiss).
- **High-pass:** keeps high frequencies (removes drift or hum).
- **Band-pass:** keeps a range (radio tuning); **notch:** removes one frequency (50/60 Hz mains hum).
A simple **RC filter** has a **cutoff frequency** where power halves. Filters shape which part of the spectrum passes.

## Sampling
A digital system measures a signal at discrete times. The **Nyquist theorem**: sample at **more than twice the highest frequency** present, or higher frequencies **alias** into false lower ones (wheels appearing to spin backward in films). An **anti-alias filter** removes high frequencies before sampling.

! The same idea explains JPEG and MP3: throw away frequencies humans barely notice.

## Noise and signal-to-noise ratio
Real signals include noise. **Averaging** many measurements reduces random noise by the square root of the number of samples; filters trade noise reduction against response speed.

## Modulation
Radio carries information by varying a high-frequency **carrier**: **AM** varies amplitude, **FM** varies frequency, and digital schemes vary phase and amplitude in combinations (**QAM**). Wi-Fi and 5G pack many carriers (**OFDM**) to move data quickly.

## Systems view
Linear systems respond to each frequency independently, so frequency-domain thinking makes analysis (and design) tractable.`,
    quiz: [
      ['Signals lesson', 2, 'Fourier analysis says that a complicated signal can be written as', 'a sum of sine waves of different frequencies', ['one single sine wave', 'only square waves', 'random noise'], 'Frequency components.', 'The transform reveals the amounts.'],
      ['Signals lesson', 2, 'To remove 60 Hz hum from a sensor reading, you would use a', 'notch filter', ['high-pass filter only', 'amplifier', 'diode'], 'One narrow frequency.', 'It rejects the mains frequency.'],
      ['Signals lesson', 2, 'If you sample a signal at less than twice its highest frequency, the result is', 'aliasing: high frequencies masquerade as lower ones', ['perfect reconstruction', 'louder sound', 'no change'], 'Wagon wheels look backward.', 'Nyquist criterion.'],
      ['Signals lesson', 2, 'A sharp edge in a signal in the frequency domain corresponds to', 'significant high-frequency content', ['only a low frequency', 'a single spike at zero', 'no frequencies'], 'Fast changes are high frequency.', 'Square waves need many harmonics.'],
    ],
  }),
  lesson({
    id: 'phys-control', subject: 'physics', title: 'Feedback and control', level: 2, minutes: 4,
    summary: 'Why feedback works, PID in plain words, stability and the speed-versus-overshoot trade-off.',
    body: `A **control system** makes something behave as you want despite disturbances: a thermostat, cruise control, a drone holding position.

## Open loop vs. closed loop
- **Open loop:** apply a command and hope (a toaster on a timer).
- **Closed loop (feedback):** **measure** the output, compare with the **setpoint**, and act on the **error**. Feedback corrects for disturbances and model errors, which is why it's everywhere.

## PID in words
A **PID controller** combines three responses to error:
- **P (proportional):** push in proportion to the error now. Too little: sluggish and a leftover offset. Too much: oscillation.
- **I (integral):** accumulate past error to remove steady offset. Too much: overshoot and slow oscillation ("windup").
- **D (derivative):** react to how fast the error is changing, which damps oscillation, but amplifies noise.

## Performance
Common specs: **rise time** (how fast), **overshoot** (how far past), **settling time** and **steady-state error**. They trade off: faster response usually means more overshoot and less margin.

## Stability
A feedback system is **stable** if disturbances die out. Delays and too much gain can turn negative feedback into **positive feedback**: the screech of a microphone near a speaker. Engineers use **gain and phase margins** to keep a safety buffer. In the Laplace domain, stability means all poles have **negative real parts**.

! More gain is not always better: every real system has delays, so past some point feedback destabilizes rather than corrects.

## Second-order intuition
Mass-spring-damper behavior shows up everywhere: **underdamped** (oscillates), **critically damped** (fastest without overshoot), **overdamped** (slow).

## Beyond PID
State-space design, **model predictive control** and **adaptive control** handle many inputs and constraints; **sensor fusion** (such as a **Kalman filter**) combines noisy measurements.`,
    quiz: [
      ['Control lesson', 2, 'Adding integral action to a controller primarily helps to', 'eliminate steady-state error', ['reduce sensor noise', 'increase overshoot', 'speed up the sensor'], 'Accumulate past error.', 'Too much causes windup and oscillation.'],
      ['Control lesson', 2, 'Increasing proportional gain too far typically causes', 'oscillation or instability', ['perfect tracking', 'slower response', 'lower noise'], 'Delays turn correction into amplification.', 'Gain margin shrinks.'],
      ['Control lesson', 2, 'Closed-loop control differs from open-loop control because it', 'measures the output and corrects using the error', ['uses no sensors', 'has no setpoint', 'cannot reject disturbances'], 'Feedback.', 'Thermostats are closed-loop.'],
      ['Control lesson', 2, 'The derivative term in PID mainly', 'damps oscillation by reacting to the rate of change of error', ['removes steady offset', 'adds noise intentionally', 'doubles the gain'], 'Anticipation.', 'It amplifies high-frequency noise.'],
    ],
  }),
  lesson({
    id: 'phys-fluids-heat', subject: 'physics', title: 'Fluids and heat transfer', level: 2, minutes: 4,
    summary: 'Pressure, buoyancy, Bernoulli, viscosity, and the three ways heat moves.',
    body: `## Fluids at rest
- **Pressure** increases with depth (about one atmosphere per 10 m of water): the reason dams are thicker at the bottom.
- **Pascal's principle:** pressure applied to a confined fluid is transmitted everywhere, which is how hydraulic jacks multiply force.
- **Archimedes' principle:** buoyant force equals the weight of the displaced fluid. Things float when their average density is below the fluid's.

## Fluids in motion
- **Continuity:** an incompressible fluid speeds up in a narrower pipe.
- **Bernoulli's principle:** along a streamline, faster flow means lower pressure (airplane lift, spray bottles, the shower curtain pulling inward).
- **Viscosity** is internal friction; honey flows slowly.
- **Laminar** flow is smooth; **turbulent** flow is chaotic. The **Reynolds number** (inertial over viscous effects) predicts which. Turbulence raises drag and mixing.
- **Drag** grows with the **square of speed**, which is why high-speed vehicles fight air so hard; streamlining reduces it.

## Heat and temperature
**Temperature** measures average molecular kinetic energy; **heat** is energy transferred because of a temperature difference. **Specific heat** says how much energy a material stores per degree: water holds a lot, which moderates coastal climates.

## Three ways heat moves
- **Conduction:** direct transfer through a material (a spoon in hot soup). Metals conduct well; foam and air-filled materials insulate.
- **Convection:** transfer by a moving fluid (warm air rises; boiling water circulates). Fans and pumps force it.
- **Radiation:** electromagnetic waves, needing no medium (sunlight, a campfire, infrared cameras). Hot objects radiate strongly, with power rising steeply with temperature.

! Electronics cooling is a three-way job: conduct heat into a sink, convect it away with air or liquid, and radiate some at the surface.

## Engineering uses
Heat exchangers, thermal insulation, heat sinks, HVAC, pipelines and aerodynamic design all apply these ideas.`,
    quiz: [
      ['Fluids and heat lesson', 2, 'A hydraulic jack multiplies force using', 'Pascal’s principle', ['Archimedes’ principle', 'Bernoulli’s principle', 'Hooke’s law'], 'Pressure transmitted everywhere.', 'Small piston, large piston.'],
      ['Fluids and heat lesson', 2, 'A fluid speeding up in a narrower section of pipe has', 'lower pressure, according to Bernoulli', ['higher pressure', 'unchanged pressure', 'no flow'], 'Faster means lower pressure.', 'It also explains lift on wings.'],
      ['Fluids and heat lesson', 2, 'Heat from the Sun reaches Earth mainly by', 'radiation', ['conduction', 'convection', 'compression'], 'No medium needed.', 'Space is a vacuum.'],
      ['Fluids and heat lesson', 2, 'A copper heat sink works partly because copper is', 'an excellent conductor of heat', ['an insulator', 'very light', 'magnetic'], 'Conduction.', 'It spreads heat quickly to the fins.'],
    ],
  }),
  lesson({
    id: 'world-south-asia', subject: 'world', title: 'South Asia: India and its neighbors', level: 2, minutes: 5,
    summary: 'Civilizations, religions, languages, democracy and the economics of the world’s most populous region.',
    body: `South Asia holds about a quarter of humanity: **India, Pakistan, Bangladesh, Sri Lanka, Nepal, Bhutan, the Maldives** and (often counted) Afghanistan.

## Deep history
The **Indus Valley civilization** (about 2500 BCE) had planned cities. Later came the **Vedic** period, **Maurya** and **Gupta** empires, major advances in mathematics (the **zero** and decimal numerals), astronomy and medicine, then the **Mughal Empire** (Taj Mahal). **British rule** (1858 to 1947) ended with **Partition**, which created India and Pakistan (and, in 1971, Bangladesh) amid enormous violence and displacement.

## Religions and languages
**Hinduism, Buddhism, Jainism and Sikhism** began here; Islam has a vast presence (Pakistan, Bangladesh, and over 200 million Muslims in India). India recognizes **22 scheduled languages** and has **hundreds** more; **Hindi and English** are used officially, and regional languages (Bengali, Tamil, Telugu, Marathi, Urdu) carry huge cultures. Don't assume one language, food or custom.

## Politics and economy
**India** is the world's largest democracy, with a federal parliamentary system. **Pakistan** has alternated between civilian and military rule; **Bangladesh** has a fast-growing garment sector; **Nepal** has Himalayan tourism; **Sri Lanka** is a major tea exporter.
India's economic path: planned economy to **liberalization in 1991**, then growth in IT services, pharmaceuticals, telecom and manufacturing, plus the world's largest **digital public infrastructure** (UPI payments, Aadhaar IDs). Youth and urbanization are strengths; jobs, infrastructure and inequality are challenges.

! The **monsoon** shapes agriculture, mood and the calendar; water and climate are central to the region's future.

## Culture and etiquette
**Festivals** (Diwali, Holi, Eid, Durga Puja, Vaisakhi), **cricket**, **Bollywood**, yoga and a rich cuisine (regional, with many vegetarian traditions). Greet with *namaste*; use the right hand for eating and giving; dress modestly at temples; expect indirect refusals ("I'll try") and relationship-first business.`,
    quiz: [
      ['South Asia lesson', 2, 'The decimal numeral system including zero was developed in', 'ancient India', ['ancient Greece', 'Rome', 'Mesopotamia only'], 'Later transmitted via the Arab world.', 'Indian mathematicians formalized it.'],
      ['South Asia lesson', 2, 'India’s 1991 economic reforms mainly', 'opened and liberalized the economy', ['nationalized all banks', 'closed the borders', 'ended democracy'], 'Out of planned economy.', 'Growth in services and industry followed.'],
      ['South Asia lesson', 2, 'The 1947 Partition of British India led to the creation of', 'India and Pakistan', ['India and Bangladesh only', 'Nepal and Bhutan', 'Sri Lanka and Burma'], 'Bangladesh emerged in 1971.', 'It involved massive migration and violence.'],
      ['South Asia lesson', 2, 'Which is a sound approach to business culture in much of India?', 'build the relationship first and read indirect refusals carefully', ['demand an immediate yes or no', 'ignore hierarchy', 'avoid small talk entirely'], 'Relationships and context.', '“I’ll try” can mean no.'],
    ],
  }),
  lesson({
    id: 'world-southeast-asia', subject: 'world', title: 'Southeast Asia: crossroads of trade and cultures', level: 2, minutes: 4,
    summary: 'Ten ASEAN nations, ancient trade, colonial legacies, and today’s manufacturing and digital boom.',
    body: `Southeast Asia sits between India and China and between the Indian and Pacific Oceans. About **700 million people** live across **Indonesia, Thailand, Vietnam, the Philippines, Malaysia, Singapore, Myanmar, Cambodia, Laos, Brunei** and Timor-Leste.

## History as a crossroads
Indian influence shaped **Angkor** (Khmer), **Borobudur** (Java) and Thai and Burmese Buddhism; Chinese influence shaped **Vietnam**; Arab and Indian traders brought **Islam** to Indonesia and Malaysia. Spices drew Portuguese, Dutch, Spanish, British and French colonizers; **Thailand** was never colonized. World War II and the **Vietnam War** shaped modern politics.

## Diversity
- **Indonesia:** the world's largest archipelago (over 17,000 islands) and largest Muslim-majority country.
- **Philippines:** Catholic majority, Spanish and American legacies, huge overseas workforce.
- **Thailand, Myanmar, Cambodia, Laos:** Theravada Buddhism dominant.
- **Vietnam:** Confucian-influenced, Communist-led, rapidly industrializing.
- **Singapore:** a city-state that became a global hub for finance, shipping and technology.

## Economy
ASEAN is a major **manufacturing and electronics** base (semiconductor packaging in Malaysia, assembly in Vietnam), a key node of **global supply chains** diversifying away from single-country dependence, plus a booming **digital economy** (super-apps, e-commerce, mobile payments). Singapore's **Strait of Malacca** location is vital to trade.

! The region is not one culture: it ranges from highly hierarchical to relatively egalitarian societies, and from island nations to inland kingdoms.

## Etiquette
- **Thailand:** the *wai* greeting; never touch heads; respect the monarchy.
- **Vietnam:** respect for elders; business cards with both hands.
- **Indonesia:** use the right hand; modest dress; patient, indirect communication.
- **Singapore:** punctual, efficient, rule-conscious; multilingual.

## Food
Shared themes (rice, fish sauce or shrimp paste, chili, lemongrass, coconut) with strong local identities: pad thai, pho, nasi goreng, laksa, adobo.`,
    quiz: [
      ['Southeast Asia lesson', 2, 'The only Southeast Asian country never colonized by a European power is', 'Thailand', ['Vietnam', 'Indonesia', 'the Philippines'], 'Known as “the land of the free.”', 'It balanced between British and French spheres.'],
      ['Southeast Asia lesson', 2, 'The world’s largest archipelago nation is', 'Indonesia', ['the Philippines', 'Malaysia', 'Japan'], 'Over 17,000 islands.', 'It is also the largest Muslim-majority country.'],
      ['Southeast Asia lesson', 2, 'Singapore became globally important largely because of', 'its location on major shipping routes and policies for trade and finance', ['vast oil reserves', 'huge farmland', 'many mountains'], 'Strait of Malacca.', 'A small city-state with a trade hub strategy.'],
      ['Southeast Asia lesson', 2, 'Which tradition is dominant in Thailand, Cambodia and Laos?', 'Theravada Buddhism', ['Catholicism', 'Sunni Islam', 'Confucianism'], 'Temples and monks.', 'Vietnam leans on Mahayana and Confucian traditions.'],
    ],
  }),
  lesson({
    id: 'world-europe', subject: 'world', title: 'Europe: many nations, one project', level: 2, minutes: 4,
    summary: 'From Roman roads to the European Union: languages, regions, politics and how to travel and work there.',
    body: `Europe is small in area yet home to **more than 40 countries** and over **200 languages**.

## Regions
- **Western Europe:** France, Benelux, Germany, the UK and Ireland: large economies, deep trade ties.
- **Northern Europe (Nordics):** Sweden, Norway, Denmark, Finland, Iceland: high trust, egalitarian welfare states, strong tech and design.
- **Southern Europe:** Italy, Spain, Portugal, Greece: Mediterranean climate, tourism, family-centered culture.
- **Central and Eastern Europe:** Poland, Czechia, Hungary, Romania, Ukraine and the Balkans: rapid growth and a complex 20th-century history.

## History in one breath
Greece and Rome gave institutions and law; the **Middle Ages** brought feudalism and the Church; the **Renaissance**, **Reformation**, **Enlightenment** and **Industrial Revolution** reshaped the world; two **world wars** devastated the continent, followed by the **Cold War** division at the **Iron Curtain**.

## The European Union
Born from the **1951 Coal and Steel Community** and the **1957 Treaty of Rome**, the EU aims to make war between members unthinkable by tying economies together. It has a **single market**, a common **currency (the euro**, used by most members), free movement in the **Schengen Area**, shared regulation (GDPR) and institutions: the **Commission** (proposes laws), **Parliament** (directly elected), **Council** (member governments) and the **Court of Justice**. The UK left in **2020 (Brexit)**.

! Europe isn't a country: national languages, histories and identities remain strong, and "Europe" means different things in Warsaw and Lisbon.

## Languages
Germanic (English, German, Dutch, Scandinavian), Romance (French, Spanish, Italian, Portuguese, Romanian), Slavic (Polish, Russian, Czech), plus Greek, Finnish, Hungarian, Basque and more. English works for business, but a few words in the local language earn goodwill.

## Business and travel notes
- **Germany/Netherlands/Nordics:** direct, punctual, consensus-based.
- **France:** formal, intellectual debate, long lunches.
- **Italy/Spain:** relationship-oriented, flexible with time.
- Work-life balance is protected: expect long summer holidays, and avoid August business scheduling in southern Europe.`,
    quiz: [
      ['Europe lesson', 2, 'The Schengen Area allows', 'passport-free travel between participating countries', ['a single tax system', 'a single army', 'a single language'], 'Free movement.', 'Not all EU members are in Schengen, and some non-EU states are.'],
      ['Europe lesson', 2, 'In the EU, directly elected representatives sit in the', 'European Parliament', ['European Commission', 'Council of the EU', 'Court of Justice'], 'Elected every five years.', 'The Commission proposes laws.'],
      ['Europe lesson', 2, 'The 1957 Treaty of Rome established', 'the European Economic Community', ['NATO', 'the United Nations', 'the Warsaw Pact'], 'The EU’s forerunner.', 'It created a common market.'],
      ['Europe lesson', 2, 'Which is generally true of business culture in the Netherlands and Germany?', 'direct communication and punctuality are valued', ['indirect refusals are the norm', 'schedules are flexible', 'relationships always come before agendas'], 'Low-context cultures.', 'Say what you mean, on time.'],
    ],
  }),
  lesson({
    id: 'world-russia-central-asia', subject: 'world', title: 'Russia, the Caucasus and Central Asia', level: 3, minutes: 4,
    summary: 'The vast landmass between Europe and China: empires, Soviet legacy, resources and the Silk Road revival.',
    body: `Spanning **eleven time zones**, **Russia** is the largest country on Earth; south of it lie the **Caucasus** (Georgia, Armenia, Azerbaijan) and **Central Asia** (Kazakhstan, Uzbekistan, Turkmenistan, Kyrgyzstan, Tajikistan).

## History
**Kyivan Rus** (9th century) is the common root of Russia, Ukraine and Belarus; the **Mongol** conquests reshaped the region; **Moscow** rose to lead Russia; **Peter the Great** and **Catherine the Great** modernized and expanded the empire. The **1917 revolutions** created the **Soviet Union (1922 to 1991)**, whose collapse produced 15 independent states.

## The Soviet legacy
Borders drawn in the Soviet era, industrial infrastructure, **Russian as a shared language**, nationalized economies that later became mixed, and unresolved conflicts (Nagorno-Karabakh, Transnistria). Many people have a layered identity.

## Geography and resources
Huge reserves of **oil, gas, minerals and grain**. Russia and Kazakhstan are major energy exporters; **Uzbekistan** is a leading cotton producer; **Georgia** is known for wine and ancient Christianity; **Armenia** was the first Christian state (301 CE). Landlocked Central Asia depends on pipelines and rail routes.

## The Silk Road past and present
The ancient **Silk Road** cities (**Samarkand, Bukhara, Khiva**) were centers of Islamic science and trade; today new rail and road links (**China's Belt and Road**) and the **Middle Corridor** reopen east–west routes.

## Culture
Nomadic traditions (yurts, horse culture, **Naadam**-like festivals), Islamic architecture, Orthodox Christianity in Russia and Georgia, rich literature (Tolstoy, Dostoevsky, Chekhov, Pushkin), classical ballet and music, and hospitality (**tea and long toasts**).

! Politics here is a sensitive topic: listen first, keep opinions private and respect the local history.

## Travel and business notes
Relationships and personal trust matter greatly; hierarchy is respected; expect formal introductions and generous hospitality. Check current travel advisories and visa rules, which change quickly.`,
    quiz: [
      ['Russia and Central Asia lesson', 3, 'The Soviet Union dissolved into how many independent republics?', '15', ['5', '9', '25'], 'The year was 1991.', 'Russia, Ukraine, Kazakhstan and the others.'],
      ['Russia and Central Asia lesson', 3, 'Which historic Silk Road city lies in Uzbekistan?', 'Samarkand', ['Kyiv', 'Tbilisi', 'Baku'], 'A center of Islamic science.', 'Bukhara and Khiva are nearby.'],
      ['Russia and Central Asia lesson', 3, 'Which country is traditionally considered the first state to adopt Christianity as its official religion?', 'Armenia', ['Russia', 'Georgia', 'Kazakhstan'], 'In 301 CE.', 'Georgia adopted it in the 4th century.'],
      ['Russia and Central Asia lesson', 3, 'The common medieval root of Russia, Ukraine and Belarus is', 'Kyivan Rus', ['the Mongol Horde', 'the Ottoman Empire', 'Muscovy only'], 'Founded in the 9th century.', 'Muscovy rose later.'],
    ],
  }),
]
