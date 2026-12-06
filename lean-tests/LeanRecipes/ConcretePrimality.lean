-- Generated from data/guides/concrete-primality.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Prove primality of a concrete small integer.
-- Use numerical certification for a small closed primality goal.
theorem recipe_concrete_primality : Nat.Prime 101 := by
  -- Closed numerical primality, not an arbitrary prime search.
  norm_num
