-- Generated from data/guides/continuous-composition.json. Do not edit.
import Mathlib.Topology.Instances.Real.Lemmas
import Mathlib.Topology.MetricSpace.Pseudo.Lemmas
import Mathlib.Tactic

-- Compose two continuous real functions.
-- Identify the outer and inner functions separately.
theorem recipe_continuous_composition (f g : ℝ → ℝ) (hf : Continuous f) (hg : Continuous g) : Continuous (fun x => f (g x)) := by
  -- The order is outer function first, then inner function.
  exact hf.comp hg
