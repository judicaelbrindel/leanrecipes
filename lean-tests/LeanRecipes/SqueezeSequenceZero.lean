-- Generated from data/guides/squeeze-sequence-zero.json. Do not edit.
import Mathlib.Topology.Instances.Real.Lemmas
import Mathlib.Topology.MetricSpace.Pseudo.Lemmas
import Mathlib.Tactic

-- Squeeze a nonnegative sequence to zero.
-- Find a nonnegative lower bound and a convergent upper envelope.
theorem recipe_squeeze_sequence_zero (u v : ℕ → ℝ) (hzero : ∀ n, 0 ≤ u n) (hle : ∀ n, u n ≤ v n) (hv : Filter.Tendsto v Filter.atTop (nhds 0)) : Filter.Tendsto u Filter.atTop (nhds 0) := by
  -- The pointwise bounds connect u to a convergent envelope.
  exact squeeze_zero hzero hle hv
