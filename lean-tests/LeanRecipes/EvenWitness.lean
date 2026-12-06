-- Generated from data/guides/even-witness.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Prove evenness by exposing a doubling witness.
-- Provide the integer that is doubled.
theorem recipe_even_witness (k : ℤ) : Even (2 * k) := by
  -- Even is expressed with an additive doubling witness.
  refine ⟨k, ?_⟩
  ring
