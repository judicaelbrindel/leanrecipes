-- Generated from data/guides/zmod-polynomial.json. Do not edit.
import Mathlib.Data.ZMod.Basic
import Mathlib.Tactic

-- Normalize a polynomial identity modulo an integer.
-- Move polynomial arithmetic to ZMod m.
theorem recipe_zmod_polynomial (m : ℕ) (x y : ZMod m) : (x + y) ^ 2 = x ^ 2 + 2 * x * y + y ^ 2 := by
  -- ZMod m is a commutative ring, even for a composite modulus.
  ring
