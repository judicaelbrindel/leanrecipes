-- Generated from data/guides/geometric-series-sum.json. Do not edit.
import Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic
import Mathlib.Analysis.SpecificLimits.Basic
import Mathlib.Tactic

-- Evaluate a real geometric series inside its convergence domain.
-- Establish the convergence-domain inequalities for the ratio.
theorem recipe_geometric_series_sum (r : ℝ) (hr₀ : 0 ≤ r) (hr₁ : r < 1) : (∑' n : ℕ, r ^ n) = (1 - r)⁻¹ := by
  -- Convergence is ensured by the explicit ratio constraints.
  exact tsum_geometric_of_lt_one hr₀ hr₁
