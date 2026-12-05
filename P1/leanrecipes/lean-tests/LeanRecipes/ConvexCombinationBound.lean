-- Generated from data/guides/convex-combination-bound.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Bound a convex combination by a common ceiling.
-- Express the desired bound using weighted gaps to the ceiling.
theorem recipe_convex_combination_bound (x y t M : ℝ) (hx : x ≤ M) (hy : y ≤ M) (ht : 0 ≤ t) (ht₁ : t ≤ 1) : t * x + (1 - t) * y ≤ M := by
  -- Supply weighted nonnegative gaps explicitly.
  have h₁ := mul_nonneg ht (sub_nonneg.mpr hx)
  have h₂ := mul_nonneg (sub_nonneg.mpr ht₁) (sub_nonneg.mpr hy)
  nlinarith
