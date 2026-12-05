-- Generated from data/guides/limit-addition.json. Do not edit.
import Mathlib.Topology.Instances.Real.Lemmas
import Mathlib.Topology.MetricSpace.Pseudo.Lemmas
import Mathlib.Tactic

-- Combine two convergent sequences by addition.
-- Keep the source filter consistent across the two limits.
theorem recipe_limit_addition (u v : ℕ → ℝ) (a b : ℝ) (hu : Filter.Tendsto u Filter.atTop (nhds a)) (hv : Filter.Tendsto v Filter.atTop (nhds b)) : Filter.Tendsto (fun n => u n + v n) Filter.atTop (nhds (a + b)) := by
  -- Both limits must use the same source filter.
  exact hu.add hv
