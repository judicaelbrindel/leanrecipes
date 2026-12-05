-- Generated from data/guides/derivative-exponential.json. Do not edit.
import Mathlib.Analysis.Calculus.Deriv.MeanValue
import Mathlib.Analysis.SpecialFunctions.ExpDeriv
import Mathlib.Analysis.Calculus.Deriv.Pow
import Mathlib.Analysis.Calculus.Deriv.Inv
import Mathlib.Tactic

-- Differentiate an exponential composition.
-- Provide the derivative of the inner real function.
theorem recipe_derivative_exponential (f : ℝ → ℝ) (x a : ℝ) (hf : HasDerivAt f a x) : HasDerivAt (fun y => Real.exp (f y)) (Real.exp (f x) * a) x := by
  -- The analytic exp derivative theorem is composed with hf.
  exact hf.exp
