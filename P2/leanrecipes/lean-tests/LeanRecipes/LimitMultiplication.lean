-- Generated from data/guides/limit-multiplication.json. Do not edit.
import Mathlib.Topology.Instances.Real.Lemmas
import Mathlib.Topology.MetricSpace.Pseudo.Lemmas
import Mathlib.Tactic

-- Combine limits of two real sequences by multiplication.
-- Provide the two convergence statements as analytic input.
theorem recipe_limit_multiplication (u v : ℕ → ℝ) (a b : ℝ) (hu : Filter.Tendsto u Filter.atTop (nhds a)) (hv : Filter.Tendsto v Filter.atTop (nhds b)) : Filter.Tendsto (fun n => u n * v n) Filter.atTop (nhds (a * b)) := by
  -- A product limit uses continuity of multiplication, not linarith.
  exact hu.mul hv
