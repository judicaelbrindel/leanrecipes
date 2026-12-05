-- Generated from data/guides/prime-list-certificate.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Certify every member of an explicit prime list.
-- State a universally quantified claim restricted to an explicit list.
theorem recipe_prime_list_certificate : ∀ p ∈ ([2, 3, 5, 7, 11, 13] : List ℕ), Nat.Prime p := by
  -- Membership reduces to the explicitly listed candidates.
  norm_num
