-- Generated from data/guides/contrapositive-structure.json. Do not edit.
import Mathlib.Tactic

-- Transport a proof by contraposition.
-- Assume the source proposition and the negation of the desired conclusion.
theorem recipe_contrapositive_structure (P Q : Prop) (h : ¬ Q → ¬ P) : P → Q := by
  intro hp
  -- Classical contradiction is explicit at the point where it is used.
  by_contra hnq
  exact h hnq hp
