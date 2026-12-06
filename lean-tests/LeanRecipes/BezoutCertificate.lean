-- Generated from data/guides/bezout-certificate.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Verify an explicit Bezout identity.
-- Separate coefficient discovery from identity verification.
theorem recipe_bezout_certificate : (35 : ℤ) * (-2) + 15 * 5 = 5 := by
  -- Signed integer coefficients must be interpreted in ℤ.
  norm_num
