-- Generated from data/guides/induction-generalize.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Keep an auxiliary variable general during induction.
-- Generalize auxiliary parameters that may change in a recursive call.
theorem recipe_induction_generalize (n m : ℕ) : n + m = m + n := by
  -- Generalizing m keeps the induction hypothesis reusable at any m.
  induction n generalizing m with
  | zero => simp
  | succ n ih =>
      simpa only [Nat.succ_add, Nat.add_succ] using congrArg Nat.succ (ih m)
