-- Generated from data/guides/derivative-addition.json. Do not edit.
import Mathlib.Analysis.Calculus.Deriv.MeanValue
import Mathlib.Analysis.SpecialFunctions.ExpDeriv
import Mathlib.Analysis.Calculus.Deriv.Pow
import Mathlib.Analysis.Calculus.Deriv.Inv
import Mathlib.Tactic

-- Combine explicit derivative witnesses for a sum.
-- Work with HasDerivAt rather than an unqualified deriv expression.
theorem recipe_derivative_addition (f g : ℝ → ℝ) (x a b : ℝ) (hf : HasDerivAt f a x) (hg : HasDerivAt g b x) : HasDerivAt (fun y => f y + g y) (a + b) x := by
  -- HasDerivAt carries both differentiability and the claimed derivative value.
  exact hf.add hg
