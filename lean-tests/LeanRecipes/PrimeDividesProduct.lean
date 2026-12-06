-- Generated from data/guides/prime-divides-product.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Split a prime divisor of a product.
-- Use the prime-divisor property to split a multiplicative obstruction.
theorem recipe_prime_divides_product (p a b : ℕ) (hp : Nat.Prime p) (h : p ∣ a * b) : p ∣ a ∨ p ∣ b := by
  -- Primality is the essential hypothesis for this disjunction.
  exact hp.dvd_mul.mp h
