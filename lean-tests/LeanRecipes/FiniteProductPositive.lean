-- Generated from data/guides/finite-product-positive.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset

-- Prove positivity of a finite product.
-- Establish positivity at every included index.
theorem recipe_finite_product_positive (s : Finset ℕ) (f : ℕ → ℝ) (h : ∀ i ∈ s, 0 < f i) : 0 < ∏ i ∈ s, f i := by
  -- The empty product is one, consistent with strict positivity.
  exact Finset.prod_pos h
