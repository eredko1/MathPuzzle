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
      ['Derivative lesson', 1, 'The derivative of a function at a point is the', 'slope of the tangent line there', ['area under the curve', 'average value of the function', 'value of the function'], 'Think instantaneous steepness.', 'It is the limit of secant slopes.'],
      ['Derivative lesson', 1, 'To differentiate f(g(x)) you use the', 'chain rule', ['product rule', 'power rule only', 'quotient rule'], 'A function inside a function.', 'Outer derivative times inner derivative.'],
      ['Derivative lesson', 1, 'If f′(x) < 0 on an interval, f is', 'decreasing there', ['increasing there', 'constant', 'concave up'], 'The slope is negative.', 'Negative slope means going down.'],
      ['Derivative lesson', 1, 'To find where a smooth function might have a peak or valley, solve', 'f′(x) = 0', ['f(x) = 0', 'f″(x) = 1', 'f(x) = f′(x)'], 'Flat tangent.', 'Critical points have a zero derivative, or none at all.'],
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
      ['Multivariable integration', 3, 'A double integral of a positive function over a region can be pictured as', 'the volume under the surface above that region', ['the length of the boundary', 'the slope of the surface', 'the average of the boundary values'], 'Columns standing on tiny area patches.', '∬ f dA adds up height times area.'],
      ['Multivariable integration', 3, 'When converting a double integral to polar coordinates, dA becomes', 'r dr dθ', ['dr dθ', 'r² dr dθ', 'dx dy'], 'Patches get wider with distance.', 'The Jacobian of the polar change of variables is r.'],
      ['Multivariable integration', 3, 'Which coordinate system is the natural choice for integrating over a sphere?', 'Spherical coordinates', ['Cartesian coordinates', 'Cylindrical coordinates', 'No coordinates work'], 'Match the shape.', 'The sphere is simply ρ ≤ R.'],
      ['Multivariable integration', 3, 'The most common mistake in iterated integrals is', 'setting up the wrong limits for the region', ['using the wrong constant', 'integrating in the wrong order always', 'forgetting to differentiate'], 'Sketch first.', 'The limits must describe the region in the chosen order.'],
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

! A symmetric real matrix always has real eigenvalues and perpendicular eigenvectors.

## Why they matter
- **Diagonalization:** $A = PDP^{-1}$ makes powers and exponentials easy, which is how linear differential equations are solved.
- **Stability:** a system $\\dot x = Ax$ is stable if every eigenvalue has a negative real part.
- **Vibration:** eigenvectors are a structure's mode shapes; eigenvalues set the frequencies.
- **PCA and data:** principal components are eigenvectors of the covariance matrix. **PageRank** is an eigenvector problem.`,
    quiz: [
      ['Eigenvalues lesson', 3, 'An eigenvector of a matrix A is a nonzero vector that A', 'only stretches (or flips), never turns to a new direction', ['sends to zero always', 'rotates by 90°', 'leaves unchanged always'], 'Av = λv.', 'The scale factor is the eigenvalue.'],
      ['Eigenvalues lesson', 3, 'The eigenvalues of A are found by solving', 'det(A − λI) = 0', ['A − λ = 0', 'A v = 0', 'det(A) = λ'], 'Singular matrix.', 'That is the characteristic equation.'],
      ['Eigenvalues lesson', 3, 'The sum of a matrix’s eigenvalues equals its', 'trace', ['determinant', 'rank', 'largest entry'], 'The diagonal sum.', 'And the product equals the determinant.'],
      ['Eigenvalues lesson', 3, 'The linear system dx/dt = Ax is stable when all eigenvalues of A', 'have negative real parts', ['are positive', 'are zero', 'are complex'], 'Solutions look like e^(λt).', 'Negative real part means decay.'],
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
      ['Bayes lesson', 2, 'A p-value is the probability of', 'data at least this extreme if the null hypothesis were true', ['the null hypothesis being true', 'your hypothesis being true', 'making a mistake'], 'It is conditional on the null.', 'It does not say how likely the null is.'],
      ['Bayes lesson', 2, 'Two events are independent when', 'knowing one occurred does not change the probability of the other', ['they cannot occur together', 'they are equally likely', 'one causes the other'], 'P(A and B) = P(A)P(B).', 'Independent events share no information.'],
      ['Bayes lesson', 2, 'The central limit theorem explains why', 'averages of many samples tend to follow a normal distribution', ['all data are normal', 'outliers disappear', 'the mean equals the median'], 'Sums and averages smooth out.', 'It underlies many statistical tests.'],
    ],
  }),
]
