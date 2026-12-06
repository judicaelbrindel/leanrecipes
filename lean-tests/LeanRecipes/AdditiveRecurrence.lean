-- Generated from data/guides/additive-recurrence.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Derive the closed form of an additive recurrence.
-- Rewrite one recurrence step at the successor.
theorem recipe_additive_recurrence (u : ℕ → ℝ) (c : ℝ) (hstep : ∀ n, u (n + 1) = u n + c) (n : ℕ) : u n = u 0 + n * c := by
  induction n with
  | zero => simp
  | succ n ih =>
      -- Rewrite the recurrence before normalizing the casted index.
      rw [hstep n, ih]
      push_cast
      ring
