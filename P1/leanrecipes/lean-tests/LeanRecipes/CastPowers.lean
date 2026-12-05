-- Generated from data/guides/cast-powers.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Normalize a cast through natural powers.
-- Distinguish casting the base from changing the exponent type.
theorem recipe_cast_powers (n k : ℕ) : ((n ^ k : ℕ) : ℝ) = (n : ℝ) ^ k := by
  -- Natural powers use multiplication, which the cast preserves.
  norm_cast
