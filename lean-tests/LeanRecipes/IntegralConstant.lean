-- Generated from data/guides/integral-constant.json. Do not edit.
import Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic
import Mathlib.Analysis.SpecificLimits.Basic
import Mathlib.Tactic

-- Evaluate a constant interval integral.
-- Use the constant-integral theorem instead of numerical quadrature.
theorem recipe_integral_constant (a b c : ℝ) : (∫ _x in a..b, c) = (b - a) * c := by
  -- The interval orientation is encoded by b-a.
  simpa using (intervalIntegral.integral_const c (a := a) (b := b))
