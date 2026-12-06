-- Generated from data/guides/nat-int-order.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Transfer a natural inequality to integers.
-- State the destination type explicitly.
theorem recipe_nat_int_order (m n : ℕ) (h : m ≤ n) : (m : ℤ) ≤ (n : ℤ) := by
  -- The natural-to-integer map preserves and reflects this order.
  exact_mod_cast h
