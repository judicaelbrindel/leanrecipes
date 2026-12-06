-- Generated from data/guides/sum-pointwise-bound.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset

-- Lift pointwise estimates to a finite-sum bound.
-- Prove a local comparison for each included index.
theorem recipe_sum_pointwise_bound (s : Finset ℕ) (f g : ℕ → ℝ) (h : ∀ i ∈ s, f i ≤ g i) : (∑ i ∈ s, f i) ≤ ∑ i ∈ s, g i := by
  -- The comparison is checked on the shared domain.
  exact Finset.sum_le_sum h
