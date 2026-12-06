-- Generated from data/guides/function-extensionality.json. Do not edit.
import Mathlib.Basic.Real.Basic
import Mathlib.Tactic

-- Prove equality of functions pointwise.
-- Replace function equality by equality at each input.
theorem recipe_function_extensionality (f g : ℝ → ℝ) (h : ∀ x, f x = g x) : f = g := by
  -- Reduce an object-level equality to its value at an arbitrary argument.
  funext x
  exact h x
