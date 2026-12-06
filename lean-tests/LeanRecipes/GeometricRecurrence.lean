-- Generated from data/guides/geometric-recurrence.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Derive the closed form of a geometric recurrence.
-- Align the multiplicative transition with the successor law of powers.
theorem recipe_geometric_recurrence (u : ℕ → ℝ) (r : ℝ) (hzero : u 0 = 1) (hstep : ∀ n, u (n + 1) = r * u n) (n : ℕ) : u n = r ^ n := by
  induction n with
  | zero => simpa using hzero
  | succ n ih =>
      -- Match the multiplicative recurrence with the power successor identity.
      rw [hstep n, ih, pow_succ]
      ring
