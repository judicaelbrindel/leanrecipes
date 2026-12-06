-- Generated from data/guides/derivative-monotonicity.json. Do not edit.
import Mathlib.Analysis.Calculus.Deriv.MeanValue
import Mathlib.Analysis.SpecialFunctions.ExpDeriv
import Mathlib.Analysis.Calculus.Deriv.Pow
import Mathlib.Analysis.Calculus.Deriv.Inv
import Mathlib.Tactic

-- Deduce monotonicity from a nonnegative derivative.
-- Separate differentiability from the sign estimate for the derivative.
theorem recipe_derivative_monotonicity (f : ℝ → ℝ) (hf : Differentiable ℝ f) (hderiv : ∀ x, 0 ≤ deriv f x) : Monotone f := by
  -- Global differentiability is an explicit hypothesis, not a side effect of deriv notation.
  exact monotone_of_deriv_nonneg hf hderiv
