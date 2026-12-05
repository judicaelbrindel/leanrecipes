-- Generated from data/guides/quadratic-sos-bound.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Prove a quadratic bound using a square certificate.
-- Rewrite the gap conceptually as a square.
theorem recipe_quadratic_sos_bound (x y : ℝ) : 2 * x * y ≤ x ^ 2 + y ^ 2 := by
  -- Supply the missing nonlinear sign fact, not just the target polynomial.
  nlinarith [sq_nonneg (x - y)]
