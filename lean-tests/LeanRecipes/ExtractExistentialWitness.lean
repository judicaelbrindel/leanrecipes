-- Generated from data/guides/extract-existential-witness.json. Do not edit.
import Mathlib.Tactic

-- Use an existence theorem without losing its hypothesis.
-- Unpack the existential statement into a named object and proof.
theorem recipe_extract_existential_witness (P Q : ℕ → Prop) (hex : ∃ n, P n) (hstep : ∀ n, P n → Q n) : ∃ n, Q n := by
  -- Obtain a witness and its attached property together.
  rcases hex with ⟨n, hn⟩
  exact ⟨n, hstep n hn⟩
