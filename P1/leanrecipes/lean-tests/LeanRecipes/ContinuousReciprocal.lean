-- Generated from data/guides/continuous-reciprocal.json. Do not edit.
import Mathlib.Topology.Instances.Real.Lemmas
import Mathlib.Topology.MetricSpace.Pseudo.Lemmas
import Mathlib.Tactic

-- Prove continuity of a reciprocal at a nonzero point.
-- Isolate continuity of the denominator and its nonzero value.
theorem recipe_continuous_reciprocal (f : ℝ → ℝ) (x : ℝ) (hf : ContinuousAt f x) (hne : f x ≠ 0) : ContinuousAt (fun y => (f y)⁻¹) x := by
  -- Nonvanishing is required at the point under consideration.
  exact hf.inv₀ hne
