# LeanRecipes — 100 curated proof recipes

Version 0.3.1: 100 recipes, 11 domains, 11 local objective paths.

17 Workflow recipes expose several proof stages; 83 Building block recipes cover reusable supporting steps. This is an editorial selection, not a statistical ranking or a claim to cover all research mathematics.

Default examples: compiled in the pinned reference environment. Lean 4.36.0; Mathlib fc4f59e577feb1a4956671bc04ac18aaaf8cd842. Adaptations require fresh checking.

## Arithmetic (12)

### 1. Verify a Lucas primality certificate

**Workflow** · Prefix: `lean-lucas-certificate` · ID: `lucas-primality-certificate`

Certify 65537 using an explicit primitive-root witness and the prime factors of n − 1, rather than trusting an external primality verdict.

### 2. Prove primality of a concrete small integer

**Building block** · Prefix: `lean-concrete-primality` · ID: `concrete-primality`

Use numerical certification for a small closed primality goal. Keep witness-based certification for larger structured certificates.

### 3. Disprove primality using a proper factor

**Building block** · Prefix: `lean-composite-factor` · ID: `composite-factor`

Give an explicit proper divisor instead of testing every possible divisor. Apply the divisor characterization of a prime to force a contradiction.

### 4. Establish divisibility with an explicit quotient

**Building block** · Prefix: `lean-divisibility-witness` · ID: `divisibility-witness`

Construct the quotient witness required by divisibility. Verify the multiplication identity in the orientation Lean expects.

### 5. Chain divisibility through an intermediate integer

**Building block** · Prefix: `lean-divisibility-transitivity` · ID: `divisibility-transitivity`

Separate a long divisibility argument into two checked links. Compose the links with dvd_trans.

### 6. Prove a natural-number congruence by remainder arithmetic

**Building block** · Prefix: `lean-modular-remainder` · ID: `modular-remainder`

Express the congruence as equality of remainders. Use omega for this linear expression with a fixed modulus.

### 7. Normalize a polynomial identity modulo an integer

**Building block** · Prefix: `lean-zmod-polynomial` · ID: `zmod-polynomial`

Move polynomial arithmetic to ZMod m. Use ring to certify the identity without choosing integer representatives.

### 8. Prove evenness by exposing a doubling witness

**Building block** · Prefix: `lean-even-witness` · ID: `even-witness`

Provide the integer that is doubled. Normalize the resulting multiplication/addition identity.

### 9. Prove oddness with an explicit witness

**Building block** · Prefix: `lean-odd-witness` · ID: `odd-witness`

Write the odd integer in the form 2k + 1. Supply the witness expected by Odd.

### 10. Certify a concrete greatest common divisor

**Building block** · Prefix: `lean-gcd-certificate` · ID: `gcd-certificate`

State the exact gcd equality as a proposition. Let numerical normalization certify the concrete calculation.

### 11. Verify an explicit Bezout identity

**Building block** · Prefix: `lean-bezout-certificate` · ID: `bezout-certificate`

Separate coefficient discovery from identity verification. Check the signed linear combination in the integer type.

### 12. Split a prime divisor of a product

**Building block** · Prefix: `lean-prime-divides-product` · ID: `prime-divides-product`

Use the prime-divisor property to split a multiplicative obstruction. Retain both resulting cases for the rest of the proof.

## Certification (7)

### 13. Certify a finite computation and reuse it for natural numbers

**Building block** · Prefix: `lean-finite-certificate` · ID: `finite-computation-certificate`

Separate a closed finite verification from the theorem that transports its result to an ordinary natural-number input.

### 14. Certify a complete residue table

**Building block** · Prefix: `lean-finite-residue-certificate` · ID: `finite-residue-certificate`

State the exhaustive residue classification over Fin m. Reduce the closed decidable proposition inside Lean.

### 15. Certify every member of an explicit prime list

**Building block** · Prefix: `lean-prime-list-certificate` · ID: `prime-list-certificate`

State a universally quantified claim restricted to an explicit list. Let numerical proof construction certify each listed candidate.

### 16. Recover a member property from an all-true Boolean check

