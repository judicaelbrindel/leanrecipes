-- Generated from data/guides/strict-linear-bound.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Derive a strict inequality from a strict hypothesis.
-- Preserve the strict hypothesis in the context.
theorem recipe_strict_linear_bound (x y : ℝ) (h₁ : x < y) (h₂ : y ≤ 4) : x < 4 := by
  -- Strictness is inherited from at least one link.
  linarith
