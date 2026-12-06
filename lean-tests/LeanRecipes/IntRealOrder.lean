-- Generated from data/guides/int-real-order.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Transfer a signed integer bound to the reals.
-- Prove the discrete signed estimate before moving to real arithmetic.
theorem recipe_int_real_order (z : ℤ) (h : -3 ≤ z) : (-3 : ℝ) ≤ (z : ℝ) := by
  -- Keep the negative constant and source variable in explicit types.
  exact_mod_cast h
