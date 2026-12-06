-- Generated from data/guides/sum-pointwise-congruence.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset

-- Rewrite a finite sum from equality on its domain.
-- Keep the index domain fixed.
theorem recipe_sum_pointwise_congruence (s : Finset ℕ) (f g : ℕ → ℝ) (h : ∀ i ∈ s, f i = g i) : (∑ i ∈ s, f i) = ∑ i ∈ s, g i := by
  -- Equality is needed only at indices belonging to s.
  exact Finset.sum_congr rfl h
