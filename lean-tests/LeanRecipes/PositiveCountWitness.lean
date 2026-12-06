-- Generated from data/guides/positive-count-witness.json. Do not edit.
import Mathlib.Data.Finset.Card
import Mathlib.Tactic

-- Turn finite nonemptiness into a positive count.
-- Provide a concrete member or a nonemptiness proof.
theorem recipe_positive_count_witness (s : Finset ℕ) (h : s.Nonempty) : 0 < s.card := by
  -- A witness rules out the empty finite set.
  exact Finset.card_pos.mpr h
