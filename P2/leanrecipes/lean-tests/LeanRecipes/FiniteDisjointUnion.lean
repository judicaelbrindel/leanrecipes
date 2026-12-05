-- Generated from data/guides/finite-disjoint-union.json. Do not edit.
import Mathlib.Data.Finset.Card
import Mathlib.Tactic

-- Count a disjoint union.
-- Prove the pieces are disjoint before adding their sizes.
theorem recipe_finite_disjoint_union (s t : Finset ℕ) (h : Disjoint s t) : (s ∪ t).card = s.card + t.card := by
  -- Disjointness prevents double counting.
  exact Finset.card_union_of_disjoint h
