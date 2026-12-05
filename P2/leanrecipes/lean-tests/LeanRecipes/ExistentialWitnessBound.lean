-- Generated from data/guides/existential-witness-bound.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Package a constructed witness with its properties.
-- Choose the candidate witness explicitly.
theorem recipe_existential_witness_bound (P : ℝ → Prop) (a b w : ℝ) (hw : P w) (hl : a ≤ w) (hu : w ≤ b) : ∃ x, P x ∧ a ≤ x ∧ x ≤ b := by
  -- The same witness must satisfy all three obligations.
  exact ⟨w, hw, hl, hu⟩
