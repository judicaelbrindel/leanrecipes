-- Generated from data/guides/cast-natural-subtraction.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Cast natural subtraction only after proving its range.
-- Prove that the subtrahend is no larger than the minuend.
theorem recipe_cast_natural_subtraction (m n : ℕ) (h : n ≤ m) : ((m - n : ℕ) : ℝ) = (m : ℝ) - (n : ℝ) := by
  -- The range condition is essential because subtraction in ℕ truncates.
  exact Nat.cast_sub h
