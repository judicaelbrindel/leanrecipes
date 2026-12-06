-- Generated from data/guides/inductive-lower-invariant.json. Do not edit.
import Mathlib.Basic.Real.Basic

-- Global guarantee, assuming a separately established local transition bound.
theorem lower_bound_invariant (u : ℕ → ℝ) (L : ℝ)
    (hzero : L ≤ u 0) (hstep : ∀ n, u n ≤ u (n + 1))
    (n : ℕ) : L ≤ u n := by
  -- The induction hypothesis records the invariant at the preceding index.
  induction n with
  | zero => exact hzero
  | succ n ih =>
      -- Compose the invariant with the one-step estimate.
      exact le_trans ih (hstep n)