**Workflow** · Prefix: `lean-boolean-list-soundness` · ID: `boolean-list-soundness`

Separate the Boolean aggregate from its member-level meaning. Apply the soundness equivalence for List.all to a membership witness.

### 17. Prove a bounded arithmetic claim by explicit cases

**Building block** · Prefix: `lean-bounded-case-enumeration` · ID: `bounded-case-enumeration`

Supply the finite range before enumerating cases. Prove each resulting closed arithmetic statement.

### 18. Use a proved sum-of-squares identity as a sign certificate

**Workflow** · Prefix: `lean-sos-certificate-transfer` · ID: `sos-certificate-transfer`

Separate discovery of a sum-of-squares decomposition from its verification. Rewrite with the proved identity and combine square nonnegativity.

### 19. Lift a finite residue proof through a proved reduction

**Workflow** · Prefix: `lean-periodic-finite-transfer` · ID: `periodic-finite-transfer`

Prove a reduction from arbitrary inputs to residues. Use the modulus positivity to justify the finite-range argument.

## Derivatives (8)

### 20. Combine explicit derivative witnesses for a sum

**Building block** · Prefix: `lean-derivative-addition` · ID: `derivative-addition`

Work with HasDerivAt rather than an unqualified deriv expression. Combine the two derivative witnesses.

### 21. Apply the product rule with explicit hypotheses

**Building block** · Prefix: `lean-derivative-product` · ID: `derivative-product`

Prove the derivatives of the two factors first. Apply the product rule with its checked derivative expression.

### 22. Apply the chain rule at the correct intermediate point

**Workflow** · Prefix: `lean-derivative-chain` · ID: `derivative-chain`

Track the intermediate point in the outer derivative hypothesis. Compose the derivative witnesses at matching points.

### 23. Differentiate a natural power of a real function

**Building block** · Prefix: `lean-derivative-power` · ID: `derivative-power`

Use the natural-power differentiation theorem on a derivative witness. Preserve the exact multiplication and exponent conventions.

### 24. Differentiate an exponential composition

**Building block** · Prefix: `lean-derivative-exponential` · ID: `derivative-exponential`

Provide the derivative of the inner real function. Use the exponential derivative theorem through the HasDerivAt API.

### 25. Recover continuity from a derivative witness

**Building block** · Prefix: `lean-derivative-implies-continuity` · ID: `derivative-implies-continuity`

Reuse the stronger derivative statement rather than proving continuity again. Extract its continuity consequence at the same point.

### 26. Differentiate an inverse with a nonzero denominator

**Building block** · Prefix: `lean-derivative-reciprocal` · ID: `derivative-reciprocal`

Prove the inner derivative and nonvanishing separately. Apply the inverse derivative theorem.

### 27. Deduce monotonicity from a nonnegative derivative

**Workflow** · Prefix: `lean-derivative-monotonicity` · ID: `derivative-monotonicity`

Separate differentiability from the sign estimate for the derivative. Use the real mean-value-theorem consequence to obtain monotonicity.

## Finite sets (8)

### 28. Bound cardinality by an inclusion

**Building block** · Prefix: `lean-finite-cardinality-monotone` · ID: `finite-cardinality-monotone`

Construct an inclusion between finite sets. Convert it into the corresponding cardinality inequality.

### 29. Count a disjoint union

**Building block** · Prefix: `lean-finite-disjoint-union` · ID: `finite-disjoint-union`

Prove the pieces are disjoint before adding their sizes. Apply the disjoint-union cardinality identity.

### 30. Preserve a finite count under an injective map

**Building block** · Prefix: `lean-finite-image-cardinality` · ID: `finite-image-cardinality`

Choose a representation map for the counted objects. Prove injectivity and transport the finite cardinality.

### 31. Transfer cardinality through an equivalence

**Workflow** · Prefix: `lean-finite-type-bijection` · ID: `finite-type-bijection`

Construct an equivalence between the finite types. Transfer the count through its checked inverse laws.

### 32. Prove finite-set equality by membership

**Building block** · Prefix: `lean-finite-set-extensionality` · ID: `finite-set-extensionality`

