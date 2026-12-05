-- Generated from data/guides/gcd-certificate.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Certify a concrete greatest common divisor.
-- State the exact gcd equality as a proposition.
theorem recipe_gcd_certificate : Nat.gcd 252 198 = 18 := by
  -- Lean checks the arithmetic rather than trusting an external gcd output.
  norm_num
