-- Generated from data/guides/finite-type-bijection.json. Do not edit.
import Mathlib.Data.Finset.Card
import Mathlib.Tactic

-- Transfer cardinality through an equivalence.
-- Construct an equivalence between the finite types.
theorem recipe_finite_type_bijection (α β : Type) [Fintype α] [Fintype β] (e : α ≃ β) : Fintype.card α = Fintype.card β := by
  -- Equiv packages both inverse laws, not just a forward map.
  exact Fintype.card_congr e
