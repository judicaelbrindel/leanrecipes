-- Generated from data/guides/modular-remainder.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Prove a natural-number congruence by remainder arithmetic.
-- Express the congruence as equality of remainders.
theorem recipe_modular_remainder (n : ℕ) : (7 * n + 3) % 7 = 3 := by
  -- The modulus is a positive concrete numeral.
  omega
