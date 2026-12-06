-- Generated from data/guides/analytic-bound-library-transfer.json. Do not edit.
import Mathlib.Analysis.Complex.Exponential
import Mathlib.Tactic.Linarith

-- Separate the analytic theorem from the application-specific arithmetic.
theorem exponential_lower_bound (x : ℝ) (hx : 3 ≤ x) : 4 ≤ Real.exp x := by
  -- The analytic content comes from Mathlib, not from linarith.
  have hanalytic : x + 1 ≤ Real.exp x := Real.add_one_le_exp x
  -- Combine x ≥ 3 with exp x ≥ x + 1.
  linarith
