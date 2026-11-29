import { lesson } from '../types'

/** Added depth: SAT-aligned English and math, databases and concurrency, cause-and-consequence history, product, change and architecture. */
export const moreDepthLessons = [
  lesson({
    id: 'eng-boundaries', subject: 'english', title: 'Sentence boundaries: periods, semicolons, commas and colons', level: 1, minutes: 4,
    summary: 'Most grammar questions come down to knowing where a sentence really ends, and the four clean ways to join ideas.',
    body: `Most Standard English Conventions questions on the SAT come down to one skill: knowing where a sentence really ends.

## Independent and dependent clauses
An **independent clause** can stand alone: *The lab closed early.* A **dependent clause** cannot: *because the power failed.*

## Four clean ways to join two ideas
- A **period**: *The power failed. The lab closed early.*
- A **semicolon**: *The power failed; the lab closed early.*
- A **comma plus a conjunction** (for, and, nor, but, or, yet, so): *The power failed, so the lab closed early.*
- Make one clause dependent: *The lab closed early because the power failed.*

## Two classic errors
- **Run-on (fused sentence):** two independent clauses with nothing between them.
- **Comma splice:** two independent clauses joined by only a comma.

## Colons and dashes
A **colon** must follow a complete sentence and introduces an explanation or a list: *She packed three things: a map, a compass and water.* A pair of **dashes** or **commas** sets off extra information, and you must use the same mark on both sides.

! Test: if what comes before the punctuation can stand alone and what comes after can stand alone, you need a period, a semicolon or a comma with a conjunction. Never a lone comma.`,
    quiz: [
      ['Sentence boundaries lesson', 1, 'Which choice correctly joins the two clauses?', 'The bridge was closed, so drivers took the tunnel.', ['The bridge was closed, drivers took the tunnel.', 'The bridge was closed drivers took the tunnel.', 'The bridge was closed; and drivers took the tunnel.'], 'Both halves can stand alone, so you need more than a comma.', 'A comma plus “so” joins two independent clauses correctly. The others are a comma splice, a run-on and a misused semicolon.'],
      ['Sentence boundaries lesson', 1, 'What is the error in “Rain fell all night, the river rose by morning”?', 'a comma splice', ['a sentence fragment', 'a misplaced modifier', 'a faulty colon'], 'Two complete sentences joined only by a comma.', 'Both parts are independent clauses, and a comma alone cannot join them.'],
      ['Sentence boundaries lesson', 2, 'Which sentence uses a colon correctly?', 'She brought three things: a map, a compass and water.', ['She brought: a map, a compass and water.', 'She brought three things, a map: a compass and water.', 'She: brought a map, a compass and water.'], 'A colon needs a complete sentence before it.', 'Only the first has a full sentence before the colon.'],
      ['Sentence boundaries lesson', 2, 'Which choice correctly uses a semicolon?', 'The test was short; however, it was difficult.', ['The test was short; and difficult.', 'Although the test was short; it was difficult.', 'The test; was short and difficult.'], 'A semicolon joins two independent clauses.', 'Both sides of the semicolon in the first choice are complete clauses.'],
    ],
  }),
  lesson({
    id: 'eng-words-context', subject: 'english', title: 'Words in context: finding the precise word', level: 2, minutes: 4,
    summary: 'A four-step method for fill-in-the-blank vocabulary questions, with signal words and shades of tone.',
    body: `Words-in-context questions ask which word best fits a blank. They reward reading the sentence for clues rather than hunting for a fancy word.

## The method
1. **Read the whole sentence**, not just the blank.
2. **Find the clue**: a contrast signal (*although, despite, but*), a definition or example after a comma or dash, or the overall tone.
3. **Predict** a plain word that would fit before you look at the choices.
4. **Match** the closest option and check its tone and shade of meaning.

## Signal words
- Contrast (*although, however, despite, yet*): the blank means the opposite of the nearby idea.
- Agreement (*and, moreover, similarly*): the blank means something like the nearby idea.
- Cause (*because, so, therefore*): the blank follows from the reason given.

## Precision and tone
Words with similar meanings differ in force and attitude: *thrifty* is a compliment, *stingy* is not; *curious* and *nosy* describe the same behavior with different judgments. Choose the word whose tone matches the rest of the passage, and be wary of options that are real words but too extreme or the wrong shade.

! Predict first. If you read the options cold, a fancy word can pull you off the clue.`,
    quiz: [
      ['Words in context lesson', 2, 'Although critics expected the film to be ___, audiences found it engaging. Which word fits best?', 'dull', ['dazzling', 'popular', 'ambitious'], '“Although” signals a contrast with “engaging.”', 'The opposite of engaging is dull, so critics expected a dull film.'],
      ['Words in context lesson', 2, 'In “Despite her reputation for caution, she made a ___ decision,” the word that fits is closest to', 'bold', ['careful', 'slow', 'late'], '“Despite” flags a contrast with caution.', 'The blank must contrast with caution, so something bold.'],
      ['Words in context lesson', 1, 'Which word has the most negative tone?', 'stingy', ['thrifty', 'frugal', 'economical'], 'Think about which one nobody wants to be called.', 'All four describe careful spending, but “stingy” carries criticism.'],
      ['Words in context lesson', 2, 'Why is it good to predict a word before reading the choices?', 'so a fancy-sounding option cannot pull you away from the clue', ['because the answer is always the simplest word', 'to save time by skipping the sentence', 'since the first word you think of is always correct'], 'Your prediction comes from the clue.', 'Predicting anchors you to the context so you judge the options against it.'],
    ],
  }),
  lesson({
    id: 'eng-evidence', subject: 'english', title: 'Claim, evidence and inference', level: 2, minutes: 4,
    summary: 'Tell apart what a text states, what it implies, and what it merely sounds like, then strengthen or weaken an argument.',
    body: `Reading questions mostly test whether you can tell what a text says, what it implies, and what it does not support.

## Three layers
- **Stated:** directly in the text. Main-idea and detail questions want this.
- **Implied (inference):** must be true given what the text says. Stay close to the words; the best inference adds the least.
- **Unsupported:** plausible, maybe even true, but the passage does not say it.

## Claim, evidence, assumption
An argument has a **claim** (what to believe), **evidence** (why), and often an **unstated assumption** linking them. *Claim:* the new bus lane will cut commute times. *Evidence:* buses ran 10% faster in a pilot. *Assumption:* the pilot is representative of the whole route.

## Strengthen or weaken
To **strengthen**, add evidence that supports the claim or the assumption. To **weaken**, give evidence for a rival explanation, or show the assumption is false. Irrelevant facts do neither, however interesting.

## Common wrong answers
- **Too extreme:** *always, never, only, proves.*
- **Out of scope:** true in general but absent from the passage.
- **Reversed:** states the opposite relationship.

! The right answer is the one you could defend with a specific phrase from the text.`,
    quiz: [
      ['Claim and evidence lesson', 2, 'A passage says every bridge inspected in 2020 passed. Which statement is best supported?', 'No inspected bridge failed in 2020.', ['All bridges are safe.', 'Bridges inspected earlier were unsafe.', 'Inspections prevent all failures.'], 'Stay close to what the passage says.', 'The text covers inspected bridges in 2020 only; the others go beyond it.'],
      ['Claim and evidence lesson', 3, 'Claim: a four-day workweek raises productivity. Which finding would most weaken it?', 'Output fell at firms that adopted it, after accounting for other changes.', ['Employees say they like it.', 'Four-day weeks are more common in some countries.', 'Some firms announced it in press releases.'], 'To weaken a claim, contradict the effect it describes.', 'Falling output directly contradicts the claimed productivity gain.'],
      ['Claim and evidence lesson', 2, 'A choice uses the word “always” about a complicated topic. This most often signals', 'an answer that goes too far', ['the correct answer', 'an irrelevant detail', 'a reversed relationship'], 'Absolutes are rarely supported by a short passage.', 'Extreme words like “always” and “never” usually overstate what the text supports.'],
      ['Claim and evidence lesson', 2, 'An unstated assumption is', 'a belief that must hold for the evidence to support the claim', ['a fact stated in the passage', 'a quotation from an expert', 'the author’s conclusion'], 'It is the missing link.', 'The assumption connects the evidence to the claim but is not spelled out.'],
    ],
  }),
  lesson({
    id: 'math-sat-algebra', subject: 'math', title: 'Algebra toolkit: linear equations, systems and word problems', level: 1, minutes: 5,
    summary: 'The largest slice of the SAT math section: solving linear equations, slope, systems and inequalities.',
    body: `Algebra is the biggest part of the SAT math section, and these are the skills you use whenever you reason about quantities.

## Solve a linear equation
Do the same thing to both sides until the variable is alone: $3x + 5 = 20$ gives $3x = 15$, so $x = 5$. Distribute first when there are parentheses.

## Slope and intercept
A line is $y = mx + b$: the **slope** $m$ is the change in $y$ per step in $x$, and $b$ is where the line crosses the $y$-axis. Slope between two points is $\\frac{y_2 - y_1}{x_2 - x_1}$. Parallel lines share a slope; perpendicular lines have slopes that multiply to $-1$.

## Systems of equations
Two equations, two unknowns:
- **Substitution:** solve one equation for a variable and put it into the other.
- **Elimination:** add or subtract the equations to cancel a variable.
Graphically the solution is where the lines cross. Parallel lines have **no solution**; the same line twice has **infinitely many**.

## Word problems
Name the unknowns, translate each sentence into an equation, then solve. The rate is the slope and the starting amount is the intercept: a plan with a 20 dollar sign-up fee and 5 dollars per month is $y = 5x + 20$.

## Inequalities
Solve like an equation, but **flip the inequality sign** when you multiply or divide by a negative number.

! Check your answer by substituting it back into the original equation.`,
    quiz: [
      ['SAT algebra lesson', 1, 'What is $x$ if $3x + 5 = 20$?', '$5$', ['$15$', '$10$', '$3$'], 'Subtract 5, then divide by 3.', '$3x = 15$, so $x = 5$.'],
      ['SAT algebra lesson', 1, 'A line passes through $(1, 2)$ and $(3, 8)$. What is its slope?', '$3$', ['$6$', '$2$', '$\\frac{1}{3}$'], 'Rise over run.', '$(8-2)/(3-1) = 3$.'],
      ['SAT algebra lesson', 2, 'The system $y = 2x + 1$ and $y = 2x + 5$ has', 'no solution (the lines are parallel)', ['exactly one solution', 'two solutions', 'infinitely many solutions'], 'Compare the slopes and intercepts.', 'Same slope, different intercepts: parallel lines never cross.'],
      ['SAT algebra lesson', 2, 'Solve $-2x > 6$.', '$x < -3$', ['$x > -3$', '$x < 3$', '$x > 3$'], 'Dividing by a negative flips the sign.', '$x < -3$ after dividing both sides by $-2$ and flipping.'],
    ],
  }),
  lesson({
    id: 'math-statistics', subject: 'math', title: 'Statistics: center, spread and the normal curve', level: 2, minutes: 5,
    summary: 'Mean versus median, standard deviation, z-scores, the 68–95–99.7 rule, and why correlation is not causation.',
    body: `Statistics turns piles of numbers into a few honest summaries.

## Center
The **mean** is the average; the **median** is the middle value. Outliers drag the mean but barely move the median, so for skewed data like incomes the median says more.

## Spread
The **range** is the maximum minus the minimum. The **standard deviation** (SD) is roughly the typical distance of values from the mean: a small SD means values cluster tightly. The **interquartile range** (IQR) is the spread of the middle half and ignores outliers.

## The normal curve
Many measurements form a bell shape. For roughly normal data about **68%** of values fall within 1 SD of the mean, **95%** within 2 SD and **99.7%** within 3 SD. A **z-score** says how many SDs a value is from the mean: $z = \\frac{x - \\mu}{\\sigma}$.

## Correlation is not causation
Two things can rise together because one causes the other, because a third factor drives both, or by coincidence. Only a well-designed experiment with random assignment can show cause.

## Samples and margin of error
A random sample estimates the whole population, and a bigger sample shrinks the **margin of error**. A biased sample (for example, only volunteers) stays biased however large it is.

! Always ask: what is typical, how spread out is it, and how was the data collected?`,
    quiz: [
      ['Statistics lesson', 2, 'Salaries at a firm are 40, 45, 50, 55 and one executive at 400 (thousand). Which best represents a typical salary?', 'the median', ['the mean', 'the range', 'the maximum'], 'Which measure resists outliers?', 'The outlier drags the mean up; the median stays near the typical salary.'],
      ['Statistics lesson', 2, 'Data are roughly normal with mean 100 and SD 15. About what percent fall between 85 and 115?', '68%', ['50%', '95%', '99.7%'], 'That is within one SD of the mean.', 'About 68% of normal data lie within one standard deviation.'],
      ['Statistics lesson', 2, 'A z-score of $-2$ means the value is', '2 standard deviations below the mean', ['2 below the mean', '2% below the mean', '2 times the mean'], 'z counts standard deviations.', 'The z-score is the distance from the mean in SD units; negative means below.'],
      ['Statistics lesson', 2, 'A poll that only counts people who chose to click a link online is most limited by', 'sampling bias', ['a small margin of error', 'a high z-score', 'regression to the median'], 'Who chose to answer?', 'Self-selected respondents may differ from the population, whatever the sample size.'],
    ],
  }),
  lesson({
    id: 'math-integrals', subject: 'math', title: 'Integrals: adding up change', level: 3, minutes: 5,
    summary: 'The integral as accumulated area, the Fundamental Theorem of Calculus, and the rules worth memorizing.',
    body: `If the derivative asks "how fast is it changing?", the integral asks "how much has built up?"

## The idea
Slice the area under a curve into thin rectangles, add up their areas, and let the slices get thinner and thinner. The limit is the **definite integral** $\\int_a^b f(x)\\,dx$.

## The Fundamental Theorem of Calculus
Derivatives and integrals undo each other. If $F'(x) = f(x)$, then $\\int_a^b f(x)\\,dx = F(b) - F(a)$. To find an area, find an **antiderivative** and subtract its values at the two ends.

## Rules to know
- Power rule: $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ for $n \\ne -1$.
- $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$ and $\\int e^x\\,dx = e^x + C$.
- Constants and sums pass through the integral.
- **Substitution** reverses the chain rule: let $u$ be an inner function.

## What integrals measure
Area, but also total distance from a speed, total charge from a current, work from a force, and probability from a density. Area **below** the axis counts as negative.

## Worked example
$\\int_0^3 x^2\\,dx = \\frac{x^3}{3}\\Big|_0^3 = 9 - 0 = 9$.

! An indefinite integral needs "+ C"; a definite integral does not.`,
    quiz: [
      ['Integrals lesson', 3, 'What is $\\int_0^2 x\\,dx$?', '$2$', ['$1$', '$4$', '$0$'], 'An antiderivative of $x$ is $x^2/2$.', '$\\frac{2^2}{2} - 0 = 2$.'],
      ['Integrals lesson', 3, 'The Fundamental Theorem of Calculus connects', 'derivatives and integrals as inverse operations', ['limits and continuity only', 'sums and series only', 'area and perimeter'], 'One undoes the other.', 'It says integrating a rate of change gives the net change, via an antiderivative.'],
      ['Integrals lesson', 3, 'Why does an indefinite integral include “+ C”?', 'many functions share the same derivative, differing by a constant', ['to make the answer positive', 'because the limits are unknown', 'to cancel the slope'], 'What does a derivative erase?', 'Adding a constant does not change the derivative, so every constant works.'],
      ['Integrals lesson', 2, 'The area under a speed-versus-time graph gives', 'distance traveled', ['acceleration', 'average speed only', 'force'], 'Speed times time is…', 'Accumulating speed over time gives the distance covered.'],
    ],
  }),
  lesson({
    id: 'math-geometry-trig', subject: 'math', title: 'Geometry and trigonometry essentials', level: 2, minutes: 5,
    summary: 'Triangles, circles, right-triangle trigonometry and volumes: the short list of facts behind most geometry questions.',
    body: `Geometry and trigonometry make up about 15% of the SAT math section, and most questions use a short list of facts.

## Angles and triangles
- Angles in a triangle sum to $180^\\circ$; an **exterior angle** equals the sum of the two remote interior angles.
- **Similar triangles** have equal angles and proportional sides; their areas scale with the **square** of the side ratio.
- **Pythagorean theorem:** $a^2 + b^2 = c^2$. Common triples are 3-4-5, 5-12-13 and 8-15-17.
- Special right triangles: 45-45-90 has sides in ratio $1:1:\\sqrt{2}$; 30-60-90 has $1:\\sqrt{3}:2$.

## Circles
Circumference is $2\\pi r$ and area is $\\pi r^2$. An angle of $\\theta$ degrees cuts an arc of length $\\frac{\\theta}{360}\\cdot 2\\pi r$ and a sector of area $\\frac{\\theta}{360}\\cdot \\pi r^2$. The equation $(x-h)^2 + (y-k)^2 = r^2$ is a circle centered at $(h, k)$.

## Right-triangle trigonometry
$\\sin\\theta = \\frac{\\text{opp}}{\\text{hyp}}$, $\\cos\\theta = \\frac{\\text{adj}}{\\text{hyp}}$, $\\tan\\theta = \\frac{\\text{opp}}{\\text{adj}}$ (SOH-CAH-TOA). The sine of an angle equals the cosine of its complement: $\\sin\\theta = \\cos(90^\\circ - \\theta)$.

## Volume
A prism or cylinder is base area times height. A cone or pyramid is one third of that. A sphere is $\\frac{4}{3}\\pi r^3$.

! Draw the figure and label every known length and angle before you compute.`,
    quiz: [
      ['Geometry and trigonometry lesson', 2, 'Two similar triangles have sides in the ratio 1:3. Their areas are in the ratio', '1:9', ['1:3', '1:6', '1:27'], 'Areas scale with the square.', '$3^2 = 9$, so the areas are in the ratio 1:9.'],
      ['Geometry and trigonometry lesson', 1, 'A right triangle has legs 5 and 12. The hypotenuse is', '13', ['17', '7', '60'], 'It is a Pythagorean triple.', '$5^2 + 12^2 = 169 = 13^2$.'],
      ['Geometry and trigonometry lesson', 3, 'If $\\sin\\theta = \\frac{3}{5}$ for an acute angle, then $\\cos(90^\\circ - \\theta)$ equals', '$\\frac{3}{5}$', ['$\\frac{4}{5}$', '$\\frac{5}{3}$', '$\\frac{3}{4}$'], 'Cosine of the complement is the sine.', '$\\cos(90^\\circ - \\theta) = \\sin\\theta = \\frac{3}{5}$.'],
      ['Geometry and trigonometry lesson', 2, 'A cone has the same base and height as a cylinder. Its volume is', 'one third of the cylinder’s', ['one half', 'the same', 'twice'], 'Pointy things hold a third.', 'A cone is one third of the matching cylinder.'],
    ],
  }),
  lesson({
    id: 'cs-sql', subject: 'cs', title: 'SQL and relational databases', level: 2, minutes: 5,
    summary: 'Tables and keys, the logical order of a query, joins, and the design ideas (normalization, indexes, transactions) behind reliable data.',
    body: `Most business data lives in **relational databases**: tables of rows and columns linked by shared keys. SQL is the language for asking them questions.

## Tables and keys
A **primary key** uniquely identifies each row. A **foreign key** is a column that refers to another table's primary key, which is how an order points to its customer.

## The core query
\`\`\`
SELECT region, SUM(amount) AS total
FROM orders
JOIN customers ON orders.customer_id = customers.id
WHERE status = 'paid'
GROUP BY region
HAVING SUM(amount) > 1000
ORDER BY total DESC;
\`\`\`
Think in this logical order: FROM and JOIN pick and combine tables, WHERE filters rows, GROUP BY forms groups, HAVING filters groups, SELECT chooses columns, ORDER BY sorts.

## Joins
- **INNER JOIN:** only rows that match on both sides.
- **LEFT JOIN:** every row from the left table, with blanks where nothing matches.

## Design ideas
**Normalization** stores each fact once (customer details in one table, not copied into every order), which prevents contradictory copies. **Indexes** speed up lookups at the cost of slower writes. **Transactions** group steps so they all happen or none do.

! WHERE filters rows before grouping; HAVING filters groups after.`,
    quiz: [
      ['SQL lesson', 2, 'Which clause filters groups after aggregation?', 'HAVING', ['WHERE', 'ORDER BY', 'FROM'], 'It runs after GROUP BY.', 'HAVING filters groups; WHERE filters individual rows before grouping.'],
      ['SQL lesson', 2, 'A LEFT JOIN from customers to orders returns', 'every customer, including those with no orders', ['only customers with orders', 'only orders without customers', 'a random sample'], 'Left means keep everything on the left.', 'Unmatched customers appear with blank order columns.'],
      ['SQL lesson', 1, 'What does a foreign key do?', 'points to a row in another table', ['sorts the table', 'encrypts the column', 'makes the row unique'], 'Orders refer to customers.', 'A foreign key links a row to a primary key elsewhere.'],
      ['SQL lesson', 2, 'Normalization mainly helps by', 'storing each fact once so copies cannot disagree', ['making every query faster', 'removing the need for keys', 'encrypting sensitive data'], 'One place for each fact.', 'Avoiding duplicated facts avoids contradictory updates.'],
    ],
  }),
  lesson({
    id: 'cs-concurrency', subject: 'cs', title: 'Concurrency: threads, races and locks', level: 3, minutes: 5,
    summary: 'Why shared state breaks under timing, how locks fix it and what they cost, and designs that avoid the problem.',
    body: `Modern programs do many things at once, and that is where some of the nastiest bugs live.

## Concurrency versus parallelism
**Concurrency** is structuring work so several tasks make progress in overlapping time, even on one core. **Parallelism** is literally running at the same instant on several cores.

## Shared state and race conditions
When two threads read and update the same variable, the result depends on timing. If two threads each run \`count = count + 1\` while count is 5, both may read 5 and both write 6, so one update is **lost**. That is a **race condition**.

## Locks and their costs
A **mutex** (lock) lets only one thread into a **critical section** at a time. It fixes races but adds costs:
- **Contention:** threads wait their turn, which can erase the speedup.
- **Deadlock:** thread A holds lock 1 and waits for lock 2 while B holds lock 2 and waits for lock 1, so nobody moves. Avoid it by always taking locks in the same order.

## Safer designs
- **Immutability:** data that never changes cannot race.
- **Message passing:** give each piece of data one owner and send messages between owners.
- **Atomic operations** and thread-safe queues for simple counters and handoffs.

! If shared data can change, decide who owns it and how access is ordered. Never assume timing.`,
    quiz: [
      ['Concurrency lesson', 3, 'Two threads each increment a shared counter from 5 without a lock. The final value may be', '6 instead of 7', ['7 every time', '10', '0'], 'Both may read 5 before either writes.', 'Both write 6, so one increment is lost.'],
      ['Concurrency lesson', 3, 'Deadlock happens when', 'threads each hold a lock the other needs and wait forever', ['a thread runs too fast', 'a lock is released twice', 'a program uses too much memory'], 'A circular wait.', 'Each thread waits for a lock the other holds, so none can proceed.'],
      ['Concurrency lesson', 3, 'A reliable way to avoid deadlock is to', 'always acquire locks in the same order', ['use more threads', 'hold locks longer', 'never release a lock'], 'Break the circular wait.', 'A consistent lock order makes circular waiting impossible.'],
      ['Concurrency lesson', 3, 'Why can immutable data be shared safely between threads?', 'nobody can change it, so nothing depends on timing', ['it is stored on a faster disk', 'it is encrypted', 'locks are added automatically'], 'Races need writes.', 'Without writes there is no timing-dependent outcome.'],
    ],
  }),
  lesson({
    id: 'hist-cold-war', subject: 'history', title: 'The Cold War: cause, consequence, echo', level: 2, minutes: 5,
    summary: 'A 45-year standoff that never became a direct war: why it began, how it unfolded, why it ended, and what still echoes.',
    body: `A 45-year standoff between the United States and the Soviet Union that never became a direct war, and shaped almost everything after 1945.

## Cause
The two powers emerged from World War II as the only superpowers, with opposed systems: market democracy against one-party communism. Mistrust over Eastern Europe, where the Red Army stayed, and over atomic weapons hardened into rivalry by 1947.

## How it unfolded
- **Containment:** the Truman Doctrine (1947) and the Marshall Plan pledged aid to resist communist expansion.
- **Blocs:** NATO (1949) and the Warsaw Pact (1955) divided Europe along the "Iron Curtain."
- **Proxy wars** such as Korea (1950–53) and Vietnam let the superpowers fight without fighting each other.
- **Nuclear brinkmanship:** the Cuban Missile Crisis (1962) came closest to war; hotlines and arms-control treaties followed.
- **Space race:** Sputnik (1957) to the Moon landing (1969).

## Consequence
The Soviet economy could not sustain the competition. Reforms under Gorbachev, the fall of the Berlin Wall (1989) and the dissolution of the USSR (1991) ended the era and left the United States as the sole superpower.

## Echo
Alliances like NATO, nuclear deterrence and mistrust between Washington and Moscow persist, and many modern conflicts have roots in Cold War proxy struggles.

! Direct war was avoided largely because nuclear weapons made victory unthinkable: deterrence.`,
    quiz: [
      ['Cold War lesson', 2, 'What was the main U.S. strategy toward the Soviet Union early in the Cold War?', 'containment', ['appeasement', 'isolationism', 'direct invasion'], 'Stop it spreading rather than roll it back.', 'Containment aimed to limit the spread of communism, as in the Truman Doctrine.'],
      ['Cold War lesson', 2, 'A proxy war is', 'a conflict where superpowers back opposing sides without fighting each other directly', ['a war fought entirely by mercenaries', 'a war over trade routes', 'a civil war with no outside help'], 'Korea and Vietnam are examples.', 'Superpowers supplied and supported local sides instead of fighting head-on.'],
      ['Cold War lesson', 1, 'Which 1962 crisis brought the superpowers closest to nuclear war?', 'the Cuban Missile Crisis', ['the Berlin Airlift', 'the Suez Crisis', 'the Korean War'], 'Missiles ninety miles from Florida.', 'Soviet missiles in Cuba led to a tense standoff that was resolved by a deal.'],
      ['Cold War lesson', 1, 'Which event is usually taken as the symbolic end of the division of Europe?', 'the fall of the Berlin Wall in 1989', ['the founding of NATO in 1949', 'the Marshall Plan in 1948', 'Sputnik in 1957'], 'It opened the border.', 'The Wall’s fall in 1989 began the rapid end of the Eastern bloc.'],
    ],
  }),
  lesson({
    id: 'hist-ww1-causes', subject: 'history', title: 'How World War I began: cause, consequence, echo', level: 2, minutes: 5,
    summary: 'Why one assassination became a continental war in five weeks, what the war cost, and which borders and arguments it left behind.',
    body: `A shooting in Sarajevo became a continental war in five weeks because of how Europe was wired.

## Cause: a tinderbox
- **Alliances:** the Triple Entente (France, Russia, Britain) faced the Triple Alliance (Germany, Austria-Hungary, Italy).
- **Militarism:** arms races and rigid mobilization plans meant that once armies began to move, stopping was hard.
- **Imperial rivalry and nationalism:** especially in the Balkans, where Slavic nationalism threatened multi-ethnic Austria-Hungary.

## The chain, June to August 1914
On 28 June Archduke Franz Ferdinand was assassinated in Sarajevo by a Bosnian Serb nationalist. Austria-Hungary, backed by Germany, issued an ultimatum to Serbia and declared war on 28 July. Russia mobilized to defend Serbia; Germany declared war on Russia (1 August) and France (3 August). Germany's invasion of neutral Belgium brought Britain in on 4 August.

## Consequence
Four years of trench warfare killed roughly 9 to 10 million soldiers. The Austro-Hungarian, Ottoman, German and Russian empires collapsed. The Treaty of Versailles (1919) imposed reparations and blame on Germany; economic crisis and resentment fed the rise of fascism.

## Echo
New nations and borders drawn from collapsed empires, especially in the Middle East and Central Europe, are still contested, and historians still argue about how much blame each power deserves.

! No single cause: alliances turned a regional crisis into a world war.`,
    quiz: [
      ['World War I lesson', 1, 'Which event triggered the July Crisis of 1914?', 'the assassination of Archduke Franz Ferdinand', ['the sinking of the Lusitania', 'the Russian Revolution', 'the invasion of Poland'], 'It happened in Sarajevo.', 'The assassination on 28 June 1914 started the chain of ultimatums and declarations.'],
      ['World War I lesson', 2, 'What brought Britain into the war in August 1914?', 'Germany’s invasion of neutral Belgium', ['the sinking of the Titanic', 'a naval defeat at Jutland', 'the Treaty of Versailles'], 'Britain had guaranteed Belgian neutrality.', 'The invasion of Belgium on 4 August led Britain to declare war.'],
      ['World War I lesson', 2, 'The alliance systems mattered because they', 'turned a regional dispute into a continental war', ['prevented any country from mobilizing', 'guaranteed a short war', 'forced all nations to stay neutral'], 'Each commitment pulled in another country.', 'Obligations to allies linked the Serbian crisis to the great powers.'],
      ['World War I lesson', 3, 'A long-term consequence of the Versailles settlement often cited is', 'resentment in Germany that helped extremists rise', ['immediate German military dominance', 'a lasting peace guaranteed by the League alone', 'the end of all alliances'], 'Reparations and blame.', 'Many historians link Versailles-era resentment and economic crisis to the rise of fascism.'],
    ],
  }),
  lesson({
    id: 'pm-okrs', subject: 'pm', title: 'OKRs, roadmaps and outcome thinking', level: 2, minutes: 5,
    summary: 'How to write key results that measure outcomes, roadmaps that state intent without false dates, and why output is not outcome.',
    body: `The hard part of product work is not listing features; it is staying pointed at outcomes while the list keeps growing.

## OKRs
An **Objective** is a qualitative, inspiring direction ("Make setup effortless"). **Key results** are two to four measurable outcomes that show progress ("Cut median setup time from 20 to 8 minutes"; "Raise week-one activation from 40% to 55%"). Key results measure outcomes, not tasks: "ship the wizard" is an initiative, not a key result.

## Roadmaps
A roadmap states **intent and priorities**, not a delivery contract. A common form is **Now / Next / Later**: what you are doing, what is likely, and what is exploratory, without false-precise dates. Use dates only where the outside world forces them (a trade show, a regulation).

## Output versus outcome
- **Output:** what you ship (features, tickets).
- **Outcome:** a change in customer behavior or business results.
Teams that celebrate outputs ship plenty and learn little.

## Habits that help
- Be ambitious but not hopeless: scoring around 70% on stretch OKRs is healthy.
- Review weekly and reset quarterly.
- Pair a growth metric with a quality guardrail so you do not win by hurting customers.

! A key result you can finish by doing a task is an output in disguise.`,
    quiz: [
      ['OKRs lesson', 2, 'Which is best written as a key result?', 'Raise week-one activation from 40% to 55%', ['Launch the onboarding wizard', 'Improve onboarding', 'Hold three design reviews'], 'It must be measurable and about an outcome.', 'It states a measurable change in customer behavior; the others are tasks or vague.'],
      ['OKRs lesson', 2, 'A Now / Next / Later roadmap mainly helps because it', 'communicates priorities without false precision on dates', ['guarantees delivery dates', 'replaces strategy', 'hides trade-offs from customers'], 'Intent, not a contract.', 'It signals priorities and uncertainty honestly.'],
      ['OKRs lesson', 2, 'Which is an outcome rather than an output?', 'customers complete setup twice as fast', ['the team ships twelve features', 'the backlog is cleared', 'a redesign is released'], 'Outcomes change behavior.', 'Faster setup is a change in what customers experience; the others are things shipped or done.'],
      ['OKRs lesson', 3, 'Why pair a growth metric with a guardrail metric?', 'so you do not hit the target by harming customers or quality', ['to make targets easier to reach', 'because guardrails replace key results', 'to reduce the number of metrics to one'], 'You can game a single number.', 'A guardrail catches wins that come at the customer’s expense.'],
    ],
  }),
  lesson({
    id: 'org-change', subject: 'org', title: 'Leading change: Kotter’s eight steps', level: 2, minutes: 5,
    summary: 'A checklist for the human side of change, why people resist, and two simpler lenses (Lewin and ADKAR).',
    body: `Most change efforts fail, not because the idea was wrong, but because people were not brought along. John Kotter's eight steps are a checklist for the human side.

## Create the climate
1. **Create urgency:** make the need for change vivid and honest.
2. **Build a guiding coalition:** a cross-level group with credibility and power.
3. **Form a vision and strategy:** a clear picture of where you are going.

## Engage and enable
4. **Communicate the vision** repeatedly, in simple terms, and by example.
5. **Remove barriers:** outdated processes, structures or managers that block action.
6. **Generate short-term wins:** visible progress within months builds belief.

## Implement and sustain
7. **Sustain acceleration:** do not declare victory early; build on each win.
8. **Anchor the change in culture:** new behaviors stick when rewards, hiring and stories reinforce them.

## Why people resist
Loss of status or skills, uncertainty and distrust all matter. Resistance is often information: listen for what people are protecting.

## Other lenses
**Lewin's** unfreeze, change, refreeze is the simplest frame. **ADKAR** (Awareness, Desire, Knowledge, Ability, Reinforcement) follows the individual's journey.

! Declaring victory too soon is the classic way change fails.`,
    quiz: [
      ['Leading change lesson', 2, 'Kotter’s first step is to', 'create a sense of urgency', ['anchor the change in culture', 'generate short-term wins', 'remove barriers'], 'People need a reason first.', 'Urgency comes first; anchoring in culture is the last step.'],
      ['Leading change lesson', 2, 'Why generate short-term wins?', 'visible progress builds belief and momentum', ['to avoid communicating the vision', 'to justify ending the project early', 'because long-term goals do not matter'], 'People believe what they see.', 'Early wins show the change is working and sustain energy.'],
      ['Leading change lesson', 1, 'Which is Lewin’s simple model of change?', 'unfreeze, change, refreeze', ['plan, do, check, act', 'forming, storming, norming', 'observe, orient, decide, act'], 'Think of ice.', 'Lewin’s model loosens the old way, moves, then fixes the new way in place.'],
      ['Leading change lesson', 2, 'A frequent reason change efforts fail is', 'declaring victory too early', ['communicating too often', 'building a broad coalition', 'starting with urgency'], 'Kotter’s step seven warns about it.', 'Stopping early lets old habits creep back before the change is anchored.'],
    ],
  }),
  lesson({
    id: 'arch-microservices', subject: 'arch', title: 'Monolith or microservices?', level: 3, minutes: 5,
    summary: 'The honest trade-offs, why team structure matters, and a sensible path that avoids the distributed monolith.',
    body: `Few architecture debates are louder, and the honest answer is: it depends on your team and your stage.

## The monolith
One deployable application with shared code and one database. **Pros:** simple to build, test and debug; one deployment; fast in-process calls; easy transactions. **Cons:** as code and team grow, builds slow, changes collide, and one weak part can bring everything down.

## Microservices
Many small services, each owning its data and deployed independently, talking over the network. **Pros:** teams ship independently, hot parts scale separately, and failures can be contained. **Cons:** you now run a **distributed system**, with network failures, latency, versioned APIs, data consistency across services and heavy operational overhead (monitoring, deployment pipelines).

## Conway's law applies
Service boundaries tend to follow team boundaries. If one small team owns everything, microservices mostly add cost.

## A sensible path
- Start with a **well-structured monolith** with clear internal modules.
- Split out a service only for a real reason: very different scaling needs, a separate team, or isolating a risky component.
- Avoid the **distributed monolith**: services so tightly coupled that you must deploy them together, which gives you the costs of both styles.

! Microservices solve organizational scaling problems, and they create technical ones.`,
    quiz: [
      ['Monolith or microservices lesson', 3, 'A main downside of microservices is', 'running a distributed system with network failures and operational overhead', ['they cannot scale', 'they require a single deployment', 'they forbid separate teams'], 'Think about what the network adds.', 'Splitting into services trades in-process calls for network calls and more to operate.'],
      ['Monolith or microservices lesson', 3, 'A distributed monolith is', 'services so tightly coupled they must be deployed together', ['a monolith deployed on several servers by design', 'a service with no database', 'a system with only one team'], 'The worst of both worlds.', 'It has network complexity without independent deployability.'],
      ['Monolith or microservices lesson', 2, 'A sensible default for a new small team is', 'a well-structured monolith', ['one microservice per developer', 'a service for every function', 'no separation of code at all'], 'Keep it simple until you need more.', 'A modular monolith is cheaper to build and operate, and can be split later.'],
      ['Monolith or microservices lesson', 2, 'Service boundaries usually end up mirroring', 'team boundaries (Conway’s law)', ['database vendors', 'programming languages', 'office locations only'], 'Systems copy the org.', 'Conway’s law: structure follows communication structure.'],
    ],
  }),
]