Reduce set equality to a pointwise membership equivalence. Normalize the logical conditions defining each side.

### 33. Count a union without assuming disjointness

**Building block** · Prefix: `lean-finite-inclusion-exclusion` · ID: `finite-inclusion-exclusion`

Use the additive inclusion-exclusion identity so overlap is counted explicitly. Avoid subtraction until its natural-number side conditions are clear.

### 34. Unpack membership in a filtered finite set

**Building block** · Prefix: `lean-finite-filter-membership` · ID: `finite-filter-membership`

Make both constraints of a filtered domain explicit. Use the membership equivalence to build or extract witnesses.

### 35. Turn finite nonemptiness into a positive count

**Building block** · Prefix: `lean-positive-count-witness` · ID: `positive-count-witness`

Provide a concrete member or a nonemptiness proof. Convert existence into a positive cardinality estimate.

## Finite sums (10)

### 36. Split a sum of pointwise additions

**Building block** · Prefix: `lean-sum-add-distribute` · ID: `sum-add-distribute`

Expose the additive decomposition of each summand. Distribute the finite sum over that decomposition.

### 37. Rewrite a finite sum from equality on its domain

**Building block** · Prefix: `lean-sum-pointwise-congruence` · ID: `sum-pointwise-congruence`

Keep the index domain fixed. Prove equality of summands only on that domain and apply sum_congr.

### 38. Lift pointwise estimates to a finite-sum bound

**Building block** · Prefix: `lean-sum-pointwise-bound` · ID: `sum-pointwise-bound`

Prove a local comparison for each included index. Sum those inequalities over the same finite domain.

### 39. Separate the endpoint of a partial sum

**Building block** · Prefix: `lean-sum-range-endpoint` · ID: `sum-range-endpoint`

Expose the final term of a half-open natural range. Use this identity to align a partial sum with a recurrence.

### 40. Reindex a finite sum along an injective map

**Workflow** · Prefix: `lean-sum-image-injective` · ID: `sum-image-injective`

Map the index set and compose the summand with the map. Prove injectivity so no duplicate contribution is lost.

### 41. Swap two finite summations

**Building block** · Prefix: `lean-double-sum-swap` · ID: `double-sum-swap`

Recognize a rectangular finite domain. Swap the two finite summations without any analytic convergence argument.

### 42. Split a product of pointwise products

**Building block** · Prefix: `lean-product-multiply-distribute` · ID: `product-multiply-distribute`

Use commutativity to regroup pointwise factors across a finite product. Keep the index set fixed.

### 43. Prove a telescoping identity by endpoint induction

**Workflow** · Prefix: `lean-telescoping-sum` · ID: `telescoping-sum`

Expand the new endpoint increment of the partial sum. Substitute the previous telescoping identity and cancel algebraically.

### 44. Remove zero terms outside a finite support

**Building block** · Prefix: `lean-sum-restrict-support` · ID: `sum-restrict-support`

Identify the part of a finite domain on which the summand vanishes. Prove each included term zero before discarding that contribution.

### 45. Prove positivity of a finite product

**Building block** · Prefix: `lean-finite-product-positive` · ID: `finite-product-positive`

Establish positivity at every included index. Lift the sign facts through the finite product.

## Induction (10)

### 46. Preserve a lower-bound invariant along an iteration

**Building block** · Prefix: `lean-inductive-invariant` · ID: `inductive-lower-invariant`

Package an initial bound and a one-step monotonicity estimate into a theorem valid at every natural-number iteration.

### 47. Prove a discrete exponential bound by induction

**Building block** · Prefix: `lean-induction-exponential-bound` · ID: `induction-exponential-bound`

Choose an induction statement strong enough to control the next index. Rewrite the power at the successor and finish the linear consequence.

### 48. Structure a proof using all smaller indices

**Workflow** · Prefix: `lean-strong-induction-contract` · ID: `strong-induction-contract`

State the local theorem assuming every smaller case. Apply strong induction to turn that obligation into the global result.

### 49. Propagate an arbitrary inductive invariant

**Workflow** · Prefix: `lean-predicate-invariant` · ID: `predicate-invariant`

