-- Generated from data/guides/limit-uniqueness.json. Do not edit.
import Mathlib.Topology.Instances.Real.Lemmas
import Mathlib.Topology.MetricSpace.Pseudo.Lemmas
import Mathlib.Tactic

-- Identify two claimed limits of one real sequence.
-- Establish both convergence statements for the same sequence and filter.
theorem recipe_limit_uniqueness (u : ℕ → ℝ) (a b : ℝ) (ha : Filter.Tendsto u Filter.atTop (nhds a)) (hb : Filter.Tendsto u Filter.atTop (nhds b)) : a = b := by
  -- The natural atTop filter is nontrivial, and ℝ is Hausdorff.
  exact tendsto_nhds_unique ha hb
