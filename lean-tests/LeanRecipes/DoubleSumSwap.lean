-- Generated from data/guides/double-sum-swap.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset

-- Swap two finite summations.
-- Recognize a rectangular finite domain.
theorem recipe_double_sum_swap (s t : Finset ℕ) (f : ℕ → ℕ → ℝ) : (∑ i ∈ s, ∑ j ∈ t, f i j) = ∑ j ∈ t, ∑ i ∈ s, f i j := by
  -- Independent finite domains allow the order exchange.
  exact Finset.sum_comm
