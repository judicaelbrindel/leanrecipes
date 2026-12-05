-- Generated from data/guides/cast-finite-sum.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset

-- Move a natural finite sum into real arithmetic.
-- View a finite sum cast as repeated preservation of addition.
theorem recipe_cast_finite_sum (s : Finset ℕ) (f : ℕ → ℕ) : ((∑ i ∈ s, f i : ℕ) : ℝ) = ∑ i ∈ s, (f i : ℝ) := by
  -- Normalize the cast across each finite addition.
  simp
