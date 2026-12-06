-- Generated from data/guides/positive-ratio.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Prove positivity of a quotient.
-- Establish strict positivity of numerator and denominator.
theorem recipe_positive_ratio (x y : ℝ) (hx : 0 < x) (hy : 0 < y) : 0 < x / y := by
  -- Strict positivity excludes a zero denominator.
  exact div_pos hx hy
