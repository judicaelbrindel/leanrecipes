-- Generated from data/guides/case-split-interface.json. Do not edit.
import Mathlib.Tactic

-- Prove a result by an exhaustive proposition split.
-- Choose a proposition that divides the argument into exhaustive cases.
theorem recipe_case_split_interface (P Q : Prop) (hyes : P → Q) (hno : ¬ P → Q) : Q := by
  -- Both branches must prove the same final proposition.
  by_cases hp : P
  · exact hyes hp
  · exact hno hp
