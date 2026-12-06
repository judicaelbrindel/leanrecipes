-- Generated from data/guides/reciprocal-order.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Reverse order when taking positive reciprocals.
-- Prove positivity of the smaller denominator.
theorem recipe_reciprocal_order (a b : ℝ) (ha : 0 < a) (hab : a ≤ b) : 1 / b ≤ 1 / a := by
  -- The reciprocal map reverses order on the positive half-line.
  exact one_div_le_one_div_of_le ha hab
