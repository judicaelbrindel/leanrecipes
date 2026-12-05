-- Generated from data/guides/equivalence-two-directions.json. Do not edit.
import Mathlib.Tactic

-- Organize a characterization as two implications.
-- Separate necessity from sufficiency before composing an equivalence.
theorem recipe_equivalence_two_directions (P Q : Prop) (forward : P → Q) (backward : Q → P) : P ↔ Q := by
  -- Each implication is a separate mathematical obligation.
  constructor
  · exact forward
  · exact backward
