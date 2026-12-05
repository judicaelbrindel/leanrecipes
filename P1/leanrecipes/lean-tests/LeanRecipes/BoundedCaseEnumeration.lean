-- Generated from data/guides/bounded-case-enumeration.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Prove a bounded arithmetic claim by explicit cases.
-- Supply the finite range before enumerating cases.
theorem recipe_bounded_case_enumeration (n : ℕ) (hn : n < 8) : n * (7 - n) ≤ 12 := by
  -- interval_cases uses the range proof rather than assuming an unbounded search.
  interval_cases n <;> norm_num
