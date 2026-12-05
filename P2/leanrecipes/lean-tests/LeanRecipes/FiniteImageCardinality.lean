-- Generated from data/guides/finite-image-cardinality.json. Do not edit.
import Mathlib.Data.Finset.Card
import Mathlib.Tactic

-- Preserve a finite count under an injective map.
-- Choose a representation map for the counted objects.
theorem recipe_finite_image_cardinality (s : Finset ℕ) (e : ℕ → ℕ) (he : Function.Injective e) : (s.image e).card = s.card := by
  -- The map must not identify two input elements.
  exact Finset.card_image_of_injective s he
