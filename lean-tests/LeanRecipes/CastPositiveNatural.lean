-- Generated from data/guides/cast-positive-natural.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Use positivity of a natural parameter in real arithmetic.
-- Establish positivity in the original discrete domain.
theorem recipe_cast_positive_natural (n : ℕ) (hn : 0 < n) : (0 : ℝ) < (n : ℝ) := by
  -- A nonzero natural parameter becomes a strictly positive real.
  exact_mod_cast hn
