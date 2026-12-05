-- Generated from data/guides/sum-restrict-support.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset

-- Remove zero terms outside a finite support.
-- Identify the part of a finite domain on which the summand vanishes.
theorem recipe_sum_restrict_support (s : Finset ℕ) (f : ℕ → ℝ) (h : ∀ i ∈ s, f i = 0) : (∑ i ∈ s, f i) = 0 := by
  -- Every term on the declared domain is certified zero.
  exact Finset.sum_eq_zero h
