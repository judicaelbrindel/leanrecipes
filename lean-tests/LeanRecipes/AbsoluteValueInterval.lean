-- Generated from data/guides/absolute-value-interval.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Convert a two-sided bound into an absolute-value bound.
-- Treat an absolute-value upper bound as a pair of order obligations.
theorem recipe_absolute_value_interval (x a : ℝ) (hl : -a ≤ x) (hu : x ≤ a) : |x| ≤ a := by
  -- abs_le packages exactly these two inequalities.
  exact abs_le.mpr ⟨hl, hu⟩
