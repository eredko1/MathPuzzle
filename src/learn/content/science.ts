import { lesson } from '../types'

export const scienceLessons = [
  // ---------------------------------------------------------------- PHYSICS
  lesson({
    id: 'phys-mechanics', subject: 'physics', title: 'Mechanics in one page', level: 1, minutes: 3,
    summary: 'Newton’s laws, energy, momentum and rotation: the core toolkit.',
    body: `Almost all everyday mechanics comes from a few ideas.

## Newton's three laws
- **First (inertia):** an object keeps its velocity unless a net force acts on it.
- **Second:** $F = ma$. Net force sets how fast velocity changes.
- **Third:** forces come in equal-and-opposite pairs *on different objects*.

## Energy
- **Kinetic energy** $\\tfrac12 mv^2$ grows with the *square* of speed. Doubling speed quadruples it.
- **Work** transfers energy; the **work–energy theorem** says net work equals the change in kinetic energy.
- Energy is conserved overall: it changes form (kinetic, potential, heat) but is never lost.

## Momentum
**Momentum** $p = mv$ is conserved when no outside force acts. In collisions, momentum is always conserved; kinetic energy is conserved only in *elastic* collisions.

! Use energy when you care about speed and height; use momentum for collisions and recoil.

## Rotation mirrors straight-line motion
- **Torque** $\\tau = rF$ is a force's turning effect, and it grows with the lever arm.
- **Angular momentum** $L = I\\omega$ is conserved without outside torque, which is why a skater spins faster when pulling her arms in.

## Circular motion
An object moving in a circle accelerates toward the center (**centripetal acceleration**) even at constant speed, because its direction keeps changing. A satellite is simply in continuous free fall while moving sideways fast enough to keep missing the Earth.`,
    quiz: [
      ['Mechanics lesson', 1, 'Doubling an object’s speed multiplies its kinetic energy by', 'four', ['two', 'eight', 'one half'], 'KE depends on v².', '½mv² grows with the square of speed.'],
      ['Mechanics lesson', 1, 'In any collision with no external force, which quantity is conserved?', 'momentum', ['kinetic energy only', 'velocity', 'speed'], 'Always, even if objects stick.', 'Kinetic energy is conserved only in elastic collisions.'],
      ['Mechanics lesson', 1, 'A skater spins faster when she pulls her arms in because', 'angular momentum is conserved while her moment of inertia drops', ['friction decreases', 'her mass decreases', 'gravity increases'], 'L = Iω stays constant.', 'Smaller I means larger ω.'],
      ['Mechanics lesson', 1, 'An object in uniform circular motion accelerates', 'toward the center of the circle', ['along its velocity', 'away from the center', 'not at all'], 'Direction changes.', 'The net force points inward.'],
    ],
  }),
  lesson({
    id: 'phys-em', subject: 'physics', title: 'Electricity, magnetism and light', level: 2, minutes: 5,
    summary: 'From Coulomb’s law to Maxwell’s equations: how electric and magnetic fields make light.',
    body: `Electricity and magnetism turn out to be two faces of one thing, and light is what happens when they feed each other.

## Charges and electric fields
Like charges repel; opposites attract, with a force that falls off as the **inverse square** of distance ($F \\propto 1/r^2$, **Coulomb's law**). A charge sets up an **electric field** around it; other charges feel force from the field.

## Circuits
- **Voltage** pushes charge, **current** is the flow, **resistance** opposes it: $V = IR$ (**Ohm's law**).
- In **series** the current is the same everywhere; in **parallel** the voltage is the same.

## Magnetism comes from motion
- A moving charge (a current) makes a **magnetic field**. Magnetic field lines form closed loops; there are no isolated magnetic poles.
- A magnetic field pushes a moving charge **sideways**, perpendicular to both its velocity and the field. That force does no work, so it changes direction, not speed.

## Induction: change creates electricity
**Faraday's law:** a *changing* magnetic flux through a loop induces a voltage. **Lenz's law:** the induced current opposes the change. This is how generators, transformers and wireless chargers work.

$$\\varepsilon = -\\frac{d\\Phi}{dt}$$

## Maxwell's four equations
1. **Gauss (electric):** electric charge is the source of electric field.
2. **Gauss (magnetic):** there are no magnetic monopoles.
3. **Faraday:** changing magnetic fields create electric fields.
4. **Ampère–Maxwell:** currents *and changing electric fields* create magnetic fields.

! Equations 3 and 4 together mean a changing field makes the other, which sustains itself: an electromagnetic wave that travels at the speed of light.

Light, radio, microwaves and X-rays are all the same wave at different frequencies.`,
    quiz: [
      ['Electromagnetism lesson', 2, 'A magnetic field exerts a force on a moving charge that is', 'perpendicular to both the velocity and the field', ['parallel to the velocity', 'parallel to the field', 'opposite to the velocity'], 'F = qv × B.', 'It changes direction, not speed.'],
      ['Electromagnetism lesson', 2, 'Faraday’s law says a voltage is induced when', 'the magnetic flux through a loop changes', ['a loop sits near a magnet', 'current is steady', 'a wire gets hot'], 'Change, not presence.', 'Generators and transformers rely on it.'],
      ['Electromagnetism lesson', 2, 'Maxwell showed that light is', 'an electromagnetic wave', ['a sound wave', 'a stream of electrons', 'a gravitational wave'], 'Changing E makes B, and vice versa.', 'The wave speed matched the measured speed of light.'],
      ['Electromagnetism lesson', 2, 'Coulomb’s force between two charges, when the distance doubles, becomes', 'one quarter as strong', ['half as strong', 'twice as strong', 'four times as strong'], 'Inverse-square law.', 'F ∝ 1/r².'],
    ],
  }),
  lesson({
    id: 'phys-relativity', subject: 'physics', title: 'Relativity in plain language', level: 2, minutes: 4,
    summary: 'Why time slows, mass equals energy, and gravity is curved spacetime.',
    body: `Einstein's special relativity (1905) rests on two postulates:
- The laws of physics are the same in every inertial (non-accelerating) frame.
- The speed of light in a vacuum is the same for all observers, about $3\\times10^8$ m/s.

## Consequences
- **Time dilation:** a moving clock runs slow as seen by a stationary observer, by the factor $\\gamma = 1/\\sqrt{1 - v^2/c^2}$. Particles called muons live long enough to reach the ground *because* of this.
- **Length contraction:** lengths shrink along the direction of motion.
- **Relativity of simultaneity:** two events that are simultaneous for one observer may not be for another.
- **Nothing with mass can reach $c$**; it would take infinite energy.

## Mass and energy
$$E = mc^2$$

Mass is a form of energy. A little mass corresponds to a huge amount of energy, which is why nuclear reactions release so much.

! GPS satellites correct for both effects: their clocks run slow from speed and fast from weaker gravity. Without the corrections, positions would drift kilometers per day.

## General relativity (1915)
- **Equivalence principle:** gravity and acceleration are locally indistinguishable. In a freely falling elevator you feel weightless.
- **Gravity is curved spacetime.** Mass and energy tell spacetime how to curve; spacetime tells matter how to move.
- Clocks run **slower in stronger gravity**.
- Predictions confirmed: starlight bending around the Sun, black holes, and gravitational waves (first detected in 2015).`,
    quiz: [
      ['Relativity lesson', 2, 'According to special relativity, the speed of light in vacuum is', 'the same for all inertial observers', ['faster for moving observers', 'slower in empty space', 'dependent on the source'], 'Einstein’s second postulate.', 'This forces time dilation and length contraction.'],
      ['Relativity lesson', 2, 'A moving clock, as seen by a stationary observer, runs', 'slow', ['fast', 'backward', 'the same'], 'Time dilation.', 'The factor is γ.'],
      ['Relativity lesson', 2, 'General relativity describes gravity as', 'curvature of spacetime', ['a force carried by photons', 'a magnetic effect', 'an illusion'], 'Matter tells space how to curve.', 'Free fall follows straight paths in curved spacetime.'],
      ['Relativity lesson', 2, 'GPS must account for relativity because', 'satellite clocks differ from ground clocks due to speed and weaker gravity', ['signals travel faster than light', 'satellites orbit too slowly', 'time is the same everywhere'], 'Both effects matter.', 'Uncorrected errors would grow kilometers per day.'],
    ],
  }),
  lesson({
    id: 'phys-thermo', subject: 'physics', title: 'The laws of thermodynamics', level: 2, minutes: 3,
    summary: 'Energy, entropy, and why no engine is perfectly efficient.',
    body: `Thermodynamics is the physics of energy, heat and disorder.

## The laws
- **Zeroth:** if A and B are each in thermal equilibrium with C, they are in equilibrium with each other. That is what makes *temperature* meaningful.
- **First:** energy is conserved: $\\Delta U = Q - W$. Heat added minus work done by the system equals the change in internal energy.
- **Second:** the **entropy** of an isolated system never decreases. Heat flows spontaneously from hot to cold, never the reverse without work.
- **Third:** you cannot cool a system to absolute zero (0 K) in a finite number of steps.

## Entropy
Entropy measures how many microscopic arrangements match what you see: more ways means higher entropy. Ice melting, perfume spreading and a room getting messy are all moves toward more probable states. It also gives time its arrow.

! The second law is statistical: reversing it is not forbidden, just overwhelmingly improbable.

## Heat engines
An engine takes heat from a hot reservoir, converts part to work, and *must* dump the rest to a cold one. The best possible efficiency, the **Carnot limit**, depends only on the temperatures:

$$\\eta_{\\max} = 1 - \\frac{T_c}{T_h}$$

Hence real engines can't be 100% efficient, and bigger temperature differences help. A refrigerator is an engine run backward: work moves heat from cold to hot.`,
    quiz: [
      ['Thermodynamics lesson', 2, 'The first law of thermodynamics is a statement of', 'conservation of energy', ['increasing entropy', 'absolute zero', 'heat flowing from cold to hot'], 'ΔU = Q − W.', 'Energy changes form but is conserved.'],
      ['Thermodynamics lesson', 2, 'The entropy of an isolated system', 'never decreases', ['always decreases', 'stays zero', 'equals its energy'], 'The second law.', 'It explains why heat flows from hot to cold.'],
      ['Thermodynamics lesson', 2, 'The Carnot efficiency of an engine depends only on', 'the temperatures of the hot and cold reservoirs', ['the fuel used', 'the engine’s size', 'the working fluid'], 'η = 1 − Tc/Th.', 'It is the upper limit for any engine.'],
      ['Thermodynamics lesson', 2, 'A refrigerator moving heat from a cold space to a warm room requires', 'work input', ['no energy', 'a cold reservoir only', 'a lower temperature outside'], 'Heat doesn’t flow uphill on its own.', 'It is a heat engine in reverse.'],
    ],
  }),
  lesson({
    id: 'phys-quantum', subject: 'physics', title: 'Quantum ideas that actually matter', level: 3, minutes: 4,
    summary: 'Quanta, wave–particle duality, uncertainty and tunneling, without the mysticism.',
    body: `Quantum mechanics is the theory that works at atomic scales. Four ideas carry most of the weight.

## 1. Energy comes in quanta
Planck (1900) found that light of frequency $f$ carries energy in packets of $E = hf$. Einstein used this to explain the **photoelectric effect**: light ejects electrons only above a *threshold frequency*, regardless of brightness. Brightness changes how many photons arrive; frequency sets each photon's energy.

## 2. Wave–particle duality
Light acts like a wave (interference, diffraction) and like a particle (photons). So does matter: electrons diffract, and de Broglie's relation gives them a wavelength, $\\lambda = h/p$.

## 3. State, superposition, measurement
A quantum system is described by a **wave function**. Its square gives the probability of finding the particle in a given place. Before measurement a system can be in a **superposition** of possibilities; measurement yields one outcome.

## 4. Uncertainty and tunneling
$$\\Delta x\\,\\Delta p \\ge \\frac{\\hbar}{2}$$

You cannot know position and momentum both arbitrarily well. This is a property of nature, not of clumsy instruments. Because wave functions leak into barriers, particles can **tunnel** through barriers they could not classically climb. Tunneling powers fusion in stars, flash memory and scanning tunneling microscopes.

! Quantization explains why atoms are stable and have discrete spectra, and so why the periodic table has its shape.`,
    quiz: [
      ['Quantum lesson', 3, 'In the photoelectric effect, whether electrons are ejected depends mainly on the light’s', 'frequency', ['brightness', 'duration', 'color of the metal only'], 'Photon energy = hf.', 'Below the threshold frequency no electrons escape, however bright.'],
      ['Quantum lesson', 3, 'The Heisenberg uncertainty principle says you cannot know', 'position and momentum both with arbitrary precision', ['the speed of light', 'temperature and pressure together', 'the mass of an electron'], 'ΔxΔp ≥ ħ/2.', 'It is a fundamental limit.'],
      ['Quantum lesson', 3, 'Quantum tunneling allows a particle to', 'pass through a barrier it classically couldn’t climb', ['travel faster than light', 'be in two places at once', 'lose its charge'], 'Wave functions leak.', 'It powers nuclear fusion in stars.'],
      ['Quantum lesson', 3, 'De Broglie proposed that matter has', 'an associated wavelength, λ = h/p', ['no momentum', 'no mass', 'only particle behavior'], 'Electron diffraction confirmed it.', 'Wave–particle duality applies to matter.'],
    ],
  }),

  // ---------------------------------------------------------------- CHEMISTRY
  lesson({
    id: 'chem-atoms', subject: 'chem', title: 'Atoms and the periodic table', level: 1, minutes: 3,
    summary: 'Protons, electrons, shells, and why the table’s trends make sense.',
    body: `Everything in chemistry starts with the atom: a dense **nucleus** (protons and neutrons) surrounded by **electrons**.

## Three numbers
- **Atomic number** = number of protons. It defines the element.
- **Mass number** = protons + neutrons. **Isotopes** are the same element with different numbers of neutrons.
- A neutral atom has as many electrons as protons.

## Electrons live in shells and orbitals
Electrons fill shells outward from the nucleus: first in the lowest-energy orbitals available (**Aufbau**), at most two per orbital with opposite spins (**Pauli**), and singly across equal-energy orbitals before pairing (**Hund**). The **valence electrons**, the outermost ones, do the bonding.

! An element's chemistry is mostly decided by its valence electrons, which is why elements in a column act alike.

## Why the table has trends
- **Down a group:** more shells, so atoms get **bigger**, and outer electrons are easier to remove.
- **Across a period:** more protons pull the same shell tighter, so atoms get **smaller**, ionization energy rises and **electronegativity** (pull on bonding electrons) rises.
- Highest electronegativity: fluorine, upper right. Most reactive metals: the alkali metals at the lower left, which lose one electron easily. Noble gases have full shells and barely react.`,
    quiz: [
      ['Atoms lesson', 1, 'The number of protons in an atom is its', 'atomic number', ['mass number', 'valence', 'isotope number'], 'It defines the element.', 'Mass number counts protons plus neutrons.'],
      ['Atoms lesson', 1, 'Moving across a period from left to right, atomic radius generally', 'decreases', ['increases', 'stays constant', 'doubles'], 'More protons, same shell.', 'The nucleus pulls the electrons in tighter.'],
      ['Atoms lesson', 1, 'Elements in the same column behave similarly because they share the same number of', 'valence electrons', ['neutrons', 'protons', 'isotopes'], 'Outer electrons do the bonding.', 'That is why groups have family traits.'],
      ['Atoms lesson', 1, 'Which element has the highest electronegativity?', 'Fluorine', ['Cesium', 'Helium', 'Iron'], 'Upper right of the table.', 'Small atoms with almost-full shells grab electrons hardest.'],
    ],
  }),
  lesson({
    id: 'chem-bonding', subject: 'chem', title: 'Bonding and molecular shape', level: 2, minutes: 4,
    summary: 'Ionic, covalent and metallic bonds; polarity; VSEPR; intermolecular forces.',
    body: `Atoms bond to reach more stable electron arrangements.

## Bond types
- **Ionic:** a metal gives electrons to a nonmetal; the resulting ions attract (NaCl). High melting points; conduct when molten or dissolved.
- **Covalent:** atoms share electron pairs (H₂O, CO₂). If sharing is unequal the bond is **polar**.
- **Metallic:** a lattice of positive ions in a sea of mobile electrons, explaining conductivity and malleability.

## Shape: VSEPR
Electron pairs repel, so they spread as far apart as possible around the central atom. **Lone pairs** count too but aren't visible in the shape.
- 2 pairs: **linear** (CO₂)
- 3 pairs: **trigonal planar** (BF₃); with one lone pair, **bent** (SO₂)
- 4 pairs: **tetrahedral** (CH₄); one lone pair gives **trigonal pyramidal** (NH₃); two give **bent** (H₂O)
- 5 and 6 pairs: **trigonal bipyramidal** (PCl₅) and **octahedral** (SF₆)

! A molecule is polar if it has polar bonds *and* a shape that doesn't cancel them. CO₂ is nonpolar; H₂O is polar.

## Forces between molecules
- **London dispersion:** all molecules; stronger for larger, more polarizable ones.
- **Dipole–dipole:** between polar molecules.
- **Hydrogen bonding:** H bonded to N, O or F, attracted to a lone pair on another. It gives water its high boiling point and makes ice float.

**Like dissolves like:** polar dissolves polar; nonpolar dissolves nonpolar. That's why oil and water separate.`,
    quiz: [
      ['Bonding lesson', 2, 'Water is bent rather than linear because the oxygen atom has', 'two lone pairs', ['no lone pairs', 'a triple bond', 'a positive charge'], 'Four pairs around oxygen.', 'Two bonds plus two lone pairs gives a bent shape.'],
      ['Bonding lesson', 2, 'Hydrogen bonding explains why water', 'has an unusually high boiling point', ['is a gas', 'is nonpolar', 'cannot dissolve salt'], 'O–H···O attractions.', 'They are strong intermolecular forces.'],
      ['Bonding lesson', 2, 'CO₂ is nonpolar even though its C=O bonds are polar because', 'its linear shape makes the bond dipoles cancel', ['it has no bonds', 'carbon is neutral', 'oxygen is not electronegative'], 'Shape matters.', 'Equal and opposite dipoles cancel.'],
      ['Bonding lesson', 2, 'The rule “like dissolves like” means', 'polar solvents dissolve polar solutes, nonpolar dissolve nonpolar', ['everything dissolves in water', 'oil dissolves in water', 'salts dissolve in oil'], 'Compare intermolecular forces.', 'Similar forces allow mixing.'],
    ],
  }),
  lesson({
    id: 'chem-acid-eq', subject: 'chem', title: 'Acids, bases and equilibrium', level: 2, minutes: 4,
    summary: 'pH as a log scale, strong versus weak, buffers, and Le Châtelier.',
    body: `## Acids and bases
A Brønsted–Lowry **acid** donates a proton (H⁺); a **base** accepts one. In water, acids raise the concentration of H⁺ (really H₃O⁺).

## The pH scale
$$\\text{pH} = -\\log_{10}[\\text{H}^+]$$

- pH 7 is neutral; below 7 acidic; above 7 basic.
- It is a **log scale**: each unit is a tenfold change. pH 3 is ten times more acidic than pH 4 and a thousand times more than pH 6.
- Strong acids (HCl) dissociate completely; weak acids (acetic acid) only partly. "Strong" is about dissociation, not concentration.

## Equilibrium
Many reactions run both ways and settle where forward and reverse rates match: **equilibrium**. The **equilibrium constant K** compares products to reactants at that point and changes only with *temperature*.

**Le Châtelier's principle:** if you disturb a system at equilibrium, it shifts to counteract the change.
- Add reactant: shifts toward products. Remove product: also shifts toward products.
- Raise temperature: shifts in the endothermic direction.
- Compress the volume: shifts toward the side with fewer gas molecules.

! A **catalyst** speeds both directions equally. It changes how fast you reach equilibrium, never where it sits.

## Buffers
A **buffer** (a weak acid plus its conjugate base) resists changes in pH because it can neutralize added acid or base. Your blood is buffered to stay near pH 7.4.`,
    quiz: [
      ['Acids lesson', 2, 'A solution at pH 3 compared with pH 5 has an H⁺ concentration that is', '100 times higher', ['2 times higher', '10 times higher', 'the same'], 'Each pH unit is ×10.', 'Two units means 10² = 100 times.'],
      ['Acids lesson', 2, 'A catalyst affects an equilibrium by', 'speeding the approach without changing the position', ['shifting it toward products', 'shifting it toward reactants', 'changing K'], 'Both rates rise equally.', 'K depends only on temperature.'],
      ['Acids lesson', 2, 'Adding more reactant to a system at equilibrium causes a shift toward', 'products', ['reactants', 'no shift', 'a lower K'], 'Le Châtelier.', 'The system counteracts the added reactant.'],
      ['Acids lesson', 2, 'A buffer resists pH change because it contains', 'a weak acid and its conjugate base', ['a strong acid and strong base', 'only water', 'a neutral salt'], 'One neutralizes acid, the other base.', 'Blood is a buffered system.'],
    ],
  }),

  // ---------------------------------------------------------------- BIOLOGY
  lesson({
    id: 'bio-central-dogma', subject: 'bio', title: 'From DNA to protein', level: 2, minutes: 3,
    summary: 'Transcription, translation, the genetic code and what mutations do.',
    body: `The **central dogma** describes how information flows in cells: **DNA → RNA → protein**.

## Transcription (DNA → mRNA)
In the nucleus, **RNA polymerase** copies one DNA strand into messenger RNA. RNA uses **U** (uracil) instead of T, and pairs A–U, T–A, G–C, C–G. In eukaryotes the transcript is processed: a 5′ cap and poly-A tail are added and **introns** are spliced out, leaving **exons**.

## Translation (mRNA → protein)
At the **ribosome**, the mRNA is read three bases at a time. Each **codon** specifies an amino acid, and **tRNA** molecules carry them in, matching their anticodon to the codon. Amino acids join into a chain that folds into a protein.

- **AUG** is the start codon (methionine).
- **UAA, UAG, UGA** are stop codons.
- The code is **redundant**: several codons can mean the same amino acid.

! Protein shape comes from the amino-acid sequence, and shape is function.

## Mutations
- **Silent:** the codon changes but the amino acid doesn't.
- **Missense:** a different amino acid (can be harmless or severe, as in sickle-cell disease).
- **Nonsense:** a stop codon appears early, cutting the protein short.
- **Frameshift:** an insertion or deletion not divisible by 3 scrambles every codon after it.

## Regulation
Cells turn genes on or off with **transcription factors**, enhancers and chemical marks (like methylation). That's why a neuron and a muscle cell can share the same DNA yet look nothing alike.`,
    quiz: [
      ['DNA to protein lesson', 2, 'During translation, tRNA anticodons pair with', 'mRNA codons', ['DNA bases', 'rRNA genes', 'free amino acids'], 'tRNA reads the message.', 'This puts amino acids in order.'],
      ['DNA to protein lesson', 2, 'A mutation that changes a codon but not the amino acid is called', 'silent', ['missense', 'nonsense', 'frameshift'], 'The code is redundant.', 'No change to the protein.'],
      ['DNA to protein lesson', 2, 'Which mutation scrambles all the codons downstream of it?', 'a frameshift (insertion or deletion not a multiple of 3)', ['a silent mutation', 'a missense mutation', 'a nonsense mutation'], 'The reading frame shifts.', 'Everything after is read in the wrong groups of three.'],
      ['DNA to protein lesson', 2, 'RNA differs from DNA in using', 'uracil instead of thymine', ['thymine instead of uracil', 'two strands only', 'deoxyribose'], 'A pairs with U in RNA.', 'RNA also uses ribose sugar.'],
    ],
  }),
  lesson({
    id: 'bio-evolution', subject: 'bio', title: 'Evolution by natural selection', level: 1, minutes: 3,
    summary: 'Variation, inheritance and differential survival: how populations change.',
    body: `Darwin's idea (1859) is simple and powerful. It needs only four ingredients:

1. **Variation:** individuals differ in their traits.
2. **Heredity:** some of that variation is passed to offspring.
3. **Overproduction:** more offspring are born than can survive.
4. **Differential success:** individuals with traits better suited to their environment tend to leave more offspring.

Over generations, helpful traits become more common. **Populations evolve; individuals don't.**

! Selection acts on existing variation. Mutations create new variation randomly; selection is *not* random.

## Evidence
- **Fossils** show change over time and transitional forms.
- **Homologous structures** (a whale flipper, a bat wing, a human arm) share a bone plan from a common ancestor.
- **DNA comparisons** reflect ancestry: closely related species have more similar genomes.
- **Observed evolution:** antibiotic-resistant bacteria and pesticide-resistant insects evolve within years.

## Other forces
- **Genetic drift:** random changes in small populations (bottleneck and founder effects).
- **Gene flow:** migration moves genes between populations.
- **Speciation:** populations separated (often geographically) diverge until they can no longer interbreed.

A common misunderstanding: organisms don't "try" to adapt. Those that happen to carry helpful variants survive and reproduce more.`,
    quiz: [
      ['Evolution lesson', 1, 'Natural selection acts on', 'variation already present in a population', ['changes organisms choose to make', 'traits acquired in a lifetime', 'only the oldest individuals'], 'It filters, it doesn’t invent.', 'Mutation creates variation; selection sorts it.'],
      ['Evolution lesson', 1, 'Antibiotic resistance spreads in bacteria because', 'resistant individuals survive treatment and reproduce more', ['bacteria decide to adapt', 'antibiotics cause helpful mutations', 'resistance is learned'], 'Who survives the drug?', 'Differential survival changes the population.'],
      ['Evolution lesson', 1, 'A whale flipper and a human arm share a bone plan, an example of', 'homologous structures reflecting common ancestry', ['convergent evolution', 'vestigial organs', 'spontaneous generation'], 'Same structure, different function.', 'They inherited it from a common ancestor.'],
      ['Evolution lesson', 1, 'Which evolves over generations?', 'populations', ['individuals', 'single cells within one body', 'only species names'], 'Individuals don’t change their genes by need.', 'Allele frequencies shift in populations.'],
    ],
  }),

  // ---------------------------------------------------------------- MATERIALS
  lesson({
    id: 'mat-lattices', subject: 'materials', title: 'Crystal lattices and unit cells', level: 2, minutes: 5,
    summary: 'SC, BCC, FCC and HCP: atoms per cell, packing, and how to derive density from the lattice.',
    body: `Metals and many ceramics are **crystals**: atoms in a repeating three-dimensional pattern. The smallest repeating block is the **unit cell**, described by its **lattice parameter** $a$ (the edge length).

## The common structures
- **Simple cubic (SC):** atoms at the 8 corners. **1** atom per cell, coordination number **6**, packing **0.52**. Very rare (polonium).
- **Body-centered cubic (BCC):** corners plus one in the center. **2** atoms per cell, coordination **8**, packing **0.68**. Fe (room temperature), Cr, W, Mo. Strong but less ductile.
- **Face-centered cubic (FCC):** corners plus the center of each face. **4** atoms per cell, coordination **12**, packing **0.74**. Cu, Al, Au, Ag, Ni, Pb. Very ductile.
- **Hexagonal close-packed (HCP):** stacked hexagonal layers (ABAB). **6** atoms per cell, coordination **12**, packing **0.74**. Mg, Zn, Ti, Co. Often less ductile at room temperature.

! FCC and HCP are the two densest ways to pack equal spheres (74% of the volume). They differ only in stacking: ABAB for HCP, ABCABC for FCC.

## Counting atoms in a cell
A corner atom is shared by 8 cells (counts $\\tfrac18$), a face atom by 2 (counts $\\tfrac12$), and a center atom belongs to one cell. For FCC: $8\\times\\tfrac18 + 6\\times\\tfrac12 = 4$.

## Where atoms touch
- **SC:** along the cube edge, $a = 2R$.
- **BCC:** along the body diagonal, $a = 4R/\\sqrt3$.
- **FCC:** along the face diagonal, $a = 2\\sqrt2\\,R$.

## Getting density from the lattice
Mass of atoms in a cell divided by the cell's volume gives density:

$$\\rho = \\frac{n\\,A}{V_c\\,N_A}$$

where $n$ is atoms per cell, $A$ the atomic weight, $V_c = a^3$ for cubic cells and $N_A$ Avogadro's number. This is how X-ray measurements of $a$ turn into predicted densities.

## Planes and directions
**Miller indices** $(hkl)$ label planes: take the intercepts with the axes, invert them, and clear fractions. Planes and directions with the densest atomic packing are where **slip** (and so plastic deformation) happens most easily.`,
    quiz: [
      ['Lattices lesson', 2, 'How many atoms belong to one FCC unit cell?', '4', ['1', '2', '6'], '8 corners × 1/8 + 6 faces × 1/2.', '1 + 3 = 4.'],
      ['Lattices lesson', 2, 'The atomic packing factor of FCC (and HCP) is about', '0.74', ['0.52', '0.68', '0.90'], 'The densest packing of equal spheres.', 'BCC is 0.68; simple cubic 0.52.'],
      ['Lattices lesson', 2, 'The density of a cubic crystal is found from', 'atoms per cell × atomic weight ÷ (cell volume × Avogadro’s number)', ['atomic number alone', 'atomic radius only', 'melting temperature'], 'Mass in the cell over its volume.', 'ρ = nA / (V_c N_A).'],
      ['Lattices lesson', 2, 'Which metal is face-centered cubic?', 'Copper', ['Tungsten', 'Magnesium', 'Chromium'], 'Recall Cu, Al, Au, Ag, Ni.', 'W and Cr are BCC; Mg is HCP.'],
    ],
  }),
  lesson({
    id: 'mat-stress-strain', subject: 'materials', title: 'Stress, strain and failure', level: 1, minutes: 4,
    summary: 'Reading a stress–strain curve: stiffness, yield, strength, ductility and toughness.',
    body: `Engineers describe loading with two normalized quantities:
- **Stress** $\\sigma = F/A$: force per unit area.
- **Strain** $\\varepsilon = \\Delta L/L_0$: fractional stretch.

## Reading the curve
Plot stress against strain from a tensile test:
- **Elastic region:** a straight line. The material springs back when unloaded. Its slope is **Young's modulus** $E$, a measure of **stiffness**: $\\sigma = E\\varepsilon$ (Hooke's law).
- **Yield strength:** where permanent (plastic) deformation begins.
- **Ultimate tensile strength (UTS):** the peak of the curve. After this a ductile metal starts to **neck**.
- **Fracture:** the end of the curve.

! Stiffness (modulus), strength (stress to yield or break) and toughness (energy absorbed) are three different things. Steel and glass are both stiff; only one is tough.

## Ductile vs. brittle
- **Ductile** materials (mild steel, copper, aluminum) deform a lot before breaking: you get warning, and a large area under the curve (high toughness).
- **Brittle** materials (glass, ceramics, cast iron) fracture with little warning, with cracks growing fast.

## Failure over time
- **Fatigue:** repeated cycles of loading, even far below yield, grow cracks until the part fails. It is behind most metal failures in service.
- **Creep:** slow permanent deformation under constant load at high temperature (jet-engine blades).
- **Hardness:** resistance to local indentation, often used as a quick proxy for strength.

Designers use a **factor of safety** so working stress stays well below yield.`,
    quiz: [
      ['Stress–strain lesson', 1, 'The slope of the straight, elastic part of a stress–strain curve is', 'Young’s modulus (stiffness)', ['yield strength', 'toughness', 'ductility'], 'σ = Eε.', 'A steep slope means a stiff material.'],
      ['Stress–strain lesson', 1, 'Fatigue failure happens under', 'repeated cyclic loading, even below the yield stress', ['one huge load only', 'constant load at room temperature', 'zero load'], 'Think of bending a paperclip back and forth.', 'Cracks nucleate and grow cycle by cycle.'],
      ['Stress–strain lesson', 1, 'Ductile materials differ from brittle ones in that they', 'deform plastically a lot before fracturing', ['never deform', 'always melt first', 'are always stronger'], 'Warning before failure.', 'Brittle materials break with little deformation.'],
      ['Stress–strain lesson', 1, 'The yield strength is the stress at which a material', 'begins to deform permanently', ['fractures', 'becomes stiffer', 'melts'], 'Beyond it, it doesn’t fully spring back.', 'Designers keep working stress below it.'],
    ],
  }),
  lesson({
    id: 'mat-defects', subject: 'materials', title: 'Defects and how metals get strong', level: 2, minutes: 4,
    summary: 'Vacancies, dislocations, grain boundaries, and the main ways to strengthen a metal.',
    body: `Real crystals are never perfect, and the imperfections are what make materials useful.

## Point, line and surface defects
- **Point defects:** a **vacancy** (a missing atom), an **interstitial** (an extra atom squeezed in) or a **substitutional** atom (a foreign atom on a normal site).
- **Line defects:** **dislocations** are extra half-planes of atoms. Plastic deformation happens as dislocations glide, which takes far less stress than shearing a whole plane of atoms at once. That is why real metals are much weaker than the ideal-crystal estimate.
- **Surface defects:** **grain boundaries**, where crystals of different orientation meet.

! Strengthening a metal almost always means **making dislocation motion harder**.

## Four classic ways to strengthen a metal
1. **Work (strain) hardening:** deforming the metal creates more dislocations that tangle and block each other. Stronger, but less ductile.
2. **Grain-size reduction (Hall–Petch):** grain boundaries block dislocations, so *smaller grains mean stronger metal*.
3. **Solid-solution strengthening:** foreign atoms distort the lattice and impede dislocations (brass is stronger than copper).
4. **Precipitation hardening:** tiny second-phase particles act as obstacles (aluminum alloys in aircraft).

## Softening again: annealing
Heating a cold-worked metal lets defects rearrange: **recovery** relieves stress, **recrystallization** forms new strain-free grains, and **grain growth** coarsens them. Result: softer and more ductile.

Steel adds another trick: **quench and temper**. Rapid cooling traps carbon to make hard but brittle **martensite**; reheating (tempering) trades some hardness for toughness.`,
    quiz: [
      ['Defects lesson', 2, 'Metals deform plastically at low stress mainly because', 'dislocations can glide through the lattice', ['their atoms are loose', 'vacancies fill in', 'grain boundaries melt'], 'Line defects.', 'Moving dislocations is far easier than shearing a whole plane.'],
      ['Defects lesson', 2, 'According to Hall–Petch, making grains smaller makes a metal', 'stronger', ['weaker', 'more ductile and weaker', 'unchanged'], 'Boundaries block dislocations.', 'More boundaries means more obstacles.'],
      ['Defects lesson', 2, 'Cold-working a metal makes it stronger but less ductile because', 'dislocations multiply and block one another', ['it gets hotter', 'it loses atoms', 'it forms new grains'], 'Work hardening.', 'More tangles mean harder deformation.'],
      ['Defects lesson', 2, 'Annealing a cold-worked metal', 'softens it and restores ductility', ['hardens it', 'makes it brittle', 'melts it'], 'Recovery, recrystallization, grain growth.', 'Heat lets defects rearrange.'],
    ],
  }),
  lesson({
    id: 'mat-phase', subject: 'materials', title: 'Phase diagrams and steel', level: 3, minutes: 4,
    summary: 'Reading a phase diagram, the lever rule, eutectics, and the iron–carbon system.',
    body: `A **phase diagram** is a map: for a given composition and temperature, it shows which phases are stable at equilibrium. A **phase** is a region of uniform structure and composition (liquid, a particular solid, and so on).

## Reading a binary diagram
- The horizontal axis is composition (say, % of component B); the vertical axis is temperature.
- In a **single-phase** region, the phase has the overall composition.
- In a **two-phase** region, draw a horizontal **tie line**. Its ends on the boundaries give the compositions of the two phases.

## The lever rule
The **fractions** of the two phases come from the tie line, like a seesaw: the phase whose composition is *closer* to the overall composition is present in *greater* amount.

$$W_\\alpha = \\frac{C_\\beta - C_0}{C_\\beta - C_\\alpha}$$

## Eutectics
A **eutectic** is the composition with the **lowest melting temperature**. On cooling, the liquid transforms directly into two solids at once, forming a fine lamellar microstructure. Solder and many casting alloys are near-eutectic.

## Iron–carbon (steel)
- **Ferrite (α):** BCC iron, dissolves almost no carbon.
- **Austenite (γ):** FCC iron above ~727 °C, dissolves up to about 2% carbon.
- **Cementite (Fe₃C):** a hard, brittle iron carbide.
- **Pearlite:** layers of ferrite and cementite from slow cooling of austenite.
- **Martensite:** very hard, formed by rapid quenching that traps carbon (no time for diffusion).

! Steel is under about 2% carbon; cast iron has more. Heat treatment works by choosing how fast austenite cools.`,
    quiz: [
      ['Phase diagram lesson', 3, 'In a two-phase region, the compositions of the two phases are read from', 'the ends of a horizontal tie line', ['the vertical axis', 'the melting point', 'the eutectic temperature'], 'Draw a line at the temperature.', 'The ends meet the phase boundaries.'],
      ['Phase diagram lesson', 3, 'The lever rule gives', 'the relative amounts of the two phases', ['the melting point', 'the hardness', 'the grain size'], 'A seesaw on the tie line.', 'The closer endpoint’s phase is the more abundant.'],
      ['Phase diagram lesson', 3, 'A eutectic composition', 'melts at the lowest temperature and freezes into two solids at once', ['has the highest melting point', 'is a pure metal', 'never solidifies'], 'Solder.', 'Liquid transforms directly into two solid phases.'],
      ['Phase diagram lesson', 3, 'Martensite forms in steel when austenite is', 'cooled very rapidly (quenched)', ['cooled very slowly', 'heated', 'melted'], 'Carbon is trapped.', 'It is very hard but brittle until tempered.'],
    ],
  }),
]
