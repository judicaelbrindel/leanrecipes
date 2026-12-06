-- Generated from data/guides/nat-real-add.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Normalize a natural sum cast into the reals.
-- Separate the natural expression from its real interpretation.
theorem recipe_nat_real_add (m n : ℕ) : ((m + n : ℕ) : ℝ) = (m : ℝ) + (n : ℝ) := by
  -- Ring-homomorphic operations commute with this cast.
  norm_cast
