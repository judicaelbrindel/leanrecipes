-- Generated from data/guides/monotone-successor.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Turn adjacent-step estimates into monotonicity.
-- Prove only the adjacent-step estimate for a natural-indexed sequence.
theorem recipe_monotone_successor (u : ℕ → ℝ) (hstep : ∀ n, u n ≤ u (n + 1)) : Monotone u := by
  -- The library theorem packages induction between any two indices.
  exact monotone_nat_of_le_succ hstep
