-- Generated from data/guides/finite-filter-membership.json. Do not edit.
import Mathlib.Data.Finset.Card
import Mathlib.Tactic

-- Unpack membership in a filtered finite set.
-- Make both constraints of a filtered domain explicit.
theorem recipe_finite_filter_membership (s : Finset ℕ) (P : ℕ → Prop) [DecidablePred P] (n : ℕ) : n ∈ s.filter P ↔ n ∈ s ∧ P n := by
  -- Membership carries both the original-domain and predicate conditions.
  exact Finset.mem_filter
