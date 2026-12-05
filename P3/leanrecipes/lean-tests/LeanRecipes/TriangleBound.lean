-- Generated from data/guides/triangle-bound.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Bound the absolute value of a sum.
-- Introduce the triangle inequality for the actual expressions.
theorem recipe_triangle_bound (x y a b : ℝ) (hx : |x| ≤ a) (hy : |y| ≤ b) : |x + y| ≤ a + b := by
  -- First use an analytic/algebraic library inequality, then arithmetic.
  have htriangle := abs_add_le x y
  linarith
