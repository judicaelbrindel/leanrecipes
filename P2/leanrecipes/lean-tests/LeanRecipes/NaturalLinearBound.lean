-- Generated from data/guides/natural-linear-bound.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Handle bounded natural subtraction with omega.
-- Keep natural subtraction in the natural-number domain.
theorem recipe_natural_linear_bound (n m : ℕ) (h : m + 3 ≤ n) : 3 ≤ n - m := by
  -- Natural subtraction is truncated; omega handles the stated linear bound.
  omega
