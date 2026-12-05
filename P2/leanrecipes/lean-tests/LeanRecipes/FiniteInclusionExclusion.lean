-- Generated from data/guides/finite-inclusion-exclusion.json. Do not edit.
import Mathlib.Data.Finset.Card
import Mathlib.Tactic

-- Count a union without assuming disjointness.
-- Use the additive inclusion-exclusion identity so overlap is counted explicitly.
theorem recipe_finite_inclusion_exclusion (s t : Finset ℕ) : (s ∪ t).card + (s ∩ t).card = s.card + t.card := by
  -- The additive form avoids truncated natural subtraction.
  exact Finset.card_union_add_card_inter s t
