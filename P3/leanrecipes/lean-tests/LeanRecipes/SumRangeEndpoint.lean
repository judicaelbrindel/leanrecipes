-- Generated from data/guides/sum-range-endpoint.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset

-- Separate the endpoint of a partial sum.
-- Expose the final term of a half-open natural range.
theorem recipe_sum_range_endpoint (f : ℕ → ℝ) (n : ℕ) : (∑ i ∈ Finset.range (n + 1), f i) = (∑ i ∈ Finset.range n, f i) + f n := by
  -- range (n+1) adds the index n, not n+1.
  exact Finset.sum_range_succ f n
