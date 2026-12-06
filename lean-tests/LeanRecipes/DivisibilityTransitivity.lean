-- Generated from data/guides/divisibility-transitivity.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Chain divisibility through an intermediate integer.
-- Separate a long divisibility argument into two checked links.
theorem recipe_divisibility_transitivity (a b c : ℤ) (hab : a ∣ b) (hbc : b ∣ c) : a ∣ c := by
  -- Keep the intermediate divisibility statement explicit.
  exact dvd_trans hab hbc
