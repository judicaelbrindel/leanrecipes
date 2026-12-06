-- Generated from data/guides/natural-division-semantics.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Distinguish natural division from real division.
-- Use an explicit counterexample to expose the two meanings of division.
theorem recipe_natural_division_semantics : ((5 / 2 : ℕ) : ℝ) ≠ (5 : ℝ) / 2 := by
  -- The left side is floor division before casting; the right is field division.
  norm_num
