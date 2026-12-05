-- Generated from data/guides/integral-additivity.json. Do not edit.
import Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic
import Mathlib.Analysis.SpecificLimits.Basic
import Mathlib.Tactic

-- Split an interval integral of a sum.
-- Prove interval integrability of each summand.
theorem recipe_integral_additivity (f g : ℝ → ℝ) (a b : ℝ) (hf : IntervalIntegrable f MeasureTheory.volume a b) (hg : IntervalIntegrable g MeasureTheory.volume a b) : (∫ x in a..b, (f x + g x)) = (∫ x in a..b, f x) + ∫ x in a..b, g x := by
  -- Integrability of both terms is required by additivity.
  exact intervalIntegral.integral_add hf hg
