-- Generated from data/guides/periodic-finite-transfer.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Lift a finite residue proof through a proved reduction.
-- Prove a reduction from arbitrary inputs to residues.
theorem recipe_periodic_finite_transfer (P : ℕ → Prop) (m : ℕ) (hm : 0 < m) (hreduce : ∀ n, P n ↔ P (n % m)) (hfinite : ∀ r, r < m → P r) (n : ℕ) : P n := by
  -- Reduction is a mathematical obligation; it must not be inferred from a table.
  apply (hreduce n).mpr
  exact hfinite (n % m) (Nat.mod_lt n hm)
