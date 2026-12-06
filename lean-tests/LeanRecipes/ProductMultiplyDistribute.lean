-- Generated from data/guides/product-multiply-distribute.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset

-- Split a product of pointwise products.
-- Use commutativity to regroup pointwise factors across a finite product.
theorem recipe_product_multiply_distribute (s : Finset ℕ) (f g : ℕ → ℝ) : (∏ i ∈ s, f i * g i) = (∏ i ∈ s, f i) * ∏ i ∈ s, g i := by
  -- Commutativity allows regrouping all f factors and all g factors.
  exact Finset.prod_mul_distrib
