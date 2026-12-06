-- Generated from data/guides/sum-add-distribute.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset

-- Split a sum of pointwise additions.
-- Expose the additive decomposition of each summand.
theorem recipe_sum_add_distribute (s : Finset ℕ) (f g : ℕ → ℝ) : (∑ i ∈ s, (f i + g i)) = (∑ i ∈ s, f i) + ∑ i ∈ s, g i := by
  -- Both sums retain the same finite index set.
  exact Finset.sum_add_distrib
