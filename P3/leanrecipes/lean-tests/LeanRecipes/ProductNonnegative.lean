-- Generated from data/guides/product-nonnegative.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Propagate sign information through a product.
-- Prove the sign of each factor independently.
theorem recipe_product_nonnegative (x y : ℝ) (hx : 0 ≤ x) (hy : 0 ≤ y) : 0 ≤ x * y := by
  -- Both sign hypotheses are used explicitly.
  exact mul_nonneg hx hy
