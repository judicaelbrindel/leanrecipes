-- Generated from data/guides/derivative-implies-continuity.json. Do not edit.
import Mathlib.Analysis.Calculus.Deriv.MeanValue
import Mathlib.Analysis.SpecialFunctions.ExpDeriv
import Mathlib.Analysis.Calculus.Deriv.Pow
import Mathlib.Analysis.Calculus.Deriv.Inv
import Mathlib.Tactic

-- Recover continuity from a derivative witness.
-- Reuse the stronger derivative statement rather than proving continuity again.
theorem recipe_derivative_implies_continuity (f : ℝ → ℝ) (x a : ℝ) (hf : HasDerivAt f a x) : ContinuousAt f x := by
  -- No separate epsilon-delta continuity proof is needed.
  exact hf.continuousAt
