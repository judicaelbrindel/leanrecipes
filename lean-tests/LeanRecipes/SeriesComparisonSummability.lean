-- Generated from data/guides/series-comparison-summability.json. Do not edit.
import Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic
import Mathlib.Analysis.SpecificLimits.Basic
import Mathlib.Tactic

-- Prove summability by a nonnegative majorant.
-- Find a summable upper envelope and prove the termwise sign bounds.
theorem recipe_series_comparison_summability (f g : ℕ → ℝ) (hf : ∀ n, 0 ≤ f n) (hfg : ∀ n, f n ≤ g n) (hg : Summable g) : Summable f := by
  -- The majorant must already have a summability proof.
  exact Summable.of_nonneg_of_le hf hfg hg
