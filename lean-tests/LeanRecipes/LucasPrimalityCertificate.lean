-- Generated from data/guides/lucas-primality-certificate.json. Do not edit.
import Mathlib.Tactic.Primality

-- Insert the required import at the top of your file.
-- Here 65537 - 1 = 2^16, so the distinct prime-factor list is [2].
theorem certified_prime : Nat.Prime 65537 := by
  -- The witness 3 must satisfy the Lucas modular-order checks.
  primality (cert := .witnesses [
    .lucas { root := 3, primeFactors := [2] }])
