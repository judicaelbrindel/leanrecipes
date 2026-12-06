-- Generated from data/guides/finite-set-extensionality.json. Do not edit.
import Mathlib.Data.Finset.Card
import Mathlib.Tactic

-- Prove finite-set equality by membership.
-- Reduce set equality to a pointwise membership equivalence.
theorem recipe_finite_set_extensionality (s t : Finset ℕ) : s ∩ t = t ∩ s := by
  -- ext replaces equality of sets by equality of membership propositions.
  ext x
  simp [and_comm]
