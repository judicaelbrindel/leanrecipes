-- Generated from data/guides/derivative-reciprocal.json. Do not edit.
import Mathlib.Analysis.Calculus.Deriv.MeanValue
import Mathlib.Analysis.SpecialFunctions.ExpDeriv
import Mathlib.Analysis.Calculus.Deriv.Pow
import Mathlib.Analysis.Calculus.Deriv.Inv
import Mathlib.Tactic

-- Differentiate an inverse with a nonzero denominator.
-- Prove the inner derivative and nonvanishing separately.
theorem recipe_derivative_reciprocal (f : ℝ → ℝ) (x a : ℝ) (hf : HasDerivAt f a x) (hne : f x ≠ 0) : HasDerivAt (fun y => (f y)⁻¹) (-a / f x ^ 2) x := by
  -- Inversion requires nonvanishing at the differentiation point.
  exact hf.inv hne
