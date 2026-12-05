-- Generated from data/guides/odd-witness.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Prove oddness with an explicit witness.
-- Write the odd integer in the form 2k + 1.
theorem recipe_odd_witness (k : ℤ) : Odd (2 * k + 1) := by
  -- The witness identifies the integer before doubling.
  exact ⟨k, rfl⟩