Separate initialization from preservation of a predicate. Induct on the iteration count with the predicate as invariant.

### 50. Derive the closed form of an additive recurrence

**Workflow** · Prefix: `lean-additive-recurrence` · ID: `additive-recurrence`

Rewrite one recurrence step at the successor. Substitute the induction hypothesis and normalize the resulting polynomial identity.

### 51. Derive the closed form of a geometric recurrence

**Workflow** · Prefix: `lean-geometric-recurrence` · ID: `geometric-recurrence`

Align the multiplicative transition with the successor law of powers. Use the initial value to fix the scale.

### 52. Turn adjacent-step estimates into monotonicity

**Building block** · Prefix: `lean-monotone-successor` · ID: `monotone-successor`

Prove only the adjacent-step estimate for a natural-indexed sequence. Reuse the theorem that extends it to every ordered pair of indices.

### 53. Keep an auxiliary variable general during induction

**Building block** · Prefix: `lean-induction-generalize` · ID: `induction-generalize`

Generalize auxiliary parameters that may change in a recursive call. Prove the successor equality by transporting the induction hypothesis.

### 54. Prove a finite constant-sum formula by induction

**Building block** · Prefix: `lean-constant-sum-induction` · ID: `constant-sum-induction`

Expose the endpoint contribution in a sum over range n. Combine it with the induction hypothesis and the casted successor identity.

### 55. Prove a list aggregate invariant structurally

**Building block** · Prefix: `lean-list-nonnegative-induction` · ID: `list-nonnegative-induction`

Induct on the data structure rather than a numerical index. Separate the head condition and tail invariant in the constructor case.

## Inequalities (15)

### 56. Prove a rational bound with a positive denominator

**Building block** · Prefix: `lean-rational-bound` · ID: `rational-bound-positive-denominator`

Prove 1 / (1 + x) ≤ 1 − x + x² for x ≥ 0 by isolating denominator positivity and supplying a polynomial sign certificate.

### 57. Combine linear hypotheses into a bound

**Building block** · Prefix: `lean-linear-system-bound` · ID: `linear-system-bound`

State every linear constraint with consistent real types. Use linarith to eliminate intermediate variables.

### 58. Derive a strict inequality from a strict hypothesis

**Building block** · Prefix: `lean-strict-linear-bound` · ID: `strict-linear-bound`

Preserve the strict hypothesis in the context. Combine strict and weak linear constraints.

### 59. Handle bounded natural subtraction with omega

**Building block** · Prefix: `lean-natural-linear-bound` · ID: `natural-linear-bound`

Keep natural subtraction in the natural-number domain. Supply a bound that rules out truncation in the relevant range.

### 60. Expose the nonnegativity of a square

**Building block** · Prefix: `lean-square-nonnegative` · ID: `square-nonnegative`

Identify a squared real expression as a sign certificate. Apply sq_nonneg without assuming the base is positive.

### 61. Propagate sign information through a product

**Building block** · Prefix: `lean-product-nonnegative` · ID: `product-nonnegative`

Prove the sign of each factor independently. Combine the sign proofs with mul_nonneg.

### 62. Prove a quadratic bound using a square certificate

**Building block** · Prefix: `lean-quadratic-sos-bound` · ID: `quadratic-sos-bound`

Rewrite the gap conceptually as a square. Give nlinarith the nonnegativity certificate that makes the inequality follow.

### 63. Convert a two-sided bound into an absolute-value bound

**Building block** · Prefix: `lean-absolute-value-interval` · ID: `absolute-value-interval`

Treat an absolute-value upper bound as a pair of order obligations. Prove the lower and upper sides separately.

### 64. Bound the absolute value of a sum

**Building block** · Prefix: `lean-triangle-bound` · ID: `triangle-bound`

Introduce the triangle inequality for the actual expressions. Combine it with the separate error budgets.

### 65. Combine separate additive upper bounds

**Building block** · Prefix: `lean-sum-upper-bounds` · ID: `sum-upper-bounds`

Keep the two component estimates separate. Add the inequalities in an ordered additive structure.

### 66. Prove positivity of a quotient

