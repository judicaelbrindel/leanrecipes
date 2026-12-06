-- Generated from data/guides/finite-computation-certificate.json. Do not edit.
import Mathlib.Data.Fin.Basic

-- A small closed computation, checked by Lean reduction.
theorem finite_square_check : ∀ k : Fin 32, k.val ^ 2 < 1024 := by
  decide

-- Keep the range assumption visible when returning to natural numbers.
theorem square_bound_of_range (n : ℕ) (hn : n < 32) : n ^ 2 < 1024 := by
  -- The subtype constructor carries the required bound proof.
  exact finite_square_check ⟨n, hn⟩
