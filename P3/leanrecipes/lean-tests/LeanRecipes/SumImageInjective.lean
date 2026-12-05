-- Generated from data/guides/sum-image-injective.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset

-- Reindex a finite sum along an injective map.
-- Map the index set and compose the summand with the map.
theorem recipe_sum_image_injective (s : Finset ℕ) (e : ℕ → ℕ) (he : Function.Injective e) (f : ℕ → ℝ) : (∑ j ∈ s.image e, f j) = ∑ i ∈ s, f (e i) := by
  -- Injectivity prevents the image Finset from collapsing contributions.
  exact Finset.sum_image (fun a _ b _ h => he h)
