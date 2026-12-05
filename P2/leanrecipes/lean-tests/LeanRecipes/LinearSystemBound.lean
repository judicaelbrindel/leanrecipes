-- Generated from data/guides/linear-system-bound.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Combine linear hypotheses into a bound.
-- State every linear constraint with consistent real types.
theorem recipe_linear_system_bound (x y : ℝ) (h₁ : 2 * x + y ≤ 7) (h₂ : 3 ≤ y) : x ≤ 2 := by
  -- Elimination of y is a linear consequence of the assumptions.
  linarith
