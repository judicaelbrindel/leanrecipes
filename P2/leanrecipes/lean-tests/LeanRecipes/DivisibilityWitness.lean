-- Generated from data/guides/divisibility-witness.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Establish divisibility with an explicit quotient.
-- Construct the quotient witness required by divisibility.
theorem recipe_divisibility_witness (a k : ℕ) : a ∣ a * k := by
  -- The existential witness is the quotient k.
  exact ⟨k, rfl⟩
