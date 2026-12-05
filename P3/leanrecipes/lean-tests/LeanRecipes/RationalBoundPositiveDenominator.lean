-- Generated from data/guides/rational-bound-positive-denominator.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic.Linarith

-- A certified reciprocal bound on the half-line x ≥ 0.
theorem reciprocal_quadratic_bound (x : ℝ) (hx : 0 ≤ x) :
    1 / (1 + x) ≤ 1 - x + x ^ 2 := by
  -- Multiplication preserves order only after this sign proof.
  have hd : 0 < 1 + x := by linarith
  apply (div_le_iff₀ hd).2
  -- Supply the cubic nonnegativity certificate explicitly.
  have hcertificate : 0 ≤ x * x ^ 2 := mul_nonneg hx (sq_nonneg x)
  nlinarith [hcertificate]
