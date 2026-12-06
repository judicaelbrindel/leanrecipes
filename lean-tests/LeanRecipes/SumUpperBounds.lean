-- Generated from data/guides/sum-upper-bounds.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Combine separate additive upper bounds.
-- Keep the two component estimates separate.
theorem recipe_sum_upper_bounds (x y a b : ℝ) (hx : x ≤ a) (hy : y ≤ b) : x + y ≤ a + b := by
  -- Each summand is compared with its own upper bound.
  exact add_le_add hx hy
