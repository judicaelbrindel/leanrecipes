-- Generated from data/guides/derivative-chain.json. Do not edit.
import Mathlib.Analysis.Calculus.Deriv.MeanValue
import Mathlib.Analysis.SpecialFunctions.ExpDeriv
import Mathlib.Analysis.Calculus.Deriv.Pow
import Mathlib.Analysis.Calculus.Deriv.Inv
import Mathlib.Tactic

-- Apply the chain rule at the correct intermediate point.
-- Track the intermediate point in the outer derivative hypothesis.
theorem recipe_derivative_chain (f g : ℝ → ℝ) (x a b : ℝ) (hf : HasDerivAt f a (g x)) (hg : HasDerivAt g b x) : HasDerivAt (fun y => f (g y)) (a * b) x := by
  -- The outer derivative is required at g x, not at x.
  exact hf.comp x hg
