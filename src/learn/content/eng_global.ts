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
      ['Vector fields lesson', 2, 'A paddle wheel dropped into a stream spins in place. At that point the flow has', 'nonzero curl, which measures local rotation', ['positive divergence, which measures net outflow', 'a nonzero gradient, which measures steepest ascent', 'zero circulation about that point'], 'Rotation, not spreading.', 'Curl is the paddle-wheel test; divergence measures sources and sinks.'],
      ['Vector fields lesson', 2, 'Water flows around a rock in a river. Away from taps and drains, its divergence is', 'zero, since water is neither added nor removed', ['positive, since it flows downstream', 'negative, since it slows near the rock', 'infinite at the surface of the rock'], 'Incompressible flow.', 'Net outflow per volume is zero where there is no source or sink.'],
      ['Vector fields lesson', 3, 'A conservative field does 5 joules of work moving a particle from A to B on a straight path. Along a longer curved path from A to B the work is', '5 joules, since only the endpoints matter', ['more than 5 joules, because the path is longer', 'zero, because a curved path returns to the start', 'less than 5 joules, because the curve is gentler'], 'A potential energy exists.', 'For conservative fields the line integral depends only on the endpoints.'],
      ['Vector fields lesson', 3, 'Electric field lines leave a closed surface that encloses a net positive charge. By the divergence theorem the outward flux equals the integral of', 'the divergence over the enclosed volume', ['the curl over the enclosed volume', 'the divergence over the surface only', 'the gradient over the enclosed volume'], 'Boundary equals total inside.', 'This is Gauss’s law: flux out counts the sources inside.'],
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
      ['Statics lesson', 1, 'A shelf bracket neither moves nor rotates. Which conditions hold?', 'forces sum to zero and moments about any point sum to zero', ['forces sum to zero, but moments may take any value', 'moments sum to zero, but forces may be unbalanced', 'kinetic and potential energy are both zero'], 'No push and no twist.', 'Equilibrium needs both translational and rotational balance.'],
      ['Statics lesson', 1, 'The first step that prevents most statics errors is to', 'draw the isolated body with every force and moment on it', ['choose the material and compute its stress', 'write an energy equation for the whole system', 'guess each reaction direction and move on'], 'Isolate, then show every force.', 'Missing a force is the classic mistake.'],
      ['Statics lesson', 2, 'In an ideal pin-jointed truss, a straight member loaded only at its ends carries', 'force along its own length, in tension or compression', ['a bending moment about its midpoint', 'force perpendicular to its length', 'no force unless the truss moves'], 'Two-force member.', 'With pins at both ends, the force must run along the line joining them.'],
      ['Statics lesson', 3, 'You loosen a bolt with a 20 cm wrench pulling with 100 newtons. A 40 cm wrench would need about', '50 newtons, since torque is force times distance', ['200 newtons, since the wrench is longer', '100 newtons, since the bolt is unchanged', '25 newtons, since the arm length is squared'], 'Same torque, longer arm.', 'Torque is 100 times 0.2, or 20 newton-meters; dividing by 0.4 meters gives 50 newtons.'],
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
      ['Circuits lesson', 1, 'Household outlets are wired in parallel so that', 'each device sees full voltage and works independently', ['each device carries the same current as the others', 'resistances add and limit total current', 'one failed device switches the rest off'], 'Parallel keeps voltage constant.', 'In parallel, voltage is shared and currents add.'],
      ['Circuits lesson', 1, 'At a junction in a circuit, Kirchhoff’s current law says', 'total current in equals total current out, since charge is conserved', ['current doubles after each junction', 'current in depends only on resistances, not on charge', 'the currents add up to the supply voltage'], 'Charge does not pile up at a node.', 'Charge conservation forces the sums to match.'],
      ['Circuits lesson', 2, 'After a long time in a DC circuit, a charged capacitor acts like', 'an open circuit, passing no steady current', ['a short circuit, passing maximum current', 'a battery supplying extra current', 'a resistor that dissipates heat'], 'It blocks DC but passes changes.', 'Once charged, no further current flows through it.'],
      ['Circuits lesson', 3, 'An RC circuit has a 10 kilohm resistor and a 1 microfarad capacitor. Its time constant, the time to reach about 63 percent, is', '10 milliseconds', ['10 seconds', '1 millisecond', '100 milliseconds'], 'Multiply resistance by capacitance.', '10,000 ohms times 0.000001 farads is 0.01 seconds.'],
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
      ['Signals lesson', 2, 'A 60 Hz hum contaminates a sensor whose real signal spans 20 Hz to 2 kHz. The cleanest fix is', 'a notch filter at 60 Hz, which removes only that frequency', ['a high-pass filter at 200 Hz, passing the rest', 'a low-pass filter at 2 kHz, passing the rest', 'a bigger amplifier to drown out the hum'], 'The signal overlaps the hum’s neighborhood.', 'A high-pass or low-pass filter would cut real signal or leave the hum; a notch targets one frequency.'],
      ['Signals lesson', 2, 'Fourier’s insight is that a complicated signal can be written as', 'a sum of sine waves of different frequencies, amplitudes and phases', ['a single sine wave plus random noise', 'a product of square waves only', 'a sequence of independent random pulses'], 'The spectrum shows how much of each frequency is present.', 'The transform reveals the amount of each frequency component.'],
      ['Signals lesson', 3, 'A signal contains a 900 Hz tone and is sampled at 1000 Hz. The sampled data will appear to contain a tone at', '100 Hz, an alias below the 500 Hz Nyquist limit', ['900 Hz, since the tone is unchanged', '500 Hz, the Nyquist frequency', '1900 Hz, the sum of the two frequencies'], 'Fold around the sampling rate.', 'The apparent frequency is the difference, 1000 minus 900, which is the wagon-wheel effect.'],
      ['Signals lesson', 3, 'A square wave needs many odd harmonics because', 'its sharp edges contain strong high-frequency content', ['its amplitude is larger than a sine wave’s', 'its fundamental frequency is unusually high', 'it needs a different phase at every harmonic'], 'Sharp edges are fast changes.', 'Fast changes mean high frequencies in the spectrum.'],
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
      ['Control lesson', 2, 'A heater holds a room 1.5 degrees below its setpoint using proportional control alone. Adding integral action will', 'eventually remove the offset by accumulating the past error', ['reduce sensor noise by averaging it', 'increase the offset to speed the response', 'turn the loop into an open loop'], 'A leftover steady error.', 'The integral term keeps pushing until the error is zero, at the risk of windup.'],
      ['Control lesson', 2, 'Raising proportional gain without limit eventually causes', 'oscillation or instability, since delays turn correction into amplification', ['perfect tracking, since error is multiplied away', 'slower response, since the controller is cautious', 'lower noise, since the loop is stiffer'], 'Delays are in every real system.', 'Past some gain the loop overcorrects each time and the margins vanish.'],
      ['Control lesson', 3, 'A timer toaster and a thermostat both heat things. The thermostat differs because it', 'measures the result and corrects, so it rejects disturbances', ['measures temperature but ignores the setpoint', 'has no setpoint to track', 'corrects errors before they occur'], 'Open versus closed loop.', 'Feedback compares output with setpoint and acts on the error.'],
      ['Control lesson', 3, 'A drone jitters because its sensor is noisy. Which PID term most amplifies that noise?', 'derivative, which reacts to the rate of change of the error', ['proportional, which scales the current error', 'integral, which accumulates the error', 'the setpoint, which sets the target'], 'Fast changes in the measurement.', 'Differentiating noise makes it large; that is why the D term is filtered.'],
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
- **Bernoulli's principle:** along a streamline, faster flow means lower pressure (spray bottles, Venturi meters). It is energy conservation along a streamline. For lift and the shower curtain, remember the other half of the story: the surface deflects air and the reaction force (Newton's third law) pushes back, so explanations that use only Bernoulli oversimplify.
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
      ['Fluids and heat lesson', 2, 'A hydraulic jack lifts a car with a small pushing force by using', 'Pascal’s principle: pressure transmits through the fluid to a bigger piston', ['Archimedes’ principle: the fluid pushes up with the displaced weight', 'Bernoulli’s principle: faster flow lowers pressure', 'Hooke’s law: the fluid acts as a spring'], 'Small piston, large piston.', 'The same pressure on a larger area gives a larger force.'],
      ['Fluids and heat lesson', 2, 'In a Venturi pipe the fluid speeds up where the pipe narrows. According to Bernoulli, the pressure there is', 'lower, since the fluid speeds up', ['higher, since the opening is smaller', 'unchanged, since the flow rate is unchanged', 'zero, since the fluid is moving'], 'Continuity, then Bernoulli.', 'Along a streamline, higher speed goes with lower pressure.'],
      ['Fluids and heat lesson', 3, 'A processor has a copper heat sink and a fan. Which modes of heat transfer are at work?', 'conduction into the sink, convection to the moving air, and some radiation', ['convection into the sink, conduction to the air, and no radiation', 'radiation into the sink, then conduction through vacuum', 'conduction only, since fans do not move heat'], 'Solid, fluid, and light.', 'Heat conducts through the metal, is carried off by air, and some radiates from hot surfaces.'],
      ['Fluids and heat lesson', 3, 'A vehicle doubles its speed. The drag force grows by about', 'four times, since drag scales with the square of speed', ['two times, in proportion to speed', 'eight times, with the cube of speed', 'it stays the same at high speed'], 'Square of speed.', 'Drag force is about four times larger; the power needed to overcome it grows by about eight.'],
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