**Building block** · Prefix: `lean-positive-ratio` · ID: `positive-ratio`

Establish strict positivity of numerator and denominator. Apply the quotient sign rule.

### 67. Reverse order when taking positive reciprocals

**Building block** · Prefix: `lean-reciprocal-order` · ID: `reciprocal-order`

Prove positivity of the smaller denominator. Use the order-reversing reciprocal theorem on the positive domain.

### 68. Compare two fractions using positive denominators

**Building block** · Prefix: `lean-cross-multiply-positive` · ID: `cross-multiply-positive`

Prove both denominator signs before cross multiplication. Use the equivalent cross-product inequality as the certificate.

### 69. Bound a convex combination by a common ceiling

**Workflow** · Prefix: `lean-convex-combination-bound` · ID: `convex-combination-bound`

Express the desired bound using weighted gaps to the ceiling. Prove both weights nonnegative and supply those certificates.

### 70. Prove an upper bound by the minimum of two quantities

**Building block** · Prefix: `lean-minimum-bound` · ID: `minimum-bound`

Split a minimum upper target into its two defining order constraints. Reuse separately proved estimates.

## Integrals & series (8)

### 71. Build an exponential bound from a library inequality

**Building block** · Prefix: `lean-exp-bound` · ID: `analytic-bound-library-transfer`

Combine a global analytic theorem with an application-specific linear hypothesis, rather than asking polynomial automation to reason about exp.

### 72. Split an interval integral of a sum

**Building block** · Prefix: `lean-integral-additivity` · ID: `integral-additivity`

Prove interval integrability of each summand. Apply linearity only after those obligations are available.

### 73. Evaluate a constant interval integral

**Building block** · Prefix: `lean-integral-constant` · ID: `integral-constant`

Use the constant-integral theorem instead of numerical quadrature. Interpret the interval orientation through the signed length b - a.

### 74. Transfer pointwise nonnegativity to an interval integral

**Building block** · Prefix: `lean-integral-nonnegative` · ID: `integral-nonnegative`

Fix the interval orientation before applying a sign theorem. Supply pointwise nonnegativity of the integrand.

### 75. Compare interval integrals of ordered functions

**Workflow** · Prefix: `lean-integral-comparison` · ID: `integral-comparison`

Prove both integrability statements and the pointwise comparison. Transfer the comparison through the correctly oriented interval integral.

### 76. Evaluate a real geometric series inside its convergence domain

**Building block** · Prefix: `lean-geometric-series-sum` · ID: `geometric-series-sum`

Establish the convergence-domain inequalities for the ratio. Apply the geometric-series identity with those hypotheses.

### 77. Prove nonnegativity of a real infinite sum

**Building block** · Prefix: `lean-series-nonnegative` · ID: `series-nonnegative`

Provide nonnegativity of every term. Apply the sign theorem for the real tsum operator.

### 78. Prove summability by a nonnegative majorant

**Workflow** · Prefix: `lean-series-comparison-summability` · ID: `series-comparison-summability`

Find a summable upper envelope and prove the termwise sign bounds. Use the comparison test to establish summability of the smaller sequence.

## Limits & continuity (8)

### 79. Combine two convergent sequences by addition

**Building block** · Prefix: `lean-limit-addition` · ID: `limit-addition`

Keep the source filter consistent across the two limits. Apply continuity of addition through the Tendsto API.

### 80. Combine limits of two real sequences by multiplication

**Building block** · Prefix: `lean-limit-multiplication` · ID: `limit-multiplication`

Provide the two convergence statements as analytic input. Apply the product limit theorem.

### 81. Pass a sequence limit through a continuous function

**Building block** · Prefix: `lean-limit-continuous-composition` · ID: `limit-continuous-composition`

Prove convergence of the inner sequence. Compose it with continuity of the outer function at the limit.

### 82. Identify two claimed limits of one real sequence

**Building block** · Prefix: `lean-limit-uniqueness` · ID: `limit-uniqueness`

Establish both convergence statements for the same sequence and filter. Invoke uniqueness in a Hausdorff target.

### 83. Squeeze a nonnegative sequence to zero

