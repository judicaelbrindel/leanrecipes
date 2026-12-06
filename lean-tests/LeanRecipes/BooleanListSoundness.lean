-- Generated from data/guides/boolean-list-soundness.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Recover a member property from an all-true Boolean check.
-- Separate the Boolean aggregate from its member-level meaning.
theorem recipe_boolean_list_soundness (xs : List ℕ) (check : ℕ → Bool) (hcheck : xs.all check = true) (n : ℕ) (hn : n ∈ xs) : check n = true := by
  -- The bridge theorem explains what all=true actually certifies.
  exact List.all_eq_true.mp hcheck n hn