## Oh yeah
- India's 1991 liberalization came out of a balance-of-payments crisis: the country pledged part of its gold reserves to raise foreign currency and then opened its economy.
- All of India runs on one time zone (UTC+5:30), and neighboring Nepal sits 15 minutes off it (UTC+5:45).

! The **monsoon** shapes agriculture, mood and the calendar; water and climate are central to the region's future.

## Culture and etiquette
**Festivals** (Diwali, Holi, Eid, Durga Puja, Vaisakhi), **cricket**, **Bollywood**, yoga and a rich cuisine (regional, with many vegetarian traditions). Greet with *namaste*; use the right hand for eating and giving; dress modestly at temples; expect indirect refusals ("I'll try") and relationship-first business.`,
    quiz: [
      ['South Asia lesson', 2, 'The decimal numeral system with zero reached Europe through the Arab world, but it was developed in', 'India, where mathematicians treated zero as a number', ['Greece, where Euclid formalized it', 'Mesopotamia, where it was pressed into clay', 'Persia, where priests invented it'], 'Our "Arabic numerals" have an Indian origin.', 'Brahmagupta wrote rules for arithmetic with zero in the 600s CE.'],
      ['South Asia lesson', 2, 'India’s 1991 economic reforms were triggered by', 'a balance-of-payments crisis that forced it to pledge gold and open up', ['a war that cut off foreign trade', 'the end of British rule', 'a surge in oil exports'], 'Out of planned economy.', 'The crisis pushed the government to cut licensing and open to trade and investment.'],
      ['South Asia lesson', 2, 'The 1947 Partition of British India created', 'India and Pakistan, with Bangladesh emerging in 1971', ['India and Bangladesh at once', 'India, Pakistan and Nepal', 'India and Sri Lanka'], 'East Pakistan became Bangladesh.', 'It involved massive migration and violence.'],
      ['South Asia lesson', 3, 'A Delhi supplier answers “I’ll try” when asked for a risky deadline. The best way to read this is', 'as a likely polite no; ask what would make it feasible', ['as a firm commitment to meet the deadline', 'as proof that the supplier is dishonest', 'as an invitation to threaten penalties'], 'Indirect refusals.', 'Relationship-first cultures avoid a flat no, so ask about constraints instead.'],
    ],
  }),
  lesson({
    id: 'world-southeast-asia', subject: 'world', title: 'Southeast Asia: crossroads of trade and cultures', level: 2, minutes: 4,
    summary: 'Eleven ASEAN nations (Timor-Leste joined in October 2025), ancient trade, colonial legacies, and today’s manufacturing and digital boom.',
    body: `Southeast Asia sits between India and China and between the Indian and Pacific Oceans. About **700 million people** live across **Indonesia, Thailand, Vietnam, the Philippines, Malaysia, Singapore, Myanmar, Cambodia, Laos, Brunei** and **Timor-Leste**, which became ASEAN's eleventh member in October 2025 (Cambodia was the tenth, in 1999).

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

