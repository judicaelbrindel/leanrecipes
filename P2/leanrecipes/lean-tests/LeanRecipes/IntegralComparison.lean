-- Generated from data/guides/integral-comparison.json. Do not edit.
import Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic
import Mathlib.Analysis.SpecificLimits.Basic
import Mathlib.Tactic

-- Compare interval integrals of ordered functions.
-- Prove both integrability statements and the pointwise comparison.
theorem recipe_integral_comparison (f g : ℝ → ℝ) (a b : ℝ) (hab : a ≤ b) (hf : IntervalIntegrable f MeasureTheory.volume a b) (hg : IntervalIntegrable g MeasureTheory.volume a b) (hle : ∀ x, f x ≤ g x) : (∫ x in a..b, f x) ≤ ∫ x in a..b, g x := by
  -- Comparison requires both orientation and integrability inputs.
  exact intervalIntegral.integral_mono hab hf hg hle
