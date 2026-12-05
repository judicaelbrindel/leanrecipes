-- Generated from data/guides/series-nonnegative.json. Do not edit.
import Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic
import Mathlib.Analysis.SpecificLimits.Basic
import Mathlib.Tactic

-- Prove nonnegativity of a real infinite sum.
-- Provide nonnegativity of every term.
theorem recipe_series_nonnegative (f : ℕ → ℝ) (hf : ∀ n, 0 ≤ f n) : 0 ≤ ∑' n : ℕ, f n := by
  -- This is a sign theorem for Lean's totalized tsum.
  exact tsum_nonneg hf
