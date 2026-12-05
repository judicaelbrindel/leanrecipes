-- Generated from data/guides/predicate-invariant.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Propagate an arbitrary inductive invariant.
-- Separate initialization from preservation of a predicate.
theorem recipe_predicate_invariant (P : ℕ → Prop) (hzero : P 0) (hstep : ∀ n, P n → P (n + 1)) (n : ℕ) : P n := by
  induction n with
  | zero => exact hzero
  | succ n ih =>
      -- Apply the transition to the established invariant.
      exact hstep n ih
