-- Generated from data/guides/derivative-product.json. Do not edit.
import Mathlib.Analysis.Calculus.Deriv.MeanValue
import Mathlib.Analysis.SpecialFunctions.ExpDeriv
import Mathlib.Analysis.Calculus.Deriv.Pow
import Mathlib.Analysis.Calculus.Deriv.Inv
import Mathlib.Tactic

-- Apply the product rule with explicit hypotheses.
-- Prove the derivatives of the two factors first.
theorem recipe_derivative_product (f g : ℝ → ℝ) (x a b : ℝ) (hf : HasDerivAt f a x) (hg : HasDerivAt g b x) : HasDerivAt (fun y => f y * g y) (a * g x + f x * b) x := by
  -- Both factor derivative witnesses are supplied explicitly.
  exact hf.mul hg
