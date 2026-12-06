-- Generated from data/guides/cross-multiply-positive.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Compare two fractions using positive denominators.
-- Prove both denominator signs before cross multiplication.
theorem recipe_cross_multiply_positive (a b c d : ℝ) (hb : 0 < b) (hd : 0 < d) (h : a * d ≤ c * b) : a / b ≤ c / d := by
  -- Positivity justifies preserving the comparison direction.
  exact (div_le_div_iff₀ hb hd).mpr h
