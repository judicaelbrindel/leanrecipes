-- Generated from data/guides/derivative-power.json. Do not edit.
import Mathlib.Analysis.Calculus.Deriv.MeanValue
import Mathlib.Analysis.SpecialFunctions.ExpDeriv
import Mathlib.Analysis.Calculus.Deriv.Pow
import Mathlib.Analysis.Calculus.Deriv.Inv
import Mathlib.Tactic

-- Differentiate a natural power of a real function.
-- Use the natural-power differentiation theorem on a derivative witness.
theorem recipe_derivative_power (f : ℝ → ℝ) (x a : ℝ) (n : ℕ) (hf : HasDerivAt f a x) : HasDerivAt (fun y => f y ^ n) ((n : ℝ) * f x ^ (n - 1) * a) x := by
  -- The exponent is natural; n-1 is natural subtraction.
  exact hf.pow n
