-- Generated from data/guides/strong-induction-contract.json. Do not edit.
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.Tactic

-- Structure a proof using all smaller indices.
-- State the local theorem assuming every smaller case.
theorem recipe_strong_induction_contract (P : ℕ → Prop) (step : ∀ n, (∀ m, m < n → P m) → P n) (n : ℕ) : P n := by
  -- step is the mathematical obligation your application must supply.
  exact Nat.strong_induction_on n step
