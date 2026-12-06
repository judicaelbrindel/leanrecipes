-- Generated from data/guides/minimum-bound.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Prove an upper bound by the minimum of two quantities.
-- Split a minimum upper target into its two defining order constraints.
theorem recipe_minimum_bound (x a b : ℝ) (ha : x ≤ a) (hb : x ≤ b) : x ≤ min a b := by
  -- The minimum goal is equivalent to both component comparisons.
  exact le_min ha hb
