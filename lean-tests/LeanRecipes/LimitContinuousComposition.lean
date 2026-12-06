-- Generated from data/guides/limit-continuous-composition.json. Do not edit.
import Mathlib.Topology.Instances.Real.Lemmas
import Mathlib.Topology.MetricSpace.Pseudo.Lemmas
import Mathlib.Tactic

-- Pass a sequence limit through a continuous function.
-- Prove convergence of the inner sequence.
theorem recipe_limit_continuous_composition (u : ℕ → ℝ) (f : ℝ → ℝ) (a : ℝ) (hu : Filter.Tendsto u Filter.atTop (nhds a)) (hf : ContinuousAt f a) : Filter.Tendsto (fun n => f (u n)) Filter.atTop (nhds (f a)) := by
  -- Continuity is needed at the limiting value.
  exact hf.tendsto.comp hu