**Workflow** · Prefix: `lean-squeeze-sequence-zero` · ID: `squeeze-sequence-zero`

Find a nonnegative lower bound and a convergent upper envelope. Apply the squeeze theorem to transfer convergence.

### 84. Assemble continuity of an additive expression

**Building block** · Prefix: `lean-continuous-addition` · ID: `continuous-addition`

Prove continuity of the component functions. Combine them through the Continuous API.

### 85. Compose two continuous real functions

**Building block** · Prefix: `lean-continuous-composition` · ID: `continuous-composition`

Identify the outer and inner functions separately. Compose their global continuity proofs in the correct order.

### 86. Prove continuity of a reciprocal at a nonzero point

**Building block** · Prefix: `lean-continuous-reciprocal` · ID: `continuous-reciprocal`

Isolate continuity of the denominator and its nonzero value. Apply continuity of inversion at that point.

## Numeric types (8)

### 87. Transfer a natural inequality to integers

**Building block** · Prefix: `lean-nat-int-order` · ID: `nat-int-order`

State the destination type explicitly. Transfer the compatible inequality with exact_mod_cast.

### 88. Normalize a natural sum cast into the reals

**Building block** · Prefix: `lean-nat-real-add` · ID: `nat-real-add`

Separate the natural expression from its real interpretation. Normalize the cast of addition.

### 89. Transfer a signed integer bound to the reals

**Building block** · Prefix: `lean-int-real-order` · ID: `int-real-order`

Prove the discrete signed estimate before moving to real arithmetic. Transfer the order statement through the integer cast.

### 90. Cast natural subtraction only after proving its range

**Building block** · Prefix: `lean-cast-natural-subtraction` · ID: `cast-natural-subtraction`

Prove that the subtrahend is no larger than the minuend. Use Nat.cast_sub with that hypothesis.

### 91. Distinguish natural division from real division

**Building block** · Prefix: `lean-natural-division-semantics` · ID: `natural-division-semantics`

Use an explicit counterexample to expose the two meanings of division. Choose the intended domain before formalizing a quotient.

### 92. Move a natural finite sum into real arithmetic

**Building block** · Prefix: `lean-cast-finite-sum` · ID: `cast-finite-sum`

View a finite sum cast as repeated preservation of addition. Let simp apply the cast lemmas over the finite index set.

### 93. Normalize a cast through natural powers

**Building block** · Prefix: `lean-cast-powers` · ID: `cast-powers`

Distinguish casting the base from changing the exponent type. Apply preservation of natural powers.

### 94. Use positivity of a natural parameter in real arithmetic

**Building block** · Prefix: `lean-cast-positive-natural` · ID: `cast-positive-natural`

Establish positivity in the original discrete domain. Transfer it before using real division or logarithmic side conditions.

## Proof architecture (6)

### 95. Organize a characterization as two implications

**Building block** · Prefix: `lean-equivalence-two-directions` · ID: `equivalence-two-directions`

Separate necessity from sufficiency before composing an equivalence. Keep each direction available as its own lemma.

### 96. Package a constructed witness with its properties

**Building block** · Prefix: `lean-existential-witness-bound` · ID: `existential-witness-bound`

Choose the candidate witness explicitly. Package its defining property and range estimates into one existence statement.

### 97. Use an existence theorem without losing its hypothesis

**Building block** · Prefix: `lean-extract-existential-witness` · ID: `extract-existential-witness`

Unpack the existential statement into a named object and proof. Transform its property while preserving the witness.

### 98. Transport a proof by contraposition

**Building block** · Prefix: `lean-contrapositive-structure` · ID: `contrapositive-structure`

Assume the source proposition and the negation of the desired conclusion. Use the contrapositive hypothesis to contradict the source.

### 99. Prove a result by an exhaustive proposition split

**Building block** · Prefix: `lean-case-split-interface` · ID: `case-split-interface`

Choose a proposition that divides the argument into exhaustive cases. Prove the same target under each branch assumption.

### 100. Prove equality of functions pointwise

**Building block** · Prefix: `lean-function-extensionality` · ID: `function-extensionality`

Replace function equality by equality at each input. Apply the supplied pointwise identity.

