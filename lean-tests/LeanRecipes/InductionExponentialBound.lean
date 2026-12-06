-- Generated from data/guides/induction-exponential-bound.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Prove a discrete exponential bound by induction.
-- Choose an induction statement strong enough to control the next index.
theorem recipe_induction_exponential_bound (n : ℕ) : n + 1 ≤ 2 ^ n := by
  -- The successor case reuses the previous exponential bound.
  induction n with
  | zero => norm_num
  | succ n ih =>
      rw [pow_succ]
      omega
