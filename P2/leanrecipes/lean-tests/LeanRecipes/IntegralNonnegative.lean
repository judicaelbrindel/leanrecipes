-- Generated from data/guides/integral-nonnegative.json. Do not edit.
import Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic
import Mathlib.Analysis.SpecificLimits.Basic
import Mathlib.Tactic

-- Transfer pointwise nonnegativity to an interval integral.
-- Fix the interval orientation before applying a sign theorem.
theorem recipe_integral_nonnegative (f : ℝ → ℝ) (a b : ℝ) (hab : a ≤ b) (hf : ∀ x, 0 ≤ f x) : 0 ≤ ∫ x in a..b, f x := by
  -- The endpoint order controls the orientation of the interval integral.
  exact intervalIntegral.integral_nonneg_of_forall hab hf
