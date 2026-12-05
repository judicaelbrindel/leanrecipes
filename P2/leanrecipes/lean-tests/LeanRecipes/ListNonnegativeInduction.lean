-- Generated from data/guides/list-nonnegative-induction.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Prove a list aggregate invariant structurally.
-- Induct on the data structure rather than a numerical index.
theorem recipe_list_nonnegative_induction (xs : List ℝ) (h : ∀ x ∈ xs, 0 ≤ x) : 0 ≤ xs.sum := by
  induction xs with
  | nil => simp
  | cons a xs ih =>
      -- Split the head hypothesis from the tail invariant.
      have ha : 0 ≤ a := h a (by simp)
      have ht : ∀ x ∈ xs, 0 ≤ x := by
        intro x hx
        exact h x (by simp [hx])
      simpa using add_nonneg ha (ih ht)