## Oh yeah
- In 1667 the Dutch kept the tiny nutmeg island of Run while Britain kept New Amsterdam, today Manhattan. Spices were worth that much.
- Indonesia's national language, Bahasa Indonesia, is based on Malay, an old trade language, rather than Javanese, spoken by the largest ethnic group, so no major group "won."

! The region is not one culture: it ranges from highly hierarchical to relatively egalitarian societies, and from island nations to inland kingdoms.

## Etiquette
- **Thailand:** the *wai* greeting; never touch heads; respect the monarchy.
- **Vietnam:** respect for elders; business cards with both hands.
- **Indonesia:** use the right hand; modest dress; patient, indirect communication.
- **Singapore:** punctual, efficient, rule-conscious; multilingual.

## Food
Shared themes (rice, fish sauce or shrimp paste, chili, lemongrass, coconut) with strong local identities: pad thai, pho, nasi goreng, laksa, adobo.`,
    quiz: [
      ['Southeast Asia lesson', 2, 'The only Southeast Asian country never colonized by a European power is', 'Thailand, which balanced the British and French', ['Vietnam, which resisted France', 'Indonesia, protected by its islands', 'the Philippines, which Spain left'], 'It sat between two empires.', 'Diplomacy and buffer-state status kept it independent.'],
      ['Southeast Asia lesson', 2, 'Indonesia chose a Malay-based national language, Bahasa Indonesia, mainly because', 'it was a common trade language not tied to the largest ethnic group', ['Javanese was banned by the Dutch', 'English was already spoken by most people', 'it was the language of the capital alone'], 'Avoid a winner among ethnic groups.', 'A neutral lingua franca was easier to accept across thousands of islands.'],
      ['Southeast Asia lesson', 2, 'Which country became ASEAN’s eleventh member, and when?', 'Timor-Leste, in October 2025', ['Cambodia, in April 1999', 'Papua New Guinea, in 2019', 'Sri Lanka, in 2010'], 'Cambodia was the tenth.', 'Timor-Leste was admitted at the Kuala Lumpur summit, the bloc’s first expansion since 1999.'],
      ['Southeast Asia lesson', 3, 'In 1667 the Dutch kept the nutmeg island of Run and Britain got Manhattan. What does this show about the region?', 'spices made Southeast Asian islands worth more to Europeans than a North American town', ['the Dutch preferred farmland to trade routes', 'Britain valued the Strait of Malacca above all', 'spices grew abundantly in North America'], 'Think about what nutmeg cost then.', 'Spice trade was the motive behind colonizing the region.'],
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

## Oh yeah
- The EU began as a **coal and steel** pool (Schuman, 1950): those were the raw materials of war, so sharing them made war between France and Germany physically harder.
- The "Brussels effect": because one standard is cheaper than many, rules such as **GDPR** have become the default for firms far outside Europe.

! Europe isn't a country: national languages, histories and identities remain strong, and "Europe" means different things in Warsaw and Lisbon.

## Languages
Germanic (English, German, Dutch, Scandinavian), Romance (French, Spanish, Italian, Portuguese, Romanian), Slavic (Polish, Russian, Czech), plus Greek, Finnish, Hungarian, Basque and more. English works for business, but a few words in the local language earn goodwill.

## Business and travel notes
- **Germany/Netherlands/Nordics:** direct, punctual, consensus-based.
- **France:** formal, intellectual debate, long lunches.
- **Italy/Spain:** relationship-oriented, flexible with time.
- Work-life balance is protected: expect long summer holidays, and avoid August business scheduling in southern Europe.`,
    quiz: [
      ['Europe lesson', 2, 'The EU grew out of the 1951 Coal and Steel Community mainly to', 'make war between France and Germany harder by pooling war industries', ['create a single currency for trade', 'defend Western Europe from the Warsaw Pact', 'fund postwar rebuilding through a common bank'], 'Coal and steel made weapons.', 'Shared control of war materials tied the old enemies together.'],
      ['Europe lesson', 2, 'Which EU body is directly elected by citizens?', 'the European Parliament', ['the European Commission', 'the Council of the EU', 'the Court of Justice'], 'Elected every five years.', 'The Commission proposes laws; the Council represents governments.'],
      ['Europe lesson', 2, 'A Dutch colleague says your draft is “not good, here are three fixes.” The best interpretation is', 'direct feedback that is meant respectfully in a low-context culture', ['a personal insult that needs an apology', 'a sign they plan to reject the project', 'an invitation to negotiate the price'], 'Say what you mean.', 'Directness is a sign of respect and efficiency in the Netherlands and Germany.'],
      ['Europe lesson', 3, 'Many non-EU firms follow GDPR for all customers, not only Europeans. Why?', 'one standard is cheaper than separate systems, so EU rules spread', ['the EU taxes firms that do not comply worldwide', 'GDPR is a UN treaty binding every firm', 'European customers pay higher prices'], 'Cost of running two versions.', 'This is the “Brussels effect”: a big market sets the global default.'],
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

## Oh yeah
- Soviet planners diverted the two rivers feeding the **Aral Sea** to irrigate cotton; the sea lost most of its area, a famous engineering and environmental failure.
- Russia sold **Alaska** to the United States in 1867 for 7.2 million dollars: it was hard to supply and defend from far away.

! Politics here is a sensitive topic: listen first, keep opinions private and respect the local history.

## Travel and business notes
Relationships and personal trust matter greatly; hierarchy is respected; expect formal introductions and generous hospitality. Check current travel advisories and visa rules, which change quickly.`,
    quiz: [
      ['Russia and Central Asia lesson', 2, 'The Soviet Union dissolved in 1991 into how many independent republics?', '15', ['9', '12', '25'], 'The year was 1991.', 'Russia, Ukraine, Kazakhstan and twelve others.'],
      ['Russia and Central Asia lesson', 2, 'Which historic Silk Road city lies in Uzbekistan?', 'Samarkand', ['Tbilisi', 'Baku', 'Kyiv'], 'A center of Islamic science.', 'Bukhara and Khiva are nearby.'],
      ['Russia and Central Asia lesson', 3, 'Soviet planners diverted the rivers feeding the Aral Sea to irrigate cotton. The most direct consequence was', 'the sea shrank dramatically, devastating fishing and the local climate', ['the sea grew and flooded the cotton fields', 'cotton yields collapsed within a year', 'the rivers ran dry only in winter'], 'Where did the water stop going?', 'With inflow cut, evaporation exceeded supply and most of the sea disappeared.'],
      ['Russia and Central Asia lesson', 3, 'Russia sold Alaska to the United States in 1867 mainly because', 'it was costly to defend and hard to supply from far away', ['gold had been discovered there', 'its population demanded independence', 'the US had already occupied it'], 'Distance and money.', 'The sale price was 7.2 million dollars.'],
    ],
  }),
]
