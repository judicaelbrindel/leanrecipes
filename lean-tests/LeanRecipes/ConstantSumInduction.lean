-- Generated from data/guides/constant-sum-induction.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset

-- Prove a finite constant-sum formula by induction.
-- Expose the endpoint contribution in a sum over range n.
theorem recipe_constant_sum_induction (c : ℝ) (n : ℕ) : (∑ _i ∈ Finset.range n, c) = n * c := by
  induction n with
  | zero => simp
  | succ n ih =>
      -- Expose the added endpoint before applying the induction hypothesis.
      rw [Finset.sum_range_succ, ih]
      push_cast
      ring
