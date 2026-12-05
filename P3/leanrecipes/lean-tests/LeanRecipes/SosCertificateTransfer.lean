-- Generated from data/guides/sos-certificate-transfer.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Use a proved sum-of-squares identity as a sign certificate.
-- Separate discovery of a sum-of-squares decomposition from its verification.
theorem recipe_sos_certificate_transfer (p a b : ℝ) (hcertificate : p = a ^ 2 + b ^ 2) : 0 ≤ p := by
  -- The hard algebraic identity is an explicit input, not a trusted external string.
  rw [hcertificate]
  exact add_nonneg (sq_nonneg a) (sq_nonneg b)
