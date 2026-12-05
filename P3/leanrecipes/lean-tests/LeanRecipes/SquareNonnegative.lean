-- Generated from data/guides/square-nonnegative.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Expose the nonnegativity of a square.
-- Identify a squared real expression as a sign certificate.
theorem recipe_square_nonnegative (x y : ℝ) : 0 ≤ (x - y) ^ 2 := by
  -- A square certificate works without a sign assumption on x - y.
  exact sq_nonneg (x - y)
