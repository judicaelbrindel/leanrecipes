-- Generated from data/guides/finite-residue-certificate.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Certify a complete residue table.
-- State the exhaustive residue classification over Fin m.
theorem recipe_finite_residue_certificate : ∀ k : Fin 7, k.val ^ 3 % 7 = 0 ∨ k.val ^ 3 % 7 = 1 ∨ k.val ^ 3 % 7 = 6 := by
  -- Every residue class represented by Fin 7 is checked.
  decide
