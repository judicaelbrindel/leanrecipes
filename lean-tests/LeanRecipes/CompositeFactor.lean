-- Generated from data/guides/composite-factor.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Disprove primality using a proper factor.
-- Give an explicit proper divisor instead of testing every possible divisor.
theorem recipe_composite_factor (n d : ℕ) (hd : d ∣ n) (hsmall : 1 < d) (hproper : d < n) : ¬ Nat.Prime n := by
  intro hp
  -- A prime has no divisor strictly between one and itself.
  rcases (Nat.dvd_prime hp).mp hd with h | h
  · omega
  · omega
