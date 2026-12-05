-- Generated from data/guides/continuous-addition.json. Do not edit.
import Mathlib.Topology.Instances.Real.Lemmas
import Mathlib.Topology.MetricSpace.Pseudo.Lemmas
import Mathlib.Tactic

-- Assemble continuity of an additive expression.
-- Prove continuity of the component functions.
theorem recipe_continuous_addition (f g : ℝ → ℝ) (hf : Continuous f) (hg : Continuous g) : Continuous (fun x => f x + g x) := by
  -- Global continuity is composed from the two established pieces.
  exact hf.add hg
