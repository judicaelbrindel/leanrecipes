-- Generated from data/guides/finite-cardinality-monotone.json. Do not edit.
import Mathlib.Data.Finset.Card
import Mathlib.Tactic

-- Bound cardinality by an inclusion.
-- Construct an inclusion between finite sets.
theorem recipe_finite_cardinality_monotone (s t : Finset ℕ) (h : s ⊆ t) : s.card ≤ t.card := by
  -- Membership inclusion is the combinatorial certificate.
  exact Finset.card_le_card h
