import { lesson } from '../types'

export const mathLessons = [
  lesson({
    id: 'math-derivative', subject: 'math', title: 'What a derivative really is', level: 1, minutes: 3,
    summary: 'Slope at a point, rates of change, and the three rules you actually use.',
    body: `A derivative answers one question: **how fast is this changing right now?** If a car's position is $s(t)$, its derivative $s'(t)$ is its speed at time $t$.

## The idea
Draw a line through two nearby points on a curve (a *secant*). Slide one point toward the other. The slope of that line settles toward a number: the slope of the *tangent* at the point.

$$f'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}$$

! The derivative is the slope of the tangent line, which is the instantaneous rate of change.

## The rules you really use
- **Power rule:** the derivative of $x^n$ is $n x^{n-1}$.
- **Product rule:** $(uv)' = u'v + uv'$. Each factor takes a turn.
- **Chain rule:** $\\frac{d}{dx}f(g(x)) = f'(g(x))\\cdot g'(x)$. Outer derivative times inner derivative.

## What the derivatives tell you
- $f' > 0$: the function is rising. $f' < 0$: falling. $f' = 0$: a flat spot, a possible peak or valley.
- $f'' > 0$: the curve bends upward (concave up). $f'' < 0$: concave down. In motion, $f''$ is acceleration.

Optimization is just this: find where $f' = 0$, then use $f''$ to see whether it is a peak or a valley.`,
    quiz: [
      ['Derivative lesson', 1, 'The derivative of a function at a point is the', 'slope of the tangent line there', ['average slope between two far-apart points', 'area gathered under the curve up to there', 'height of the curve at that point'], 'Think instantaneous steepness.', 'It is the limit of secant slopes as the two points merge.'],
      ['Derivative lesson', 1, 'To differentiate f(g(x)), a function inside a function, you use the', 'chain rule: outer times inner', ['product rule: first times second', 'power rule on the outer function', 'sum rule: one term at a time'], 'A function inside a function.', 'Outer derivative evaluated at g(x), times the inner derivative g′(x).'],
      ['Derivative lesson', 1, 'If f′(x) < 0 on an interval, then on that interval f is', 'decreasing', ['increasing, but slowing down', 'concave down, though maybe still rising', 'constant, since the slope is small'], 'The sign of f′ is the direction.', 'Negative slope means going down. Concavity is a statement about f″, not f′.'],
      ['Derivative lesson', 1, 'To find where a smooth function might have a peak or valley, solve', 'f′(x) = 0, where the tangent is flat', ['f(x) = 0, where the curve crosses the axis', 'f″(x) = 0, where the bend changes', 'f′(x) = 1, where the slope is steady'], 'Flat tangent.', 'Critical points have a zero derivative, or none at all.'],
      ['Derivative lesson', 3, 'A ball’s height is $h(t) = 20t - 5t^2$ metres. When is it highest?', '$t = 2$ s', ['$t = 4$ s', '$t = 1$ s', '$t = 20$ s'], 'Set the derivative to zero.', '$h′(t) = 20 - 10t = 0$ gives $t = 2$. At $t = 4$ the ball is back on the ground, not at the top.'],
    ],
  }),
  lesson({
    id: 'math-multi-integration', subject: 'math', title: 'Multivariable integration', level: 3, minutes: 4,
    summary: 'Double and triple integrals as volume, Fubini, polar coordinates and the Jacobian.',
    body: `A single integral adds up thin slices to get **area**. A double integral adds up thin columns to get **volume** under a surface $z = f(x,y)$ over a region $R$.

## Iterated integrals (Fubini)
Slice the region one variable at a time:

$$\\iint_R f\\,dA = \\int_a^b\\int_{c}^{d} f(x,y)\\,dy\\,dx$$

Integrate the inside variable first (treating the other as a constant), then the outside. For nice functions the order doesn't change the answer, but it can change how hard the work is. The bounds must describe the region in that order.

! Sketch the region first. Most mistakes are wrong limits, not wrong algebra.

## Polar coordinates for circles
Over a disk or wedge, switch to $x = r\\cos\\theta,\\quad y = r\\sin\\theta$. The area element becomes

$$dA = r\\,dr\\,d\\theta$$

The extra $r$ is the **Jacobian**: tiny polar patches get wider farther from the origin. For example, area of a disk of radius $R$ is $\\int_0^{2\\pi}\\int_0^R r\\,dr\\,d\\theta = \\pi R^2$.

## Triple integrals
Add a third direction to get volume or mass: $\\iiint_E f\\,dV$. Pick the coordinate system that matches the shape:
- **Cartesian:** boxes. $dV = dx\\,dy\\,dz$
- **Cylindrical:** tubes and cones. $dV = r\\,dr\\,d\\theta\\,dz$
- **Spherical:** balls. $dV = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$

The general rule for any change of variables is to multiply by the absolute value of the Jacobian determinant.`,
    quiz: [
      ['Multivariable integration', 3, 'A double integral of a positive function over a region can be pictured as', 'the volume under the surface above that region', ['the surface area of the graph above that region', 'the length of the boundary times the average height', 'the slope of the surface averaged over the region'], 'Columns standing on tiny area patches.', '∬ f dA adds up height times area. Surface area would need a different integrand.'],
      ['Multivariable integration', 3, 'When converting a double integral to polar coordinates, dA becomes', 'r dr dθ', ['dr dθ, since the grid is just relabelled', 'r² dr dθ, since area is squared length', 'dr dθ divided by r, since patches shrink'], 'Patches get wider with distance.', 'The Jacobian of the polar change of variables is r: a patch at radius r has width r dθ.'],
      ['Multivariable integration', 3, 'Which coordinate system makes the region of a solid ball simplest to describe?', 'Spherical, where the ball is just ρ ≤ R', ['Cartesian, where it is a box of limits', 'Cylindrical, where it is a tube of limits', 'None; a ball has no simple description'], 'Match the shape.', 'In spherical coordinates the limits are constants: 0 ≤ ρ ≤ R, with the angles covering everything.'],
      ['Multivariable integration', 3, 'The most common mistake in setting up an iterated integral is', 'writing limits that do not describe the region in the chosen order', ['using the wrong constant of integration', 'integrating the outside variable first', 'forgetting to differentiate at the end'], 'Sketch first.', 'The inner limits may depend on the outer variable; getting them wrong is the typical error.'],
      ['Multivariable integration', 3, 'The area of a disk of radius 2, from $\\int_0^{2\\pi}\\int_0^2 r\\,dr\\,d\\theta$, is', '$4\\pi$', ['$2\\pi$', '$8\\pi$', '$\\pi$'], 'Do the inner integral first.', 'The inner integral is $r^2/2 = 2$; then $2 \\times 2\\pi = 4\\pi = \\pi R^2$ with $R = 2$.'],
    ],
  }),
  lesson({
    id: 'math-eigen', subject: 'math', title: 'Eigenvalues and eigenvectors', level: 3, minutes: 3,
    summary: 'The directions a matrix only stretches, and why that matters for stability, vibration and PCA.',
    body: `A matrix usually rotates and stretches vectors. But some special directions are only *stretched*. Those are the **eigenvectors**; the stretch factor is the **eigenvalue**.

$$A\\mathbf{v} = \\lambda\\mathbf{v}$$

## How to find them
Rearrange to $(A - \\lambda I)\\mathbf{v} = 0$. A nonzero solution exists only when the matrix is singular:

$$\\det(A - \\lambda I) = 0$$

That polynomial in $\\lambda$ is the **characteristic equation**. Solve for the $\\lambda$'s, then find each $\\mathbf{v}$.

## Two shortcuts worth remembering
- The **trace** (sum of the diagonal) equals the **sum** of the eigenvalues.
- The **determinant** equals the **product** of the eigenvalues.

! A symmetric real matrix always has real eigenvalues, and eigenvectors belonging to distinct eigenvalues are perpendicular.

## Why they matter
- **Diagonalization:** $A = PDP^{-1}$ makes powers and exponentials easy, which is how linear differential equations are solved.
- **Stability:** a system $\\dot x = Ax$ is stable if every eigenvalue has a negative real part.
- **Vibration:** eigenvectors are a structure's mode shapes; eigenvalues set the frequencies.
- **PCA and data:** principal components are eigenvectors of the covariance matrix. **PageRank** is an eigenvector problem.`,
    quiz: [
      ['Eigenvalues lesson', 3, 'An eigenvector of a matrix A is a nonzero vector that A', 'only stretches or flips, keeping its line', ['rotates by exactly 90° in the plane', 'sends to the zero vector every time', 'leaves unchanged in direction and in length'], 'Av = λv.', 'The scale factor λ is the eigenvalue; λ can be negative (a flip) or any size.'],
      ['Eigenvalues lesson', 3, 'The eigenvalues of A are found by solving', 'det(A − λI) = 0', ['det(A) = λ, one value only', 'Av = 0 for the nonzero v', 'A − λ = 0 entry by entry'], 'The matrix must be singular.', 'That is the characteristic equation; its roots are the eigenvalues.'],
      ['Eigenvalues lesson', 3, 'The sum of a matrix’s eigenvalues always equals its', 'trace, the sum of the diagonal', ['determinant, the same value as the product', 'rank, the count of independent rows', 'largest diagonal entry, by symmetry'], 'The diagonal sum.', 'And the product of the eigenvalues equals the determinant.'],
      ['Eigenvalues lesson', 3, 'The linear system dx/dt = Ax is stable when every eigenvalue of A', 'has a negative real part', ['is a positive real number', 'has magnitude greater than 1', 'is purely imaginary'], 'Solutions look like e^(λt).', 'A negative real part makes every mode decay. Purely imaginary modes oscillate forever.'],
      ['Eigenvalues lesson', 3, 'A 2×2 matrix has trace 5 and determinant 6. Its eigenvalues are', '2 and 3', ['1 and 6', '5 and 6', '−2 and −3'], 'Sum 5, product 6.', 'λ₁ + λ₂ = 5 and λ₁λ₂ = 6 give 2 and 3. The pair 1 and 6 has product 6 but sum 7.'],
    ],
  }),
  lesson({
    id: 'math-bayes', subject: 'math', title: 'Probability, Bayes and p-values', level: 2, minutes: 3,
    summary: 'Updating beliefs with evidence, and what a p-value does and does not say.',
    body: `Probability is about uncertainty; **Bayes' theorem** is how to update it when new evidence arrives.

$$P(A\\mid B) = \\frac{P(B\\mid A)\\,P(A)}{P(B)}$$

In words: *the chance of A given B* depends on how well A predicts B **and** on how likely A was to begin with.

## The base-rate trap
Imagine a test that is 95% accurate for a condition that only 1 in 1,000 people has. Most positive results are *false positives*, because the condition is so rare. Ignoring the prior (the **base rate**) is one of the most common reasoning mistakes, in medicine, security and product analytics alike.

! A rare event plus an imperfect test means most alarms are false alarms.

## Independence
Events are *independent* if one tells you nothing about the other: $P(A\\text{ and }B) = P(A)P(B)$. Streaks and coincidences feel meaningful but are often just chance.

## What a p-value is
A **p-value** is the probability of seeing data at least this extreme **if the null hypothesis were true**.
- It is **not** the probability that the null is true.
- A small p-value is evidence against the null, not proof of your hypothesis.
- Statistical significance is not the same as practical importance. With enough data, tiny effects become "significant."

## Law of large numbers and the CLT
Averages of large samples settle near the true mean (**law of large numbers**), and the distribution of sample means looks bell-shaped (**central limit theorem**), which is why so many results rely on the normal curve.`,
    quiz: [
      ['Bayes lesson', 2, 'Ignoring how rare a condition is when interpreting a positive test is called', 'base-rate neglect', ['the gambler’s fallacy', 'selection bias', 'regression to the mean'], 'The prior matters.', 'Rare conditions mean many positives are false.'],
      ['Bayes lesson', 2, 'A p-value of 0.03 means', 'data this extreme would turn up 3% of the time if the null were true', ['the null hypothesis has a 3% chance of being true', 'your hypothesis has a 97% chance of being true', 'the result will replicate 97% of the time'], 'It is conditional on the null.', 'It describes the data given the null, not the probability of the null given the data.'],
      ['Bayes lesson', 2, 'Two events are independent when', 'knowing one occurred leaves the other’s probability unchanged', ['they cannot occur at the same time', 'they are exactly equally likely to occur', 'neither one is caused by the other, in any situation'], 'P(A and B) = P(A)P(B).', 'Mutually exclusive events are actually dependent: if one happens the other cannot.'],
      ['Bayes lesson', 2, 'The central limit theorem explains why', 'averages of many samples look roughly normal, whatever the source', ['every kind of raw data is normally distributed', 'outliers vanish once the sample is large', 'the mean and the median coincide for any data'], 'Sums and averages smooth out.', 'It is about the distribution of sample means, not of the raw data.'],
      ['Bayes lesson', 3, 'A condition affects 1 in 100 people. A test catches every case but also flags 5% of healthy people. Given a positive test, the chance of having it is about', '17%', ['95%', '50%', '5%'], 'Imagine 10,000 people.', 'About 100 true positives and 495 false ones: 100 ÷ 595 ≈ 17%.'],
    ],
  }),
]
