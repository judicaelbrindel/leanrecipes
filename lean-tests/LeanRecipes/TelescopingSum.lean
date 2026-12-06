-- Generated from data/guides/telescoping-sum.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset

-- Prove a telescoping identity by endpoint induction.
-- Expand the new endpoint increment of the partial sum.
theorem recipe_telescoping_sum (u : ℕ → ℝ) (n : ℕ) : (∑ i ∈ Finset.range n, (u (i + 1) - u i)) = u n - u 0 := by
  induction n with
  | zero => simp
  | succ n ih =>
      -- Only the new increment remains after the previous partial sum cancels.
      rw [Finset.sum_range_succ, ih]
      ring
