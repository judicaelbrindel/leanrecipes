"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// ../../../tmp/leanrecipes-v030/src/extension.ts
var extension_exports = {};
__export(extension_exports, {
  activate: () => activate,
  deactivate: () => deactivate,
  viewHtml: () => viewHtml
});
module.exports = __toCommonJS(extension_exports);
var vscode = __toESM(require("vscode"));

// ../../../tmp/leanrecipes-v030/generated/catalog.json
var catalog_default = {
  schemaVersion: 1,
  compatibility: {
    lean: "4.36.0",
    mathlib: "fc4f59e577feb1a4956671bc04ac18aaaf8cd842",
    note: "The compilation badge is derived from a matching Lean verification report. The reference environment is Lean 4.36.0 with the exact Mathlib revision shown here; it is not a promise about arbitrary projects or parameter substitutions.",
    compiled: true
  },
  guides: [
    {
      id: "lucas-primality-certificate",
      title: "Verify a Lucas primality certificate",
      domain: "Arithmetic",
      summary: "Certify 65537 using an explicit primitive-root witness and the prime factors of n \u2212 1, rather than trusting an external primality verdict.",
      goals: [
        "verify a primality certificate",
        "certify a large prime",
        "check a Pratt-style Lucas certificate"
      ],
      keywords: [
        "prime",
        "primality",
        "certificate",
        "Lucas",
        "Pratt",
        "factorization",
        "primitive root",
        "number theory",
        "nombre premier",
        "primalit\xE9"
      ],
      prefixes: [
        "lean-lucas-certificate"
      ],
      prerequisites: [
        "A concrete natural number n; this recipe uses the Lucas n \u2212 1 criterion, not every certificate format.",
        "The complete distinct prime-factor list of n \u2212 1 and a suitable root, with recursive witnesses when required.",
        "Mathlib at the pinned revision; the primality tactic may be absent in older projects."
      ],
      strategy: "Separate witness discovery from formal verification. Supply a Lucas witness; Mathlib reconstructs the factorization of n \u2212 1, checks modular-power conditions and builds a proof of Nat.Prime n. The extension itself neither factors n \u2212 1 nor discovers primitive roots.",
      steps: [
        "Obtain the factorization n \u2212 1 and candidate root outside this template. The example has 65536 = 2^16 and root 3.",
        "State Nat.Prime n and pass a .lucas witness to primality. primeFactors lists distinct primes, not pairs (prime, exponent).",
        "Provide additional .lucas witnesses for large factors that cannot be discharged by the tactic\u2019s small-prime base case.",
        "Let Lean check the resulting proof. A probable-prime result or a Fermat congruence alone is not this certificate."
      ],
      imports: [
        "Mathlib.Tactic.Primality"
      ],
      tactics: [
        {
          name: "primality",
          why: "Builds a proof from supplied Lucas witnesses, including factor coverage and modular checks; it is not a general witness-search command."
        }
      ],
      example: "-- Insert the required import at the top of your file.\n-- Here 65537 - 1 = 2^16, so the distinct prime-factor list is [2].\ntheorem certified_prime : Nat.Prime 65537 := by\n  -- The witness 3 must satisfy the Lucas modular-order checks.\n  primality (cert := .witnesses [\n    .lucas { root := 3, primeFactors := [2] }])\n",
      template: "-- Insert the required import at the top of your file.\n-- Here 65537 - 1 = 2^16, so the distinct prime-factor list is [2].\ntheorem ${1:certified_prime} : Nat.Prime ${2:65537} := by\n  -- The witness 3 must satisfy the Lucas modular-order checks.\n  primality (cert := .witnesses [\n    .lucas { root := ${3:3}, primeFactors := [${4:2}] }])\n",
      adaptations: [
        {
          parameter: "1 \xB7 theorem name",
          instruction: "Choose a fresh declaration name or place the template inside a namespace."
        },
        {
          parameter: "2 \xB7 candidate number",
          instruction: "Replace 65537 by the concrete candidate; update the numerical explanatory comment too."
        },
        {
          parameter: "3 \xB7 root",
          instruction: "Supply a root for the new candidate. Changing only the candidate is not enough."
        },
        {
          parameter: "4 \xB7 distinct prime factors",
          instruction: "Replace 2 by a comma-separated list covering n \u2212 1. Add recursive .lucas witness records to the list if required; update the factorization comment."
        }
      ],
      limitations: [
        "This recipe is specifically for Lucas witnesses. ECPP, arbitrary Pocklington files and external certificate parsing are not implemented.",
        "Large examples can require significant elaboration time and memory. No scalability bound is claimed.",
        "Editing the candidate, root or factors can invalidate the certificate; failure is expected for an incorrect witness."
      ],
      related: [
        "finite-computation-certificate",
        "concrete-primality",
        "composite-factor"
      ],
      references: [
        {
          label: "Mathlib primality frontend and syntax",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Tactic/Primality.lean"
        },
        {
          label: "Mathlib Lucas criterion",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/NumberTheory/LucasPrimality.lean"
        }
      ],
      level: "Workflow"
    },
    {
      id: "concrete-primality",
      title: "Prove primality of a concrete small integer",
      domain: "Arithmetic",
      level: "Building block",
      summary: "Use numerical certification for a small closed primality goal. Keep witness-based certification for larger structured certificates.",
      goals: [
        "prove primality of a concrete small integer"
      ],
      keywords: [
        "prime",
        "primality",
        "number premier",
        "arithmetic"
      ],
      prefixes: [
        "lean-concrete-primality"
      ],
      prerequisites: [
        "A concrete natural numeral supported within practical tactic limits."
      ],
      strategy: "Use numerical certification for a small closed primality goal. Keep witness-based certification for larger structured certificates.",
      steps: [
        "Use numerical certification for a small closed primality goal.",
        "Keep witness-based certification for larger structured certificates."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "norm_num",
          why: "Certify closed numerical arithmetic; it does not prove a symbolic generalization."
        }
      ],
      example: "-- Prove primality of a concrete small integer.\n-- Use numerical certification for a small closed primality goal.\ntheorem recipe_concrete_primality : Nat.Prime 101 := by\n  -- Closed numerical primality, not an arbitrary prime search.\n  norm_num\n",
      template: "-- Prove primality of a concrete small integer.\n-- Use numerical certification for a small closed primality goal.\ntheorem ${1:recipe_concrete_primality} : Nat.Prime 101 := by\n  -- Closed numerical primality, not an arbitrary prime search.\n  norm_num\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace 101 by a candidate; expect failure for composites. Use the Lucas guide when an explicit witness is available."
        }
      ],
      limitations: [
        "This does not discover a general family of primes.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "lucas-primality-certificate",
        "composite-factor",
        "divisibility-witness"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "composite-factor",
      title: "Disprove primality using a proper factor",
      domain: "Arithmetic",
      level: "Building block",
      summary: "Give an explicit proper divisor instead of testing every possible divisor. Apply the divisor characterization of a prime to force a contradiction.",
      goals: [
        "disprove primality using a proper factor"
      ],
      keywords: [
        "composite",
        "factor",
        "not prime",
        "arithmetic"
      ],
      prefixes: [
        "lean-composite-factor"
      ],
      prerequisites: [
        "A proved divisor d with 1 < d < n."
      ],
      strategy: "Give an explicit proper divisor instead of testing every possible divisor. Apply the divisor characterization of a prime to force a contradiction.",
      steps: [
        "Give an explicit proper divisor instead of testing every possible divisor.",
        "Apply the divisor characterization of a prime to force a contradiction."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "intro",
          why: "Introduce the quantified variables or hypotheses required by the goal."
        },
        {
          name: "rcases",
          why: "Extract witnesses or split an explicit disjunction."
        },
        {
          name: "omega",
          why: "Solve Presburger arithmetic over naturals/integers, including supported subtraction and remainder constraints."
        }
      ],
      example: "-- Disprove primality using a proper factor.\n-- Give an explicit proper divisor instead of testing every possible divisor.\ntheorem recipe_composite_factor (n d : \u2115) (hd : d \u2223 n) (hsmall : 1 < d) (hproper : d < n) : \xAC Nat.Prime n := by\n  intro hp\n  -- A prime has no divisor strictly between one and itself.\n  rcases (Nat.dvd_prime hp).mp hd with h | h\n  \xB7 omega\n  \xB7 omega\n",
      template: "-- Disprove primality using a proper factor.\n-- Give an explicit proper divisor instead of testing every possible divisor.\ntheorem ${1:recipe_composite_factor} (${2:n} ${3:d} : \u2115) (hd : $3 \u2223 $2) (hsmall : 1 < $3) (hproper : $3 < $2) : \xAC Nat.Prime $2 := by\n  intro hp\n  -- A prime has no divisor strictly between one and itself.\n  rcases (Nat.dvd_prime hp).mp hd with h | h\n  \xB7 omega\n  \xB7 omega\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 n, d",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Produce d and hd for your integer; n and d remain symbolic in this reusable theorem."
        }
      ],
      limitations: [
        "Finding a factor is outside this proof.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "lucas-primality-certificate",
        "concrete-primality",
        "divisibility-witness"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "divisibility-witness",
      title: "Establish divisibility with an explicit quotient",
      domain: "Arithmetic",
      level: "Building block",
      summary: "Construct the quotient witness required by divisibility. Verify the multiplication identity in the orientation Lean expects.",
      goals: [
        "establish divisibility with an explicit quotient"
      ],
      keywords: [
        "divides",
        "quotient",
        "factor",
        "arithmetic"
      ],
      prefixes: [
        "lean-divisibility-witness"
      ],
      prerequisites: [
        "A factorization of the proposed multiple."
      ],
      strategy: "Construct the quotient witness required by divisibility. Verify the multiplication identity in the orientation Lean expects.",
      steps: [
        "Construct the quotient witness required by divisibility.",
        "Verify the multiplication identity in the orientation Lean expects."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Establish divisibility with an explicit quotient.\n-- Construct the quotient witness required by divisibility.\ntheorem recipe_divisibility_witness (a k : \u2115) : a \u2223 a * k := by\n  -- The existential witness is the quotient k.\n  exact \u27E8k, rfl\u27E9\n",
      template: "-- Establish divisibility with an explicit quotient.\n-- Construct the quotient witness required by divisibility.\ntheorem ${1:recipe_divisibility_witness} (${2:a} ${3:k} : \u2115) : $2 \u2223 $2 * $3 := by\n  -- The existential witness is the quotient $3.\n  exact \u27E8$3, rfl\u27E9\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 a, k",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the target expression and prove it equals a times your chosen quotient."
        }
      ],
      limitations: [
        "This is not a divisibility decision procedure.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "lucas-primality-certificate",
        "concrete-primality",
        "composite-factor"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "divisibility-transitivity",
      title: "Chain divisibility through an intermediate integer",
      domain: "Arithmetic",
      level: "Building block",
      summary: "Separate a long divisibility argument into two checked links. Compose the links with dvd_trans.",
      goals: [
        "chain divisibility through an intermediate integer"
      ],
      keywords: [
        "divides",
        "transitivity",
        "integer",
        "arithmetic"
      ],
      prefixes: [
        "lean-divisibility-transitivity"
      ],
      prerequisites: [
        "Two divisibility hypotheses over the same type."
      ],
      strategy: "Separate a long divisibility argument into two checked links. Compose the links with dvd_trans.",
      steps: [
        "Separate a long divisibility argument into two checked links.",
        "Compose the links with dvd_trans."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Chain divisibility through an intermediate integer.\n-- Separate a long divisibility argument into two checked links.\ntheorem recipe_divisibility_transitivity (a b c : \u2124) (hab : a \u2223 b) (hbc : b \u2223 c) : a \u2223 c := by\n  -- Keep the intermediate divisibility statement explicit.\n  exact dvd_trans hab hbc\n",
      template: "-- Chain divisibility through an intermediate integer.\n-- Separate ${2:a} long divisibility argument into two checked links.\ntheorem ${1:recipe_divisibility_transitivity} ($2 ${3:b} ${4:c} : \u2124) (hab : $2 \u2223 $3) (hbc : $3 \u2223 $4) : $2 \u2223 $4 := by\n  -- Keep the intermediate divisibility statement explicit.\n  exact dvd_trans hab hbc\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 a, b, c",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the intermediate value b with the factorization bridge in your argument."
        }
      ],
      limitations: [
        "Mixed natural and integer statements need an explicit cast argument.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "lucas-primality-certificate",
        "concrete-primality",
        "composite-factor"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "modular-remainder",
      title: "Prove a natural-number congruence by remainder arithmetic",
      domain: "Arithmetic",
      level: "Building block",
      summary: "Express the congruence as equality of remainders. Use omega for this linear expression with a fixed modulus.",
      goals: [
        "prove a natural-number congruence by remainder arithmetic"
      ],
      keywords: [
        "modulo",
        "remainder",
        "congruence",
        "arithmetic"
      ],
      prefixes: [
        "lean-modular-remainder"
      ],
      prerequisites: [
        "Natural-number linear arithmetic and a fixed modulus."
      ],
      strategy: "Express the congruence as equality of remainders. Use omega for this linear expression with a fixed modulus.",
      steps: [
        "Express the congruence as equality of remainders.",
        "Use omega for this linear expression with a fixed modulus."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "omega",
          why: "Solve Presburger arithmetic over naturals/integers, including supported subtraction and remainder constraints."
        }
      ],
      example: "-- Prove a natural-number congruence by remainder arithmetic.\n-- Express the congruence as equality of remainders.\ntheorem recipe_modular_remainder (n : \u2115) : (7 * n + 3) % 7 = 3 := by\n  -- The modulus is a positive concrete numeral.\n  omega\n",
      template: "-- Prove a natural-number congruence by remainder arithmetic.\n-- Express the congruence as equality of remainders.\ntheorem ${1:recipe_modular_remainder} (${2:n} : \u2115) : (7 * $2 + 3) % 7 = 3 := by\n  -- The modulus is a positive concrete numeral.\n  omega\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the affine expression and modulus; nonlinear variable products fall outside omega."
        }
      ],
      limitations: [
        "Variable-modulus or nonlinear goals may require separate modular identities.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "lucas-primality-certificate",
        "concrete-primality",
        "composite-factor"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "zmod-polynomial",
      title: "Normalize a polynomial identity modulo an integer",
      domain: "Arithmetic",
      level: "Building block",
      summary: "Move polynomial arithmetic to ZMod m. Use ring to certify the identity without choosing integer representatives.",
      goals: [
        "normalize a polynomial identity modulo an integer"
      ],
      keywords: [
        "modular",
        "congruence",
        "ring",
        "zmod",
        "arithmetic"
      ],
      prefixes: [
        "lean-zmod-polynomial"
      ],
      prerequisites: [
        "A polynomial identity in a commutative modular ring."
      ],
      strategy: "Move polynomial arithmetic to ZMod m. Use ring to certify the identity without choosing integer representatives.",
      steps: [
        "Move polynomial arithmetic to ZMod m.",
        "Use ring to certify the identity without choosing integer representatives."
      ],
      imports: [
        "Mathlib.Data.ZMod.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "ring",
          why: "Normalize commutative polynomial expressions, not arbitrary functions."
        }
      ],
      example: "-- Normalize a polynomial identity modulo an integer.\n-- Move polynomial arithmetic to ZMod m.\ntheorem recipe_zmod_polynomial (m : \u2115) (x y : ZMod m) : (x + y) ^ 2 = x ^ 2 + 2 * x * y + y ^ 2 := by\n  -- ZMod m is a commutative ring, even for a composite modulus.\n  ring\n",
      template: "-- Normalize a polynomial identity modulo an integer.\n-- Move polynomial arithmetic to ZMod ${2:m}.\ntheorem ${1:recipe_zmod_polynomial} ($2 : \u2115) (${3:x} ${4:y} : ZMod $2) : ($3 + $4) ^ 2 = $3 ^ 2 + 2 * $3 * $4 + $4 ^ 2 := by\n  -- ZMod $2 is a commutative ring, even for a composite modulus.\n  ring\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 m, x, y",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Change the polynomial; nonzero elements are not automatically invertible for composite m."
        }
      ],
      limitations: [
        "Field-specific arguments need stronger hypotheses on the modulus.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "lucas-primality-certificate",
        "concrete-primality",
        "composite-factor"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.ZMod.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/ZMod/Basic.lean"
        }
      ]
    },
    {
      id: "even-witness",
      title: "Prove evenness by exposing a doubling witness",
      domain: "Arithmetic",
      level: "Building block",
      summary: "Provide the integer that is doubled. Normalize the resulting multiplication/addition identity.",
      goals: [
        "prove evenness by exposing a doubling witness"
      ],
      keywords: [
        "even",
        "parity",
        "witness",
        "arithmetic"
      ],
      prefixes: [
        "lean-even-witness"
      ],
      prerequisites: [
        "An expression known to be twice an integer."
      ],
      strategy: "Provide the integer that is doubled. Normalize the resulting multiplication/addition identity.",
      steps: [
        "Provide the integer that is doubled.",
        "Normalize the resulting multiplication/addition identity."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "ring",
          why: "Normalize commutative polynomial expressions, not arbitrary functions."
        }
      ],
      example: "-- Prove evenness by exposing a doubling witness.\n-- Provide the integer that is doubled.\ntheorem recipe_even_witness (k : \u2124) : Even (2 * k) := by\n  -- Even is expressed with an additive doubling witness.\n  refine \u27E8k, ?_\u27E9\n  ring\n",
      template: "-- Prove evenness by exposing a doubling witness.\n-- Provide the integer that is doubled.\ntheorem ${1:recipe_even_witness} (${2:k} : \u2124) : Even (2 * $2) := by\n  -- Even is expressed with an additive doubling witness.\n  refine \u27E8$2, ?_\u27E9\n  ring\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 k",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Rewrite your expression as twice an integer before constructing the witness."
        }
      ],
      limitations: [
        "Parity claims about division require additional divisibility facts.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "lucas-primality-certificate",
        "concrete-primality",
        "composite-factor"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "odd-witness",
      title: "Prove oddness with an explicit witness",
      domain: "Arithmetic",
      level: "Building block",
      summary: "Write the odd integer in the form 2k + 1. Supply the witness expected by Odd.",
      goals: [
        "prove oddness with an explicit witness"
      ],
      keywords: [
        "odd",
        "parity",
        "arithmetic"
      ],
      prefixes: [
        "lean-odd-witness"
      ],
      prerequisites: [
        "An integer expression in odd normal form."
      ],
      strategy: "Write the odd integer in the form 2k + 1. Supply the witness expected by Odd.",
      steps: [
        "Write the odd integer in the form 2k + 1.",
        "Supply the witness expected by Odd."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Prove oddness with an explicit witness.\n-- Write the odd integer in the form 2k + 1.\ntheorem recipe_odd_witness (k : \u2124) : Odd (2 * k + 1) := by\n  -- The witness identifies the integer before doubling.\n  exact \u27E8k, rfl\u27E9\n",
      template: "-- Prove oddness with an explicit witness.\n-- Write the odd integer in the form 2k + 1.\ntheorem ${1:recipe_odd_witness} (${2:k} : \u2124) : Odd (2 * $2 + 1) := by\n  -- The witness identifies the integer before doubling.\n  exact \u27E8$2, rfl\u27E9\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 k",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Transform your expression to the required form and prove the identity if not definitional."
        }
      ],
      limitations: [
        "Do not assume rational or real variables are integer parity witnesses.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "lucas-primality-certificate",
        "concrete-primality",
        "composite-factor"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "gcd-certificate",
      title: "Certify a concrete greatest common divisor",
      domain: "Arithmetic",
      level: "Building block",
      summary: "State the exact gcd equality as a proposition. Let numerical normalization certify the concrete calculation.",
      goals: [
        "certify a concrete greatest common divisor"
      ],
      keywords: [
        "gcd",
        "greatest common divisor",
        "euclidean",
        "arithmetic"
      ],
      prefixes: [
        "lean-gcd-certificate"
      ],
      prerequisites: [
        "Concrete natural inputs and a candidate gcd."
      ],
      strategy: "State the exact gcd equality as a proposition. Let numerical normalization certify the concrete calculation.",
      steps: [
        "State the exact gcd equality as a proposition.",
        "Let numerical normalization certify the concrete calculation."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "norm_num",
          why: "Certify closed numerical arithmetic; it does not prove a symbolic generalization."
        }
      ],
      example: "-- Certify a concrete greatest common divisor.\n-- State the exact gcd equality as a proposition.\ntheorem recipe_gcd_certificate : Nat.gcd 252 198 = 18 := by\n  -- Lean checks the arithmetic rather than trusting an external gcd output.\n  norm_num\n",
      template: "-- Certify a concrete greatest common divisor.\n-- State the exact gcd equality as a proposition.\ntheorem ${1:recipe_gcd_certificate} : Nat.gcd 252 198 = 18 := by\n  -- Lean checks the arithmetic rather than trusting an external gcd output.\n  norm_num\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace both inputs and the proposed result; the equality must remain true."
        }
      ],
      limitations: [
        "A numeric example does not prove a symbolic gcd formula.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "lucas-primality-certificate",
        "concrete-primality",
        "composite-factor"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "bezout-certificate",
      title: "Verify an explicit Bezout identity",
      domain: "Arithmetic",
      level: "Building block",
      summary: "Separate coefficient discovery from identity verification. Check the signed linear combination in the integer type.",
      goals: [
        "verify an explicit bezout identity"
      ],
      keywords: [
        "bezout",
        "certificate",
        "integer",
        "linear combination",
        "arithmetic"
      ],
      prefixes: [
        "lean-bezout-certificate"
      ],
      prerequisites: [
        "Concrete integer coefficients obtained by a separate calculation."
      ],
      strategy: "Separate coefficient discovery from identity verification. Check the signed linear combination in the integer type.",
      steps: [
        "Separate coefficient discovery from identity verification.",
        "Check the signed linear combination in the integer type."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "norm_num",
          why: "Certify closed numerical arithmetic; it does not prove a symbolic generalization."
        }
      ],
      example: "-- Verify an explicit Bezout identity.\n-- Separate coefficient discovery from identity verification.\ntheorem recipe_bezout_certificate : (35 : \u2124) * (-2) + 15 * 5 = 5 := by\n  -- Signed integer coefficients must be interpreted in \u2124.\n  norm_num\n",
      template: "-- Verify an explicit Bezout identity.\n-- Separate coefficient discovery from identity verification.\ntheorem ${1:recipe_bezout_certificate} : (35 : \u2124) * (-2) + 15 * 5 = 5 := by\n  -- Signed integer coefficients must be interpreted in \u2124.\n  norm_num\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the four numbers with your coefficients and operands; prove any gcd consequence separately."
        }
      ],
      limitations: [
        "The identity alone is not a complete proof that its right-hand side is the gcd.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "lucas-primality-certificate",
        "concrete-primality",
        "composite-factor"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "prime-divides-product",
      title: "Split a prime divisor of a product",
      domain: "Arithmetic",
      level: "Building block",
      summary: "Use the prime-divisor property to split a multiplicative obstruction. Retain both resulting cases for the rest of the proof.",
      goals: [
        "split a prime divisor of a product"
      ],
      keywords: [
        "prime",
        "euclid",
        "divides product",
        "arithmetic"
      ],
      prefixes: [
        "lean-prime-divides-product"
      ],
      prerequisites: [
        "A proved primality hypothesis and a product divisibility fact."
      ],
      strategy: "Use the prime-divisor property to split a multiplicative obstruction. Retain both resulting cases for the rest of the proof.",
      steps: [
        "Use the prime-divisor property to split a multiplicative obstruction.",
        "Retain both resulting cases for the rest of the proof."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Split a prime divisor of a product.\n-- Use the prime-divisor property to split a multiplicative obstruction.\ntheorem recipe_prime_divides_product (p a b : \u2115) (hp : Nat.Prime p) (h : p \u2223 a * b) : p \u2223 a \u2228 p \u2223 b := by\n  -- Primality is the essential hypothesis for this disjunction.\n  exact hp.dvd_mul.mp h\n",
      template: "-- Split ${3:a} prime divisor of $3 product.\n-- Use the prime-divisor property to split $3 multiplicative obstruction.\ntheorem ${1:recipe_prime_divides_product} (${2:p} $3 ${4:b} : \u2115) (hp : Nat.Prime $2) (h : $2 \u2223 $3 * $4) : $2 \u2223 $3 \u2228 $2 \u2223 $4 := by\n  -- Primality is the essential hypothesis for this disjunction.\n  exact hp.dvd_mul.mp h\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 p, a, b",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Apply the result to your two factors, then handle each branch of the disjunction."
        }
      ],
      limitations: [
        "The claim is false for an arbitrary composite divisor.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "lucas-primality-certificate",
        "concrete-primality",
        "composite-factor"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "finite-computation-certificate",
      title: "Certify a finite computation and reuse it for natural numbers",
      domain: "Certification",
      summary: "Separate a closed finite verification from the theorem that transports its result to an ordinary natural-number input.",
      goals: [
        "certify a finite computation",
        "verify every value in a finite range",
        "turn a finite check into a theorem"
      ],
      keywords: [
        "finite",
        "exhaustive",
        "enumeration",
        "computation",
        "certificate",
        "decide",
        "bounded",
        "range",
        "check"
      ],
      prefixes: [
        "lean-finite-certificate"
      ],
      prerequisites: [
        "A decidable proposition over an explicitly finite domain.",
        "A mathematically justified reduction to that finite domain; enumeration alone proves nothing beyond it."
      ],
      strategy: "Prove a closed theorem over Fin N with kernel-reduced decide. Then write a separate transfer theorem that packages a natural number and its range hypothesis as an element of Fin N. This keeps the computational claim and its scope visible.",
      steps: [
        "State the exact bounded property over Fin 32. The example checks a square bound; replace it by the actual decidable predicate.",
        "Use decide for this small finite domain; no external Boolean result is trusted.",
        "In the public theorem, require n < 32 explicitly and apply the finite result to \u27E8n, hn\u27E9.",
        "For a theorem about all naturals, supply an independent reduction such as a valid periodicity argument. This recipe does not invent that reduction."
      ],
      imports: [
        "Mathlib.Data.Fin.Basic"
      ],
      tactics: [
        {
          name: "decide",
          why: "Constructs a proof by reducing the decidable finite proposition inside Lean; unlike native_decide this recipe does not add native-code evaluation to the trust boundary."
        },
        {
          name: "exact",
          why: "Transports the checked theorem through the explicit range witness."
        }
      ],
      example: "-- A small closed computation, checked by Lean reduction.\ntheorem finite_square_check : \u2200 k : Fin 32, k.val ^ 2 < 1024 := by\n  decide\n\n-- Keep the range assumption visible when returning to natural numbers.\ntheorem square_bound_of_range (n : \u2115) (hn : n < 32) : n ^ 2 < 1024 := by\n  -- The subtype constructor carries the required bound proof.\n  exact finite_square_check \u27E8n, hn\u27E9\n",
      template: "-- A small closed computation, checked by Lean reduction.\ntheorem ${1:finite_square_check} : \u2200 k : Fin ${2:32}, k.val ^ 2 < ${3:1024} := by\n  decide\n\n-- Keep the range assumption visible when returning to natural numbers.\ntheorem ${4:square_bound_of_range} (n : \u2115) (hn : n < $2) : n ^ 2 < $3 := by\n  -- The subtype constructor carries the required bound proof.\n  exact $1 \u27E8n, hn\u27E9\n",
      adaptations: [
        {
          parameter: "1 and 4 \xB7 theorem names",
          instruction: "Choose two fresh declaration names. The transfer theorem automatically refers to the first."
        },
        {
          parameter: "2 \xB7 range size",
          instruction: "Replace 32 by your finite range. Larger ranges can make reduction too slow."
        },
        {
          parameter: "3 \xB7 certified bound",
          instruction: "Replace 1024 by a valid bound; the default property uses k\xB2. To certify a different predicate, change both statements consistently."
        }
      ],
      limitations: [
        "The example is deliberately small to expose the certification architecture; it is not a large-scale computation engine.",
        "A checked finite range must never be presented as a proof for every natural number.",
        "Scaling may require a purpose-built checker and a soundness theorem, rather than a larger decide invocation."
      ],
      related: [
        "lucas-primality-certificate",
        "inductive-lower-invariant",
        "finite-residue-certificate"
      ],
      references: [
        {
          label: "Lean reference: tactics",
          url: "https://lean-lang.org/doc/reference/latest/Tactic-Proofs/Tactic-Reference/"
        }
      ],
      level: "Building block"
    },
    {
      id: "finite-residue-certificate",
      title: "Certify a complete residue table",
      domain: "Certification",
      level: "Building block",
      summary: "State the exhaustive residue classification over Fin m. Reduce the closed decidable proposition inside Lean.",
      goals: [
        "certify a complete residue table"
      ],
      keywords: [
        "finite",
        "residues",
        "table",
        "certificate",
        "certification"
      ],
      prefixes: [
        "lean-finite-residue-certificate"
      ],
      prerequisites: [
        "A small finite modulus and a precisely stated residue predicate."
      ],
      strategy: "State the exhaustive residue classification over Fin m. Reduce the closed decidable proposition inside Lean.",
      steps: [
        "State the exhaustive residue classification over Fin m.",
        "Reduce the closed decidable proposition inside Lean."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "decide",
          why: "Reduce a closed decidable proposition to construct a checked proof."
        }
      ],
      example: "-- Certify a complete residue table.\n-- State the exhaustive residue classification over Fin m.\ntheorem recipe_finite_residue_certificate : \u2200 k : Fin 7, k.val ^ 3 % 7 = 0 \u2228 k.val ^ 3 % 7 = 1 \u2228 k.val ^ 3 % 7 = 6 := by\n  -- Every residue class represented by Fin 7 is checked.\n  decide\n",
      template: "-- Certify a complete residue table.\n-- State the exhaustive residue classification over Fin m.\ntheorem ${1:recipe_finite_residue_certificate} : \u2200 k : Fin 7, k.val ^ 3 % 7 = 0 \u2228 k.val ^ 3 % 7 = 1 \u2228 k.val ^ 3 % 7 = 6 := by\n  -- Every residue class represented by Fin 7 is checked.\n  decide\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Change the modulus or expression and recheck every case; prove modular reduction separately for unbounded inputs."
        }
      ],
      limitations: [
        "The finite table does not by itself establish the statement for every natural input.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "finite-computation-certificate",
        "prime-list-certificate",
        "boolean-list-soundness"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "prime-list-certificate",
      title: "Certify every member of an explicit prime list",
      domain: "Certification",
      level: "Building block",
      summary: "State a universally quantified claim restricted to an explicit list. Let numerical proof construction certify each listed candidate.",
      goals: [
        "certify every member of an explicit prime list"
      ],
      keywords: [
        "prime",
        "list",
        "certificate",
        "finite",
        "certification"
      ],
      prefixes: [
        "lean-prime-list-certificate"
      ],
      prerequisites: [
        "A finite candidate list with decidable numerical predicates."
      ],
      strategy: "State a universally quantified claim restricted to an explicit list. Let numerical proof construction certify each listed candidate.",
      steps: [
        "State a universally quantified claim restricted to an explicit list.",
        "Let numerical proof construction certify each listed candidate."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "norm_num",
          why: "Certify closed numerical arithmetic; it does not prove a symbolic generalization."
        }
      ],
      example: "-- Certify every member of an explicit prime list.\n-- State a universally quantified claim restricted to an explicit list.\ntheorem recipe_prime_list_certificate : \u2200 p \u2208 ([2, 3, 5, 7, 11, 13] : List \u2115), Nat.Prime p := by\n  -- Membership reduces to the explicitly listed candidates.\n  norm_num\n",
      template: "-- Certify every member of an explicit prime list.\n-- State a universally quantified claim restricted to an explicit list.\ntheorem ${1:recipe_prime_list_certificate} : \u2200 p \u2208 ([2, 3, 5, 7, 11, 13] : List \u2115), Nat.Prime p := by\n  -- Membership reduces to the explicitly listed candidates.\n  norm_num\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the list and predicate; this proves soundness of listed entries, not completeness of a prime enumeration."
        }
      ],
      limitations: [
        "An omitted prime does not invalidate this one-way list certificate.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "finite-computation-certificate",
        "finite-residue-certificate",
        "boolean-list-soundness"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "boolean-list-soundness",
      title: "Recover a member property from an all-true Boolean check",
      domain: "Certification",
      level: "Workflow",
      summary: "Separate the Boolean aggregate from its member-level meaning. Apply the soundness equivalence for List.all to a membership witness.",
      goals: [
        "recover a member property from an all-true boolean check"
      ],
      keywords: [
        "boolean",
        "checker",
        "soundness",
        "list",
        "certification"
      ],
      prefixes: [
        "lean-boolean-list-soundness"
      ],
      prerequisites: [
        "A proved aggregate check and a listed input."
      ],
      strategy: "Separate the Boolean aggregate from its member-level meaning. Apply the soundness equivalence for List.all to a membership witness.",
      steps: [
        "Separate the Boolean aggregate from its member-level meaning.",
        "Apply the soundness equivalence for List.all to a membership witness."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Recover a member property from an all-true Boolean check.\n-- Separate the Boolean aggregate from its member-level meaning.\ntheorem recipe_boolean_list_soundness (xs : List \u2115) (check : \u2115 \u2192 Bool) (hcheck : xs.all check = true) (n : \u2115) (hn : n \u2208 xs) : check n = true := by\n  -- The bridge theorem explains what all=true actually certifies.\n  exact List.all_eq_true.mp hcheck n hn\n",
      template: "-- Recover a member property from an all-true Boolean check.\n-- Separate the Boolean aggregate from its member-level meaning.\ntheorem ${1:recipe_boolean_list_soundness} (${2:xs} : List \u2115) (check : \u2115 \u2192 Bool) (hcheck : $2.all check = true) (${3:n} : \u2115) (hn : $3 \u2208 $2) : check $3 = true := by\n  -- The bridge theorem explains what all=true actually certifies.\n  exact List.all_eq_true.mp hcheck $3 hn\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 xs, n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "To obtain a mathematical predicate P n, additionally prove that check n = true implies P n."
        }
      ],
      limitations: [
        "A Boolean success is not automatically a theorem about an unrelated mathematical predicate.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "finite-computation-certificate",
        "finite-residue-certificate",
        "prime-list-certificate"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "bounded-case-enumeration",
      title: "Prove a bounded arithmetic claim by explicit cases",
      domain: "Certification",
      level: "Building block",
      summary: "Supply the finite range before enumerating cases. Prove each resulting closed arithmetic statement.",
      goals: [
        "prove a bounded arithmetic claim by explicit cases"
      ],
      keywords: [
        "finite",
        "enumeration",
        "interval_cases",
        "bounded",
        "certification"
      ],
      prefixes: [
        "lean-bounded-case-enumeration"
      ],
      prerequisites: [
        "A small bounded integer or natural input."
      ],
      strategy: "Supply the finite range before enumerating cases. Prove each resulting closed arithmetic statement.",
      steps: [
        "Supply the finite range before enumerating cases.",
        "Prove each resulting closed arithmetic statement."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "norm_num",
          why: "Certify closed numerical arithmetic; it does not prove a symbolic generalization."
        },
        {
          name: "interval_cases",
          why: "Enumerate the bounded integer/natural cases justified by the context."
        }
      ],
      example: "-- Prove a bounded arithmetic claim by explicit cases.\n-- Supply the finite range before enumerating cases.\ntheorem recipe_bounded_case_enumeration (n : \u2115) (hn : n < 8) : n * (7 - n) \u2264 12 := by\n  -- interval_cases uses the range proof rather than assuming an unbounded search.\n  interval_cases n <;> norm_num\n",
      template: "-- Prove a bounded arithmetic claim by explicit cases.\n-- Supply the finite range before enumerating cases.\ntheorem ${1:recipe_bounded_case_enumeration} (${2:n} : \u2115) (hn : $2 < 8) : $2 * (7 - $2) \u2264 12 := by\n  -- interval_cases uses the range proof rather than assuming an unbounded search.\n  interval_cases $2 <;> norm_num\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Change the range and expression; watch the semantics of natural subtraction."
        }
      ],
      limitations: [
        "Enumeration scales poorly and does not replace a proof of the range restriction.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "finite-computation-certificate",
        "finite-residue-certificate",
        "prime-list-certificate"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "sos-certificate-transfer",
      title: "Use a proved sum-of-squares identity as a sign certificate",
      domain: "Certification",
      level: "Workflow",
      summary: "Separate discovery of a sum-of-squares decomposition from its verification. Rewrite with the proved identity and combine square nonnegativity.",
      goals: [
        "use a proved sum-of-squares identity as a sign certificate"
      ],
      keywords: [
        "sum of squares",
        "certificate",
        "polynomial",
        "nonnegative",
        "certification"
      ],
      prefixes: [
        "lean-sos-certificate-transfer"
      ],
      prerequisites: [
        "A Lean proof of the decomposition identity."
      ],
      strategy: "Separate discovery of a sum-of-squares decomposition from its verification. Rewrite with the proved identity and combine square nonnegativity.",
      steps: [
        "Separate discovery of a sum-of-squares decomposition from its verification.",
        "Rewrite with the proved identity and combine square nonnegativity."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        },
        {
          name: "rw",
          why: "Rewrite by the displayed identity; check that the direction matches the goal."
        }
      ],
      example: "-- Use a proved sum-of-squares identity as a sign certificate.\n-- Separate discovery of a sum-of-squares decomposition from its verification.\ntheorem recipe_sos_certificate_transfer (p a b : \u211D) (hcertificate : p = a ^ 2 + b ^ 2) : 0 \u2264 p := by\n  -- The hard algebraic identity is an explicit input, not a trusted external string.\n  rw [hcertificate]\n  exact add_nonneg (sq_nonneg a) (sq_nonneg b)\n",
      template: "-- Use ${3:a} proved sum-of-squares identity as $3 sign certificate.\n-- Separate discovery of $3 sum-of-squares decomposition from its verification.\ntheorem ${1:recipe_sos_certificate_transfer} (${2:p} $3 ${4:b} : \u211D) (hcertificate : $2 = $3 ^ 2 + $4 ^ 2) : 0 \u2264 $2 := by\n  -- The hard algebraic identity is an explicit input, not $3 trusted external string.\n  rw [hcertificate]\n  exact add_nonneg (sq_nonneg $3) (sq_nonneg $4)\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 p, a, b",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Supply hcertificate using ring or a separate algebraic proof for your polynomial."
        }
      ],
      limitations: [
        "A supplied numeric coefficient list still needs a theorem linking it to the target polynomial.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "finite-computation-certificate",
        "finite-residue-certificate",
        "prime-list-certificate"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "periodic-finite-transfer",
      title: "Lift a finite residue proof through a proved reduction",
      domain: "Certification",
      level: "Workflow",
      summary: "Prove a reduction from arbitrary inputs to residues. Use the modulus positivity to justify the finite-range argument.",
      goals: [
        "lift a finite residue proof through a proved reduction"
      ],
      keywords: [
        "periodic",
        "finite to infinite",
        "residue",
        "reduction",
        "certification"
      ],
      prefixes: [
        "lean-periodic-finite-transfer"
      ],
      prerequisites: [
        "A proved reduction equivalence and a checked theorem for every residue below m."
      ],
      strategy: "Prove a reduction from arbitrary inputs to residues. Use the modulus positivity to justify the finite-range argument.",
      steps: [
        "Prove a reduction from arbitrary inputs to residues.",
        "Use the modulus positivity to justify the finite-range argument."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        },
        {
          name: "apply",
          why: "Reduce the target to the premises of the named result."
        }
      ],
      example: "-- Lift a finite residue proof through a proved reduction.\n-- Prove a reduction from arbitrary inputs to residues.\ntheorem recipe_periodic_finite_transfer (P : \u2115 \u2192 Prop) (m : \u2115) (hm : 0 < m) (hreduce : \u2200 n, P n \u2194 P (n % m)) (hfinite : \u2200 r, r < m \u2192 P r) (n : \u2115) : P n := by\n  -- Reduction is a mathematical obligation; it must not be inferred from a table.\n  apply (hreduce n).mpr\n  exact hfinite (n % m) (Nat.mod_lt n hm)\n",
      template: "-- Lift a finite residue proof through a proved reduction.\n-- Prove a reduction from arbitrary inputs to residues.\ntheorem ${1:recipe_periodic_finite_transfer} (${2:P} : \u2115 \u2192 Prop) (${3:m} : \u2115) (hm : 0 < $3) (hreduce : \u2200 ${4:n}, $2 $4 \u2194 $2 ($4 % $3)) (hfinite : \u2200 r, r < $3 \u2192 $2 r) ($4 : \u2115) : $2 $4 := by\n  -- Reduction is a mathematical obligation; it must not be inferred from a table.\n  apply (hreduce $4).mpr\n  exact hfinite ($4 % $3) (Nat.mod_lt $4 hm)\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 P, m, n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Establish hreduce for the actual predicate; many nonmodular predicates are not periodic."
        }
      ],
      limitations: [
        "Finite observations alone cannot supply the reduction equivalence.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "finite-computation-certificate",
        "finite-residue-certificate",
        "prime-list-certificate"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "derivative-addition",
      title: "Combine explicit derivative witnesses for a sum",
      domain: "Derivatives",
      level: "Building block",
      summary: "Work with HasDerivAt rather than an unqualified deriv expression. Combine the two derivative witnesses.",
      goals: [
        "combine explicit derivative witnesses for a sum"
      ],
      keywords: [
        "derivative",
        "sum",
        "hasderivat",
        "derivatives"
      ],
      prefixes: [
        "lean-derivative-addition"
      ],
      prerequisites: [
        "Derivative proofs for both summands at the same point."
      ],
      strategy: "Work with HasDerivAt rather than an unqualified deriv expression. Combine the two derivative witnesses.",
      steps: [
        "Work with HasDerivAt rather than an unqualified deriv expression.",
        "Combine the two derivative witnesses."
      ],
      imports: [
        "Mathlib.Analysis.Calculus.Deriv.MeanValue",
        "Mathlib.Analysis.SpecialFunctions.ExpDeriv",
        "Mathlib.Analysis.Calculus.Deriv.Pow",
        "Mathlib.Analysis.Calculus.Deriv.Inv",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Combine explicit derivative witnesses for a sum.\n-- Work with HasDerivAt rather than an unqualified deriv expression.\ntheorem recipe_derivative_addition (f g : \u211D \u2192 \u211D) (x a b : \u211D) (hf : HasDerivAt f a x) (hg : HasDerivAt g b x) : HasDerivAt (fun y => f y + g y) (a + b) x := by\n  -- HasDerivAt carries both differentiability and the claimed derivative value.\n  exact hf.add hg\n",
      template: "-- Combine explicit derivative witnesses for a sum.\n-- Work with HasDerivAt rather than an unqualified deriv expression.\ntheorem ${1:recipe_derivative_addition} (${2:f} ${3:g} : \u211D \u2192 \u211D) (${4:x} a b : \u211D) (hf : HasDerivAt $2 a $4) (hg : HasDerivAt $3 b $4) : HasDerivAt (fun y => $2 y + $3 y) (a + b) $4 := by\n  -- HasDerivAt carries both differentiability and the claimed derivative value.\n  exact hf.add hg\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, g, x",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace a and b with expressions supplied by earlier derivative lemmas."
        }
      ],
      limitations: [
        "A bare equality involving deriv does not always establish differentiability.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "derivative-product",
        "derivative-chain",
        "derivative-power"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Analysis.Calculus.Deriv.MeanValue",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Analysis/Calculus/Deriv/MeanValue.lean"
        }
      ]
    },
    {
      id: "derivative-product",
      title: "Apply the product rule with explicit hypotheses",
      domain: "Derivatives",
      level: "Building block",
      summary: "Prove the derivatives of the two factors first. Apply the product rule with its checked derivative expression.",
      goals: [
        "apply the product rule with explicit hypotheses"
      ],
      keywords: [
        "derivative",
        "product rule",
        "derivatives"
      ],
      prefixes: [
        "lean-derivative-product"
      ],
      prerequisites: [
        "Differentiability witnesses for both factors at x."
      ],
      strategy: "Prove the derivatives of the two factors first. Apply the product rule with its checked derivative expression.",
      steps: [
        "Prove the derivatives of the two factors first.",
        "Apply the product rule with its checked derivative expression."
      ],
      imports: [
        "Mathlib.Analysis.Calculus.Deriv.MeanValue",
        "Mathlib.Analysis.SpecialFunctions.ExpDeriv",
        "Mathlib.Analysis.Calculus.Deriv.Pow",
        "Mathlib.Analysis.Calculus.Deriv.Inv",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Apply the product rule with explicit hypotheses.\n-- Prove the derivatives of the two factors first.\ntheorem recipe_derivative_product (f g : \u211D \u2192 \u211D) (x a b : \u211D) (hf : HasDerivAt f a x) (hg : HasDerivAt g b x) : HasDerivAt (fun y => f y * g y) (a * g x + f x * b) x := by\n  -- Both factor derivative witnesses are supplied explicitly.\n  exact hf.mul hg\n",
      template: "-- Apply the product rule with explicit hypotheses.\n-- Prove the derivatives of the two factors first.\ntheorem ${1:recipe_derivative_product} (${2:f} ${3:g} : \u211D \u2192 \u211D) (${4:x} a b : \u211D) (hf : HasDerivAt $2 a $4) (hg : HasDerivAt $3 b $4) : HasDerivAt (fun y => $2 y * $3 y) (a * $3 $4 + $2 $4 * b) $4 := by\n  -- Both factor derivative witnesses are supplied explicitly.\n  exact hf.mul hg\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, g, x",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Normalize commutative rearrangements with ring if your target writes the derivative differently."
        }
      ],
      limitations: [
        "A product rule cannot be applied without the differentiability inputs.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "derivative-addition",
        "derivative-chain",
        "derivative-power"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Analysis.Calculus.Deriv.MeanValue",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Analysis/Calculus/Deriv/MeanValue.lean"
        }
      ]
    },
    {
      id: "derivative-chain",
      title: "Apply the chain rule at the correct intermediate point",
      domain: "Derivatives",
      level: "Workflow",
      summary: "Track the intermediate point in the outer derivative hypothesis. Compose the derivative witnesses at matching points.",
      goals: [
        "apply the chain rule at the correct intermediate point"
      ],
      keywords: [
        "derivative",
        "chain rule",
        "compose",
        "derivatives"
      ],
      prefixes: [
        "lean-derivative-chain"
      ],
      prerequisites: [
        "An inner derivative at x and an outer derivative at g x."
      ],
      strategy: "Track the intermediate point in the outer derivative hypothesis. Compose the derivative witnesses at matching points.",
      steps: [
        "Track the intermediate point in the outer derivative hypothesis.",
        "Compose the derivative witnesses at matching points."
      ],
      imports: [
        "Mathlib.Analysis.Calculus.Deriv.MeanValue",
        "Mathlib.Analysis.SpecialFunctions.ExpDeriv",
        "Mathlib.Analysis.Calculus.Deriv.Pow",
        "Mathlib.Analysis.Calculus.Deriv.Inv",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Apply the chain rule at the correct intermediate point.\n-- Track the intermediate point in the outer derivative hypothesis.\ntheorem recipe_derivative_chain (f g : \u211D \u2192 \u211D) (x a b : \u211D) (hf : HasDerivAt f a (g x)) (hg : HasDerivAt g b x) : HasDerivAt (fun y => f (g y)) (a * b) x := by\n  -- The outer derivative is required at g x, not at x.\n  exact hf.comp x hg\n",
      template: "-- Apply the chain rule at the correct intermediate point.\n-- Track the intermediate point in the outer derivative hypothesis.\ntheorem ${1:recipe_derivative_chain} (${2:f} ${3:g} : \u211D \u2192 \u211D) (${4:x} a b : \u211D) (hf : HasDerivAt $2 a ($3 $4)) (hg : HasDerivAt $3 b $4) : HasDerivAt (fun y => $2 ($3 y)) (a * b) $4 := by\n  -- The outer derivative is required at $3 $4, not at $4.\n  exact hf.comp $4 hg\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, g, x",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For longer compositions, name intermediate functions and apply the rule in stages."
        }
      ],
      limitations: [
        "Using an outer derivative at the wrong point is a genuine mathematical mismatch.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "derivative-addition",
        "derivative-product",
        "derivative-power"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Analysis.Calculus.Deriv.MeanValue",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Analysis/Calculus/Deriv/MeanValue.lean"
        }
      ]
    },
    {
      id: "derivative-power",
      title: "Differentiate a natural power of a real function",
      domain: "Derivatives",
      level: "Building block",
      summary: "Use the natural-power differentiation theorem on a derivative witness. Preserve the exact multiplication and exponent conventions.",
      goals: [
        "differentiate a natural power of a real function"
      ],
      keywords: [
        "derivative",
        "power",
        "polynomial",
        "derivatives"
      ],
      prefixes: [
        "lean-derivative-power"
      ],
      prerequisites: [
        "A natural exponent and a HasDerivAt witness."
      ],
      strategy: "Use the natural-power differentiation theorem on a derivative witness. Preserve the exact multiplication and exponent conventions.",
      steps: [
        "Use the natural-power differentiation theorem on a derivative witness.",
        "Preserve the exact multiplication and exponent conventions."
      ],
      imports: [
        "Mathlib.Analysis.Calculus.Deriv.MeanValue",
        "Mathlib.Analysis.SpecialFunctions.ExpDeriv",
        "Mathlib.Analysis.Calculus.Deriv.Pow",
        "Mathlib.Analysis.Calculus.Deriv.Inv",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Differentiate a natural power of a real function.\n-- Use the natural-power differentiation theorem on a derivative witness.\ntheorem recipe_derivative_power (f : \u211D \u2192 \u211D) (x a : \u211D) (n : \u2115) (hf : HasDerivAt f a x) : HasDerivAt (fun y => f y ^ n) ((n : \u211D) * f x ^ (n - 1) * a) x := by\n  -- The exponent is natural; n-1 is natural subtraction.\n  exact hf.pow n\n",
      template: "-- Differentiate a natural power of a real function.\n-- Use the natural-power differentiation theorem on a derivative witness.\ntheorem ${1:recipe_derivative_power} (${2:f} : \u211D \u2192 \u211D) (${3:x} a : \u211D) (${4:n} : \u2115) (hf : HasDerivAt $2 a $3) : HasDerivAt (fun y => $2 y ^ $4) (($4 : \u211D) * $2 $3 ^ ($4 - 1) * a) $3 := by\n  -- The exponent is natural; $4-1 is natural subtraction.\n  exact hf.pow $4\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, x, n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Real-valued variable exponents require a different theorem and domain conditions."
        }
      ],
      limitations: [
        "The formula is interpreted with natural subtraction at n=0.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "derivative-addition",
        "derivative-product",
        "derivative-chain"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Analysis.Calculus.Deriv.MeanValue",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Analysis/Calculus/Deriv/MeanValue.lean"
        }
      ]
    },
    {
      id: "derivative-exponential",
      title: "Differentiate an exponential composition",
      domain: "Derivatives",
      level: "Building block",
      summary: "Provide the derivative of the inner real function. Use the exponential derivative theorem through the HasDerivAt API.",
      goals: [
        "differentiate an exponential composition"
      ],
      keywords: [
        "derivative",
        "exponential",
        "exp",
        "derivatives"
      ],
      prefixes: [
        "lean-derivative-exponential"
      ],
      prerequisites: [
        "A derivative proof for the inner expression."
      ],
      strategy: "Provide the derivative of the inner real function. Use the exponential derivative theorem through the HasDerivAt API.",
      steps: [
        "Provide the derivative of the inner real function.",
        "Use the exponential derivative theorem through the HasDerivAt API."
      ],
      imports: [
        "Mathlib.Analysis.Calculus.Deriv.MeanValue",
        "Mathlib.Analysis.SpecialFunctions.ExpDeriv",
        "Mathlib.Analysis.Calculus.Deriv.Pow",
        "Mathlib.Analysis.Calculus.Deriv.Inv",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Differentiate an exponential composition.\n-- Provide the derivative of the inner real function.\ntheorem recipe_derivative_exponential (f : \u211D \u2192 \u211D) (x a : \u211D) (hf : HasDerivAt f a x) : HasDerivAt (fun y => Real.exp (f y)) (Real.exp (f x) * a) x := by\n  -- The analytic exp derivative theorem is composed with hf.\n  exact hf.exp\n",
      template: "-- Differentiate an exponential composition.\n-- Provide the derivative of the inner real function.\ntheorem ${1:recipe_derivative_exponential} (${2:f} : \u211D \u2192 \u211D) (${3:x} a : \u211D) (hf : HasDerivAt $2 a $3) : HasDerivAt (fun y => Real.exp ($2 y)) (Real.exp ($2 $3) * a) $3 := by\n  -- The analytic exp derivative theorem is composed with hf.\n  exact hf.exp\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, x",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "If your formula uses a different factor order, normalize the commutative product."
        }
      ],
      limitations: [
        "This is a real exponential recipe, not complex or real-power differentiation.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "derivative-addition",
        "derivative-product",
        "derivative-chain"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Analysis.Calculus.Deriv.MeanValue",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Analysis/Calculus/Deriv/MeanValue.lean"
        }
      ]
    },
    {
      id: "derivative-implies-continuity",
      title: "Recover continuity from a derivative witness",
      domain: "Derivatives",
      level: "Building block",
      summary: "Reuse the stronger derivative statement rather than proving continuity again. Extract its continuity consequence at the same point.",
      goals: [
        "recover continuity from a derivative witness"
      ],
      keywords: [
        "derivative",
        "continuity",
        "regularity",
        "derivatives"
      ],
      prefixes: [
        "lean-derivative-implies-continuity"
      ],
      prerequisites: [
        "A valid HasDerivAt witness."
      ],
      strategy: "Reuse the stronger derivative statement rather than proving continuity again. Extract its continuity consequence at the same point.",
      steps: [
        "Reuse the stronger derivative statement rather than proving continuity again.",
        "Extract its continuity consequence at the same point."
      ],
      imports: [
        "Mathlib.Analysis.Calculus.Deriv.MeanValue",
        "Mathlib.Analysis.SpecialFunctions.ExpDeriv",
        "Mathlib.Analysis.Calculus.Deriv.Pow",
        "Mathlib.Analysis.Calculus.Deriv.Inv",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Recover continuity from a derivative witness.\n-- Reuse the stronger derivative statement rather than proving continuity again.\ntheorem recipe_derivative_implies_continuity (f : \u211D \u2192 \u211D) (x a : \u211D) (hf : HasDerivAt f a x) : ContinuousAt f x := by\n  -- No separate epsilon-delta continuity proof is needed.\n  exact hf.continuousAt\n",
      template: "-- Recover continuity from a derivative witness.\n-- Reuse the stronger derivative statement rather than proving continuity again.\ntheorem ${1:recipe_derivative_implies_continuity} (${2:f} : \u211D \u2192 \u211D) (${3:x} a : \u211D) (hf : HasDerivAt $2 a $3) : ContinuousAt $2 $3 := by\n  -- No separate epsilon-delta continuity proof is needed.\n  exact hf.continuousAt\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, x",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Use the within-set version for derivatives defined only on a restricted domain."
        }
      ],
      limitations: [
        "A derivative value declared without differentiability is not this witness.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "derivative-addition",
        "derivative-product",
        "derivative-chain"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Analysis.Calculus.Deriv.MeanValue",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Analysis/Calculus/Deriv/MeanValue.lean"
        }
      ]
    },
    {
      id: "derivative-reciprocal",
      title: "Differentiate an inverse with a nonzero denominator",
      domain: "Derivatives",
      level: "Building block",
      summary: "Prove the inner derivative and nonvanishing separately. Apply the inverse derivative theorem.",
      goals: [
        "differentiate an inverse with a nonzero denominator"
      ],
      keywords: [
        "derivative",
        "inverse",
        "reciprocal",
        "quotient",
        "derivatives"
      ],
      prefixes: [
        "lean-derivative-reciprocal"
      ],
      prerequisites: [
        "A derivative witness and a nonzero value at x."
      ],
      strategy: "Prove the inner derivative and nonvanishing separately. Apply the inverse derivative theorem.",
      steps: [
        "Prove the inner derivative and nonvanishing separately.",
        "Apply the inverse derivative theorem."
      ],
      imports: [
        "Mathlib.Analysis.Calculus.Deriv.MeanValue",
        "Mathlib.Analysis.SpecialFunctions.ExpDeriv",
        "Mathlib.Analysis.Calculus.Deriv.Pow",
        "Mathlib.Analysis.Calculus.Deriv.Inv",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Differentiate an inverse with a nonzero denominator.\n-- Prove the inner derivative and nonvanishing separately.\ntheorem recipe_derivative_reciprocal (f : \u211D \u2192 \u211D) (x a : \u211D) (hf : HasDerivAt f a x) (hne : f x \u2260 0) : HasDerivAt (fun y => (f y)\u207B\xB9) (-a / f x ^ 2) x := by\n  -- Inversion requires nonvanishing at the differentiation point.\n  exact hf.inv hne\n",
      template: "-- Differentiate an inverse with a nonzero denominator.\n-- Prove the inner derivative and nonvanishing separately.\ntheorem ${1:recipe_derivative_reciprocal} (${2:f} : \u211D \u2192 \u211D) (${3:x} a : \u211D) (hf : HasDerivAt $2 a $3) (hne : $2 $3 \u2260 0) : HasDerivAt (fun y => ($2 y)\u207B\xB9) (-a / $2 $3 ^ 2) $3 := by\n  -- Inversion requires nonvanishing at the differentiation point.\n  exact hf.inv hne\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, x",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For a quotient, combine the inverse and product rules or use the quotient API."
        }
      ],
      limitations: [
        "No differentiability claim is made at poles.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "derivative-addition",
        "derivative-product",
        "derivative-chain"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Analysis.Calculus.Deriv.MeanValue",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Analysis/Calculus/Deriv/MeanValue.lean"
        }
      ]
    },
    {
      id: "derivative-monotonicity",
      title: "Deduce monotonicity from a nonnegative derivative",
      domain: "Derivatives",
      level: "Workflow",
      summary: "Separate differentiability from the sign estimate for the derivative. Use the real mean-value-theorem consequence to obtain monotonicity.",
      goals: [
        "deduce monotonicity from a nonnegative derivative"
      ],
      keywords: [
        "derivative",
        "monotone",
        "mean value",
        "derivatives"
      ],
      prefixes: [
        "lean-derivative-monotonicity"
      ],
      prerequisites: [
        "Global real differentiability and pointwise derivative nonnegativity."
      ],
      strategy: "Separate differentiability from the sign estimate for the derivative. Use the real mean-value-theorem consequence to obtain monotonicity.",
      steps: [
        "Separate differentiability from the sign estimate for the derivative.",
        "Use the real mean-value-theorem consequence to obtain monotonicity."
      ],
      imports: [
        "Mathlib.Analysis.Calculus.Deriv.MeanValue",
        "Mathlib.Analysis.SpecialFunctions.ExpDeriv",
        "Mathlib.Analysis.Calculus.Deriv.Pow",
        "Mathlib.Analysis.Calculus.Deriv.Inv",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Deduce monotonicity from a nonnegative derivative.\n-- Separate differentiability from the sign estimate for the derivative.\ntheorem recipe_derivative_monotonicity (f : \u211D \u2192 \u211D) (hf : Differentiable \u211D f) (hderiv : \u2200 x, 0 \u2264 deriv f x) : Monotone f := by\n  -- Global differentiability is an explicit hypothesis, not a side effect of deriv notation.\n  exact monotone_of_deriv_nonneg hf hderiv\n",
      template: "-- Deduce monotonicity from a nonnegative derivative.\n-- Separate differentiability from the sign estimate for the derivative.\ntheorem ${1:recipe_derivative_monotonicity} (${2:f} : \u211D \u2192 \u211D) (hf : Differentiable \u211D $2) (hderiv : \u2200 x, 0 \u2264 deriv $2 x) : Monotone $2 := by\n  -- Global differentiability is an explicit hypothesis, not a side effect of deriv notation.\n  exact monotone_of_deriv_nonneg hf hderiv\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For an interval, use the restricted-domain theorem and discharge its domain assumptions."
        }
      ],
      limitations: [
        "A sign claim about deriv alone is not enough without regularity hypotheses.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "derivative-addition",
        "derivative-product",
        "derivative-chain"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Analysis.Calculus.Deriv.MeanValue",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Analysis/Calculus/Deriv/MeanValue.lean"
        }
      ]
    },
    {
      id: "finite-cardinality-monotone",
      title: "Bound cardinality by an inclusion",
      domain: "Finite sets",
      level: "Building block",
      summary: "Construct an inclusion between finite sets. Convert it into the corresponding cardinality inequality.",
      goals: [
        "bound cardinality by an inclusion"
      ],
      keywords: [
        "cardinality",
        "subset",
        "count",
        "finite sets"
      ],
      prefixes: [
        "lean-finite-cardinality-monotone"
      ],
      prerequisites: [
        "A subset proof for two Finsets."
      ],
      strategy: "Construct an inclusion between finite sets. Convert it into the corresponding cardinality inequality.",
      steps: [
        "Construct an inclusion between finite sets.",
        "Convert it into the corresponding cardinality inequality."
      ],
      imports: [
        "Mathlib.Data.Finset.Card",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Bound cardinality by an inclusion.\n-- Construct an inclusion between finite sets.\ntheorem recipe_finite_cardinality_monotone (s t : Finset \u2115) (h : s \u2286 t) : s.card \u2264 t.card := by\n  -- Membership inclusion is the combinatorial certificate.\n  exact Finset.card_le_card h\n",
      template: "-- Bound cardinality by an inclusion.\n-- Construct an inclusion between finite sets.\ntheorem ${1:recipe_finite_cardinality_monotone} (${2:s} ${3:t} : Finset \u2115) (h : $2 \u2286 $3) : $2.card \u2264 $3.card := by\n  -- Membership inclusion is the combinatorial certificate.\n  exact Finset.card_le_card h\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, t",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Build h from your membership conditions before comparing counts."
        }
      ],
      limitations: [
        "Equal counts alone do not imply one set includes the other.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "finite-disjoint-union",
        "finite-image-cardinality",
        "finite-type-bijection"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Finset.Card",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Finset/Card.lean"
        }
      ]
    },
    {
      id: "finite-disjoint-union",
      title: "Count a disjoint union",
      domain: "Finite sets",
      level: "Building block",
      summary: "Prove the pieces are disjoint before adding their sizes. Apply the disjoint-union cardinality identity.",
      goals: [
        "count a disjoint union"
      ],
      keywords: [
        "disjoint",
        "union",
        "count",
        "finite sets"
      ],
      prefixes: [
        "lean-finite-disjoint-union"
      ],
      prerequisites: [
        "A disjointness proof between the two finite pieces."
      ],
      strategy: "Prove the pieces are disjoint before adding their sizes. Apply the disjoint-union cardinality identity.",
      steps: [
        "Prove the pieces are disjoint before adding their sizes.",
        "Apply the disjoint-union cardinality identity."
      ],
      imports: [
        "Mathlib.Data.Finset.Card",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Count a disjoint union.\n-- Prove the pieces are disjoint before adding their sizes.\ntheorem recipe_finite_disjoint_union (s t : Finset \u2115) (h : Disjoint s t) : (s \u222A t).card = s.card + t.card := by\n  -- Disjointness prevents double counting.\n  exact Finset.card_union_of_disjoint h\n",
      template: "-- Count a disjoint union.\n-- Prove the pieces are disjoint before adding their sizes.\ntheorem ${1:recipe_finite_disjoint_union} (${2:s} ${3:t} : Finset \u2115) (h : Disjoint $2 $3) : ($2 \u222A $3).card = $2.card + $3.card := by\n  -- Disjointness prevents double counting.\n  exact Finset.card_union_of_disjoint h\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, t",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For overlapping pieces use inclusion-exclusion instead."
        }
      ],
      limitations: [
        "Dropping disjointness makes the equality false.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "finite-cardinality-monotone",
        "finite-image-cardinality",
        "finite-type-bijection"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Finset.Card",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Finset/Card.lean"
        }
      ]
    },
    {
      id: "finite-image-cardinality",
      title: "Preserve a finite count under an injective map",
      domain: "Finite sets",
      level: "Building block",
      summary: "Choose a representation map for the counted objects. Prove injectivity and transport the finite cardinality.",
      goals: [
        "preserve a finite count under an injective map"
      ],
      keywords: [
        "image",
        "injective",
        "count",
        "cardinality",
        "finite sets"
      ],
      prefixes: [
        "lean-finite-image-cardinality"
      ],
      prerequisites: [
        "A globally injective map in this version of the template."
      ],
      strategy: "Choose a representation map for the counted objects. Prove injectivity and transport the finite cardinality.",
      steps: [
        "Choose a representation map for the counted objects.",
        "Prove injectivity and transport the finite cardinality."
      ],
      imports: [
        "Mathlib.Data.Finset.Card",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Preserve a finite count under an injective map.\n-- Choose a representation map for the counted objects.\ntheorem recipe_finite_image_cardinality (s : Finset \u2115) (e : \u2115 \u2192 \u2115) (he : Function.Injective e) : (s.image e).card = s.card := by\n  -- The map must not identify two input elements.\n  exact Finset.card_image_of_injective s he\n",
      template: "-- Preserve a finite count under an injective map.\n-- Choose a representation map for the counted objects.\ntheorem ${1:recipe_finite_image_cardinality} (${2:s} : Finset \u2115) (${3:e} : \u2115 \u2192 \u2115) (he : Function.Injective $3) : ($2.image $3).card = $2.card := by\n  -- The map must not identify two input elements.\n  exact Finset.card_image_of_injective $2 he\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, e",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Restricted injectivity can be used with the corresponding library variant."
        }
      ],
      limitations: [
        "Without injectivity an image can have a smaller count.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "finite-cardinality-monotone",
        "finite-disjoint-union",
        "finite-type-bijection"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Finset.Card",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Finset/Card.lean"
        }
      ]
    },
    {
      id: "finite-type-bijection",
      title: "Transfer cardinality through an equivalence",
      domain: "Finite sets",
      level: "Workflow",
      summary: "Construct an equivalence between the finite types. Transfer the count through its checked inverse laws.",
      goals: [
        "transfer cardinality through an equivalence"
      ],
      keywords: [
        "bijection",
        "equivalence",
        "finite type",
        "count",
        "finite sets"
      ],
      prefixes: [
        "lean-finite-type-bijection"
      ],
      prerequisites: [
        "Finite type instances and an equivalence."
      ],
      strategy: "Construct an equivalence between the finite types. Transfer the count through its checked inverse laws.",
      steps: [
        "Construct an equivalence between the finite types.",
        "Transfer the count through its checked inverse laws."
      ],
      imports: [
        "Mathlib.Data.Finset.Card",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Transfer cardinality through an equivalence.\n-- Construct an equivalence between the finite types.\ntheorem recipe_finite_type_bijection (\u03B1 \u03B2 : Type) [Fintype \u03B1] [Fintype \u03B2] (e : \u03B1 \u2243 \u03B2) : Fintype.card \u03B1 = Fintype.card \u03B2 := by\n  -- Equiv packages both inverse laws, not just a forward map.\n  exact Fintype.card_congr e\n",
      template: "-- Transfer cardinality through an equivalence.\n-- Construct an equivalence between the finite types.\ntheorem ${1:recipe_finite_type_bijection} (\u03B1 \u03B2 : Type) [Fintype \u03B1] [Fintype \u03B2] (${2:e} : \u03B1 \u2243 \u03B2) : Fintype.card \u03B1 = Fintype.card \u03B2 := by\n  -- Equiv packages both inverse laws, not just a forward map.\n  exact Fintype.card_congr $2\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 e",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Build toFun, invFun and both inverse proofs for the application."
        }
      ],
      limitations: [
        "A proposed inverse without proofs is not an equivalence.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "finite-cardinality-monotone",
        "finite-disjoint-union",
        "finite-image-cardinality"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Finset.Card",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Finset/Card.lean"
        }
      ]
    },
    {
      id: "finite-set-extensionality",
      title: "Prove finite-set equality by membership",
      domain: "Finite sets",
      level: "Building block",
      summary: "Reduce set equality to a pointwise membership equivalence. Normalize the logical conditions defining each side.",
      goals: [
        "prove finite-set equality by membership"
      ],
      keywords: [
        "set equality",
        "extensionality",
        "intersection",
        "finite sets"
      ],
      prefixes: [
        "lean-finite-set-extensionality"
      ],
      prerequisites: [
        "Finite sets with decidable equality."
      ],
      strategy: "Reduce set equality to a pointwise membership equivalence. Normalize the logical conditions defining each side.",
      steps: [
        "Reduce set equality to a pointwise membership equivalence.",
        "Normalize the logical conditions defining each side."
      ],
      imports: [
        "Mathlib.Data.Finset.Card",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "simp",
          why: "Normalize using the explicitly named definitions and standard simplification rules."
        },
        {
          name: "ext",
          why: "Reduce equality to the appropriate extensionality obligations."
        }
      ],
      example: "-- Prove finite-set equality by membership.\n-- Reduce set equality to a pointwise membership equivalence.\ntheorem recipe_finite_set_extensionality (s t : Finset \u2115) : s \u2229 t = t \u2229 s := by\n  -- ext replaces equality of sets by equality of membership propositions.\n  ext x\n  simp [and_comm]\n",
      template: "-- Prove finite-set equality by membership.\n-- Reduce set equality to a pointwise membership equivalence.\ntheorem ${1:recipe_finite_set_extensionality} (${2:s} ${3:t} : Finset \u2115) : $2 \u2229 $3 = $3 \u2229 $2 := by\n  -- ext replaces equality of sets by equality of membership propositions.\n  ext x\n  simp [and_comm]\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, t",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For more complicated sets, prove the two membership implications explicitly."
        }
      ],
      limitations: [
        "Equality of enumerations as lists is a different notion.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "finite-cardinality-monotone",
        "finite-disjoint-union",
        "finite-image-cardinality"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Finset.Card",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Finset/Card.lean"
        }
      ]
    },
    {
      id: "finite-inclusion-exclusion",
      title: "Count a union without assuming disjointness",
      domain: "Finite sets",
      level: "Building block",
      summary: "Use the additive inclusion-exclusion identity so overlap is counted explicitly. Avoid subtraction until its natural-number side conditions are clear.",
      goals: [
        "count a union without assuming disjointness"
      ],
      keywords: [
        "inclusion exclusion",
        "union",
        "intersection",
        "count",
        "finite sets"
      ],
      prefixes: [
        "lean-finite-inclusion-exclusion"
      ],
      prerequisites: [
        "Two finite sets, with no disjointness assumption."
      ],
      strategy: "Use the additive inclusion-exclusion identity so overlap is counted explicitly. Avoid subtraction until its natural-number side conditions are clear.",
      steps: [
        "Use the additive inclusion-exclusion identity so overlap is counted explicitly.",
        "Avoid subtraction until its natural-number side conditions are clear."
      ],
      imports: [
        "Mathlib.Data.Finset.Card",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Count a union without assuming disjointness.\n-- Use the additive inclusion-exclusion identity so overlap is counted explicitly.\ntheorem recipe_finite_inclusion_exclusion (s t : Finset \u2115) : (s \u222A t).card + (s \u2229 t).card = s.card + t.card := by\n  -- The additive form avoids truncated natural subtraction.\n  exact Finset.card_union_add_card_inter s t\n",
      template: "-- Count a union without assuming disjointness.\n-- Use the additive inclusion-exclusion identity so overlap is counted explicitly.\ntheorem ${1:recipe_finite_inclusion_exclusion} (${2:s} ${3:t} : Finset \u2115) : ($2 \u222A $3).card + ($2 \u2229 $3).card = $2.card + $3.card := by\n  -- The additive form avoids truncated natural subtraction.\n  exact Finset.card_union_add_card_inter $2 $3\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, t",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Estimate the intersection term to obtain a bound for the union."
        }
      ],
      limitations: [
        "Natural subtraction versions need additional order bookkeeping.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "finite-cardinality-monotone",
        "finite-disjoint-union",
        "finite-image-cardinality"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Finset.Card",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Finset/Card.lean"
        }
      ]
    },
    {
      id: "finite-filter-membership",
      title: "Unpack membership in a filtered finite set",
      domain: "Finite sets",
      level: "Building block",
      summary: "Make both constraints of a filtered domain explicit. Use the membership equivalence to build or extract witnesses.",
      goals: [
        "unpack membership in a filtered finite set"
      ],
      keywords: [
        "filter",
        "predicate",
        "membership",
        "finite sets"
      ],
      prefixes: [
        "lean-finite-filter-membership"
      ],
      prerequisites: [
        "A decidable predicate on the finite domain."
      ],
      strategy: "Make both constraints of a filtered domain explicit. Use the membership equivalence to build or extract witnesses.",
      steps: [
        "Make both constraints of a filtered domain explicit.",
        "Use the membership equivalence to build or extract witnesses."
      ],
      imports: [
        "Mathlib.Data.Finset.Card",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Unpack membership in a filtered finite set.\n-- Make both constraints of a filtered domain explicit.\ntheorem recipe_finite_filter_membership (s : Finset \u2115) (P : \u2115 \u2192 Prop) [DecidablePred P] (n : \u2115) : n \u2208 s.filter P \u2194 n \u2208 s \u2227 P n := by\n  -- Membership carries both the original-domain and predicate conditions.\n  exact Finset.mem_filter\n",
      template: "-- Unpack membership in a filtered finite set.\n-- Make both constraints of a filtered domain explicit.\ntheorem ${1:recipe_finite_filter_membership} (${2:s} : Finset \u2115) (${3:P} : \u2115 \u2192 Prop) [DecidablePred $3] (${4:n} : \u2115) : $4 \u2208 $2.filter $3 \u2194 $4 \u2208 $2 \u2227 $3 $4 := by\n  -- Membership carries both the original-domain and predicate conditions.\n  exact Finset.mem_filter\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, P, n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace P with the property defining the objects being counted."
        }
      ],
      limitations: [
        "A predicate need not be computationally useful merely because a classical decision instance exists.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "finite-cardinality-monotone",
        "finite-disjoint-union",
        "finite-image-cardinality"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Finset.Card",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Finset/Card.lean"
        }
      ]
    },
    {
      id: "positive-count-witness",
      title: "Turn finite nonemptiness into a positive count",
      domain: "Finite sets",
      level: "Building block",
      summary: "Provide a concrete member or a nonemptiness proof. Convert existence into a positive cardinality estimate.",
      goals: [
        "turn finite nonemptiness into a positive count"
      ],
      keywords: [
        "nonempty",
        "exists",
        "positive cardinality",
        "finite sets"
      ],
      prefixes: [
        "lean-positive-count-witness"
      ],
      prerequisites: [
        "Nonemptiness of the finite set."
      ],
      strategy: "Provide a concrete member or a nonemptiness proof. Convert existence into a positive cardinality estimate.",
      steps: [
        "Provide a concrete member or a nonemptiness proof.",
        "Convert existence into a positive cardinality estimate."
      ],
      imports: [
        "Mathlib.Data.Finset.Card",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Turn finite nonemptiness into a positive count.\n-- Provide a concrete member or a nonemptiness proof.\ntheorem recipe_positive_count_witness (s : Finset \u2115) (h : s.Nonempty) : 0 < s.card := by\n  -- A witness rules out the empty finite set.\n  exact Finset.card_pos.mpr h\n",
      template: "-- Turn finite nonemptiness into a positive count.\n-- Provide a concrete member or a nonemptiness proof.\ntheorem ${1:recipe_positive_count_witness} (${2:s} : Finset \u2115) (h : $2.Nonempty) : 0 < $2.card := by\n  -- A witness rules out the empty finite set.\n  exact Finset.card_pos.mpr h\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Use a membership witness from your mathematical construction."
        }
      ],
      limitations: [
        "This gives a lower bound of one, not a quantitative abundance estimate.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "finite-cardinality-monotone",
        "finite-disjoint-union",
        "finite-image-cardinality"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Finset.Card",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Finset/Card.lean"
        }
      ]
    },
    {
      id: "sum-add-distribute",
      title: "Split a sum of pointwise additions",
      domain: "Finite sums",
      level: "Building block",
      summary: "Expose the additive decomposition of each summand. Distribute the finite sum over that decomposition.",
      goals: [
        "split a sum of pointwise additions"
      ],
      keywords: [
        "sum",
        "distribute",
        "addition",
        "finite sums"
      ],
      prefixes: [
        "lean-sum-add-distribute"
      ],
      prerequisites: [
        "A common finite domain for both summands."
      ],
      strategy: "Expose the additive decomposition of each summand. Distribute the finite sum over that decomposition.",
      steps: [
        "Expose the additive decomposition of each summand.",
        "Distribute the finite sum over that decomposition."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic",
        "Mathlib.Algebra.Order.BigOperators.Group.Finset",
        "Mathlib.Algebra.BigOperators.Ring.Finset"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Split a sum of pointwise additions.\n-- Expose the additive decomposition of each summand.\ntheorem recipe_sum_add_distribute (s : Finset \u2115) (f g : \u2115 \u2192 \u211D) : (\u2211 i \u2208 s, (f i + g i)) = (\u2211 i \u2208 s, f i) + \u2211 i \u2208 s, g i := by\n  -- Both sums retain the same finite index set.\n  exact Finset.sum_add_distrib\n",
      template: "-- Split a sum of pointwise additions.\n-- Expose the additive decomposition of each summand.\ntheorem ${1:recipe_sum_add_distribute} (${2:s} : Finset \u2115) (${3:f} ${4:g} : \u2115 \u2192 \u211D) : (\u2211 i \u2208 $2, ($3 i + $4 i)) = (\u2211 i \u2208 $2, $3 i) + \u2211 i \u2208 $2, $4 i := by\n  -- Both sums retain the same finite index set.\n  exact Finset.sum_add_distrib\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, f, g",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Reconcile differing index sets before applying the identity."
        }
      ],
      limitations: [
        "No convergence assumptions are needed here, unlike infinite sums.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "sum-pointwise-congruence",
        "sum-pointwise-bound",
        "sum-range-endpoint"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "sum-pointwise-congruence",
      title: "Rewrite a finite sum from equality on its domain",
      domain: "Finite sums",
      level: "Building block",
      summary: "Keep the index domain fixed. Prove equality of summands only on that domain and apply sum_congr.",
      goals: [
        "rewrite a finite sum from equality on its domain"
      ],
      keywords: [
        "sum",
        "rewrite",
        "congruence",
        "pointwise",
        "finite sums"
      ],
      prefixes: [
        "lean-sum-pointwise-congruence"
      ],
      prerequisites: [
        "Pointwise equality on the finite set."
      ],
      strategy: "Keep the index domain fixed. Prove equality of summands only on that domain and apply sum_congr.",
      steps: [
        "Keep the index domain fixed.",
        "Prove equality of summands only on that domain and apply sum_congr."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic",
        "Mathlib.Algebra.Order.BigOperators.Group.Finset",
        "Mathlib.Algebra.BigOperators.Ring.Finset"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Rewrite a finite sum from equality on its domain.\n-- Keep the index domain fixed.\ntheorem recipe_sum_pointwise_congruence (s : Finset \u2115) (f g : \u2115 \u2192 \u211D) (h : \u2200 i \u2208 s, f i = g i) : (\u2211 i \u2208 s, f i) = \u2211 i \u2208 s, g i := by\n  -- Equality is needed only at indices belonging to s.\n  exact Finset.sum_congr rfl h\n",
      template: "-- Rewrite a finite sum from equality on its domain.\n-- Keep the index domain fixed.\ntheorem ${1:recipe_sum_pointwise_congruence} (${2:s} : Finset \u2115) (${3:f} ${4:g} : \u2115 \u2192 \u211D) (h : \u2200 i \u2208 $2, $3 i = $4 i) : (\u2211 i \u2208 $2, $3 i) = \u2211 i \u2208 $2, $4 i := by\n  -- Equality is needed only at indices belonging to $2.\n  exact Finset.sum_congr rfl h\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, f, g",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Use the membership hypothesis to discharge domain-dependent simplifications."
        }
      ],
      limitations: [
        "Equality outside s is irrelevant and need not be proved.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "sum-add-distribute",
        "sum-pointwise-bound",
        "sum-range-endpoint"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "sum-pointwise-bound",
      title: "Lift pointwise estimates to a finite-sum bound",
      domain: "Finite sums",
      level: "Building block",
      summary: "Prove a local comparison for each included index. Sum those inequalities over the same finite domain.",
      goals: [
        "lift pointwise estimates to a finite-sum bound"
      ],
      keywords: [
        "sum",
        "bound",
        "pointwise",
        "estimate",
        "finite sums"
      ],
      prefixes: [
        "lean-sum-pointwise-bound"
      ],
      prerequisites: [
        "A pointwise comparison on a fixed Finset."
      ],
      strategy: "Prove a local comparison for each included index. Sum those inequalities over the same finite domain.",
      steps: [
        "Prove a local comparison for each included index.",
        "Sum those inequalities over the same finite domain."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic",
        "Mathlib.Algebra.Order.BigOperators.Group.Finset",
        "Mathlib.Algebra.BigOperators.Ring.Finset"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Lift pointwise estimates to a finite-sum bound.\n-- Prove a local comparison for each included index.\ntheorem recipe_sum_pointwise_bound (s : Finset \u2115) (f g : \u2115 \u2192 \u211D) (h : \u2200 i \u2208 s, f i \u2264 g i) : (\u2211 i \u2208 s, f i) \u2264 \u2211 i \u2208 s, g i := by\n  -- The comparison is checked on the shared domain.\n  exact Finset.sum_le_sum h\n",
      template: "-- Lift pointwise estimates to a finite-sum bound.\n-- Prove a local comparison for each included index.\ntheorem ${1:recipe_sum_pointwise_bound} (${2:s} : Finset \u2115) (${3:f} ${4:g} : \u2115 \u2192 \u211D) (h : \u2200 i \u2208 $2, $3 i \u2264 $4 i) : (\u2211 i \u2208 $2, $3 i) \u2264 \u2211 i \u2208 $2, $4 i := by\n  -- The comparison is checked on the shared domain.\n  exact Finset.sum_le_sum h\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, f, g",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For a constant envelope, choose g constant and simplify its sum separately."
        }
      ],
      limitations: [
        "Changing the index set may require nonnegativity of extra terms.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "sum-add-distribute",
        "sum-pointwise-congruence",
        "sum-range-endpoint"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "sum-range-endpoint",
      title: "Separate the endpoint of a partial sum",
      domain: "Finite sums",
      level: "Building block",
      summary: "Expose the final term of a half-open natural range. Use this identity to align a partial sum with a recurrence.",
      goals: [
        "separate the endpoint of a partial sum"
      ],
      keywords: [
        "partial sum",
        "endpoint",
        "range",
        "recurrence",
        "finite sums"
      ],
      prefixes: [
        "lean-sum-range-endpoint"
      ],
      prerequisites: [
        "A sum indexed from zero up to but excluding its bound."
      ],
      strategy: "Expose the final term of a half-open natural range. Use this identity to align a partial sum with a recurrence.",
      steps: [
        "Expose the final term of a half-open natural range.",
        "Use this identity to align a partial sum with a recurrence."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic",
        "Mathlib.Algebra.Order.BigOperators.Group.Finset",
        "Mathlib.Algebra.BigOperators.Ring.Finset"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Separate the endpoint of a partial sum.\n-- Expose the final term of a half-open natural range.\ntheorem recipe_sum_range_endpoint (f : \u2115 \u2192 \u211D) (n : \u2115) : (\u2211 i \u2208 Finset.range (n + 1), f i) = (\u2211 i \u2208 Finset.range n, f i) + f n := by\n  -- range (n+1) adds the index n, not n+1.\n  exact Finset.sum_range_succ f n\n",
      template: "-- Separate the endpoint of a partial sum.\n-- Expose the final term of a half-open natural range.\ntheorem ${1:recipe_sum_range_endpoint} (${2:f} : \u2115 \u2192 \u211D) (${3:n} : \u2115) : (\u2211 i \u2208 Finset.range ($3 + 1), $2 i) = (\u2211 i \u2208 Finset.range $3, $2 i) + $2 $3 := by\n  -- range ($3+1) adds the index $3, not $3+1.\n  exact Finset.sum_range_succ $2 $3\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Check your indexing convention before translating a paper formula starting at one."
        }
      ],
      limitations: [
        "Off-by-one changes must be reflected in the summand and range.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "sum-add-distribute",
        "sum-pointwise-congruence",
        "sum-pointwise-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "sum-image-injective",
      title: "Reindex a finite sum along an injective map",
      domain: "Finite sums",
      level: "Workflow",
      summary: "Map the index set and compose the summand with the map. Prove injectivity so no duplicate contribution is lost.",
      goals: [
        "reindex a finite sum along an injective map"
      ],
      keywords: [
        "sum",
        "reindex",
        "image",
        "injective",
        "finite sums"
      ],
      prefixes: [
        "lean-sum-image-injective"
      ],
      prerequisites: [
        "An injective index map."
      ],
      strategy: "Map the index set and compose the summand with the map. Prove injectivity so no duplicate contribution is lost.",
      steps: [
        "Map the index set and compose the summand with the map.",
        "Prove injectivity so no duplicate contribution is lost."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic",
        "Mathlib.Algebra.Order.BigOperators.Group.Finset",
        "Mathlib.Algebra.BigOperators.Ring.Finset"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Reindex a finite sum along an injective map.\n-- Map the index set and compose the summand with the map.\ntheorem recipe_sum_image_injective (s : Finset \u2115) (e : \u2115 \u2192 \u2115) (he : Function.Injective e) (f : \u2115 \u2192 \u211D) : (\u2211 j \u2208 s.image e, f j) = \u2211 i \u2208 s, f (e i) := by\n  -- Injectivity prevents the image Finset from collapsing contributions.\n  exact Finset.sum_image (fun a _ b _ h => he h)\n",
      template: "-- Reindex a finite sum along an injective map.\n-- Map the index set and compose the summand with the map.\ntheorem ${1:recipe_sum_image_injective} (${2:s} : Finset \u2115) (${3:e} : \u2115 \u2192 \u2115) (he : Function.Injective $3) (${4:f} : \u2115 \u2192 \u211D) : (\u2211 j \u2208 $2.image $3, $4 j) = \u2211 i \u2208 $2, $4 ($3 i) := by\n  -- Injectivity prevents the image Finset from collapsing contributions.\n  exact Finset.sum_image (fun a _ b _ h => he h)\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, e, f",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For maps injective only on s, provide the restricted membership-based proof expected by sum_image."
        }
      ],
      limitations: [
        "A noninjective image removes duplicates and changes a sum.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "sum-add-distribute",
        "sum-pointwise-congruence",
        "sum-pointwise-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "double-sum-swap",
      title: "Swap two finite summations",
      domain: "Finite sums",
      level: "Building block",
      summary: "Recognize a rectangular finite domain. Swap the two finite summations without any analytic convergence argument.",
      goals: [
        "swap two finite summations"
      ],
      keywords: [
        "double sum",
        "swap",
        "fubini",
        "finite",
        "finite sums"
      ],
      prefixes: [
        "lean-double-sum-swap"
      ],
      prerequisites: [
        "Two finite index sets independent of the other index."
      ],
      strategy: "Recognize a rectangular finite domain. Swap the two finite summations without any analytic convergence argument.",
      steps: [
        "Recognize a rectangular finite domain.",
        "Swap the two finite summations without any analytic convergence argument."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic",
        "Mathlib.Algebra.Order.BigOperators.Group.Finset",
        "Mathlib.Algebra.BigOperators.Ring.Finset"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Swap two finite summations.\n-- Recognize a rectangular finite domain.\ntheorem recipe_double_sum_swap (s t : Finset \u2115) (f : \u2115 \u2192 \u2115 \u2192 \u211D) : (\u2211 i \u2208 s, \u2211 j \u2208 t, f i j) = \u2211 j \u2208 t, \u2211 i \u2208 s, f i j := by\n  -- Independent finite domains allow the order exchange.\n  exact Finset.sum_comm\n",
      template: "-- Swap two finite summations.\n-- Recognize a rectangular finite domain.\ntheorem ${1:recipe_double_sum_swap} (${2:s} ${3:t} : Finset \u2115) (${4:f} : \u2115 \u2192 \u2115 \u2192 \u211D) : (\u2211 i \u2208 $2, \u2211 j \u2208 $3, $4 i j) = \u2211 j \u2208 $3, \u2211 i \u2208 $2, $4 i j := by\n  -- Independent finite domains allow the order exchange.\n  exact Finset.sum_comm\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, t, f",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Dependent triangular domains need a reindexing argument first."
        }
      ],
      limitations: [
        "This does not justify exchanging arbitrary infinite sums.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "sum-add-distribute",
        "sum-pointwise-congruence",
        "sum-pointwise-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "product-multiply-distribute",
      title: "Split a product of pointwise products",
      domain: "Finite sums",
      level: "Building block",
      summary: "Use commutativity to regroup pointwise factors across a finite product. Keep the index set fixed.",
      goals: [
        "split a product of pointwise products"
      ],
      keywords: [
        "product",
        "multiply",
        "distribute",
        "finite sums"
      ],
      prefixes: [
        "lean-product-multiply-distribute"
      ],
      prerequisites: [
        "A commutative multiplicative target."
      ],
      strategy: "Use commutativity to regroup pointwise factors across a finite product. Keep the index set fixed.",
      steps: [
        "Use commutativity to regroup pointwise factors across a finite product.",
        "Keep the index set fixed."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic",
        "Mathlib.Algebra.Order.BigOperators.Group.Finset",
        "Mathlib.Algebra.BigOperators.Ring.Finset"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Split a product of pointwise products.\n-- Use commutativity to regroup pointwise factors across a finite product.\ntheorem recipe_product_multiply_distribute (s : Finset \u2115) (f g : \u2115 \u2192 \u211D) : (\u220F i \u2208 s, f i * g i) = (\u220F i \u2208 s, f i) * \u220F i \u2208 s, g i := by\n  -- Commutativity allows regrouping all f factors and all g factors.\n  exact Finset.prod_mul_distrib\n",
      template: "-- Split a product of pointwise products.\n-- Use commutativity to regroup pointwise factors across a finite product.\ntheorem ${1:recipe_product_multiply_distribute} (${2:s} : Finset \u2115) (${3:f} ${4:g} : \u2115 \u2192 \u211D) : (\u220F i \u2208 $2, $3 i * $4 i) = (\u220F i \u2208 $2, $3 i) * \u220F i \u2208 $2, $4 i := by\n  -- Commutativity allows regrouping all $3 factors and all $4 factors.\n  exact Finset.prod_mul_distrib\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, f, g",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For matrices or noncommutative multiplication, check whether an analogous regrouping is valid."
        }
      ],
      limitations: [
        "The displayed formula is not valid for arbitrary noncommutative factors.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "sum-add-distribute",
        "sum-pointwise-congruence",
        "sum-pointwise-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "telescoping-sum",
      title: "Prove a telescoping identity by endpoint induction",
      domain: "Finite sums",
      level: "Workflow",
      summary: "Expand the new endpoint increment of the partial sum. Substitute the previous telescoping identity and cancel algebraically.",
      goals: [
        "prove a telescoping identity by endpoint induction"
      ],
      keywords: [
        "telescoping",
        "sum",
        "difference",
        "finite sums"
      ],
      prefixes: [
        "lean-telescoping-sum"
      ],
      prerequisites: [
        "A real-valued sequence and a finite range."
      ],
      strategy: "Expand the new endpoint increment of the partial sum. Substitute the previous telescoping identity and cancel algebraically.",
      steps: [
        "Expand the new endpoint increment of the partial sum.",
        "Substitute the previous telescoping identity and cancel algebraically."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic",
        "Mathlib.Algebra.Order.BigOperators.Group.Finset",
        "Mathlib.Algebra.BigOperators.Ring.Finset"
      ],
      tactics: [
        {
          name: "rw",
          why: "Rewrite by the displayed identity; check that the direction matches the goal."
        },
        {
          name: "simp",
          why: "Normalize using the explicitly named definitions and standard simplification rules."
        },
        {
          name: "ring",
          why: "Normalize commutative polynomial expressions, not arbitrary functions."
        },
        {
          name: "induction",
          why: "Make the base case and induction hypothesis explicit."
        }
      ],
      example: "-- Prove a telescoping identity by endpoint induction.\n-- Expand the new endpoint increment of the partial sum.\ntheorem recipe_telescoping_sum (u : \u2115 \u2192 \u211D) (n : \u2115) : (\u2211 i \u2208 Finset.range n, (u (i + 1) - u i)) = u n - u 0 := by\n  induction n with\n  | zero => simp\n  | succ n ih =>\n      -- Only the new increment remains after the previous partial sum cancels.\n      rw [Finset.sum_range_succ, ih]\n      ring\n",
      template: "-- Prove a telescoping identity by endpoint induction.\n-- Expand the new endpoint increment of the partial sum.\ntheorem ${1:recipe_telescoping_sum} (${2:u} : \u2115 \u2192 \u211D) (${3:n} : \u2115) : (\u2211 i \u2208 Finset.range $3, ($2 (i + 1) - $2 i)) = $2 $3 - $2 0 := by\n  induction $3 with\n  | zero => simp\n  | succ $3 ih =>\n      -- Only the new increment remains after the previous partial sum cancels.\n      rw [Finset.sum_range_succ, ih]\n      ring\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 u, n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the increment by a proved difference identity for your summand."
        }
      ],
      limitations: [
        "Convergence of u n is an extra requirement for an infinite-series conclusion.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "sum-add-distribute",
        "sum-pointwise-congruence",
        "sum-pointwise-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "sum-restrict-support",
      title: "Remove zero terms outside a finite support",
      domain: "Finite sums",
      level: "Building block",
      summary: "Identify the part of a finite domain on which the summand vanishes. Prove each included term zero before discarding that contribution.",
      goals: [
        "remove zero terms outside a finite support"
      ],
      keywords: [
        "sum",
        "zero",
        "support",
        "vanish",
        "finite sums"
      ],
      prefixes: [
        "lean-sum-restrict-support"
      ],
      prerequisites: [
        "A vanishing proof on the finite domain."
      ],
      strategy: "Identify the part of a finite domain on which the summand vanishes. Prove each included term zero before discarding that contribution.",
      steps: [
        "Identify the part of a finite domain on which the summand vanishes.",
        "Prove each included term zero before discarding that contribution."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic",
        "Mathlib.Algebra.Order.BigOperators.Group.Finset",
        "Mathlib.Algebra.BigOperators.Ring.Finset"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Remove zero terms outside a finite support.\n-- Identify the part of a finite domain on which the summand vanishes.\ntheorem recipe_sum_restrict_support (s : Finset \u2115) (f : \u2115 \u2192 \u211D) (h : \u2200 i \u2208 s, f i = 0) : (\u2211 i \u2208 s, f i) = 0 := by\n  -- Every term on the declared domain is certified zero.\n  exact Finset.sum_eq_zero h\n",
      template: "-- Remove zero terms outside a finite support.\n-- Identify the part of a finite domain on which the summand vanishes.\ntheorem ${1:recipe_sum_restrict_support} (${2:s} : Finset \u2115) (${3:f} : \u2115 \u2192 \u211D) (h : \u2200 i \u2208 $2, $3 i = 0) : (\u2211 i \u2208 $2, $3 i) = 0 := by\n  -- Every term on the declared domain is certified zero.\n  exact Finset.sum_eq_zero h\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, f",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Combine this with a domain decomposition to remove a zero-support part of a larger sum."
        }
      ],
      limitations: [
        "Zero on only some of the included indices is insufficient.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "sum-add-distribute",
        "sum-pointwise-congruence",
        "sum-pointwise-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "finite-product-positive",
      title: "Prove positivity of a finite product",
      domain: "Finite sums",
      level: "Building block",
      summary: "Establish positivity at every included index. Lift the sign facts through the finite product.",
      goals: [
        "prove positivity of a finite product"
      ],
      keywords: [
        "product",
        "positive",
        "finite",
        "finite sums"
      ],
      prefixes: [
        "lean-finite-product-positive"
      ],
      prerequisites: [
        "Strict positivity of each factor on the domain."
      ],
      strategy: "Establish positivity at every included index. Lift the sign facts through the finite product.",
      steps: [
        "Establish positivity at every included index.",
        "Lift the sign facts through the finite product."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic",
        "Mathlib.Algebra.Order.BigOperators.Group.Finset",
        "Mathlib.Algebra.BigOperators.Ring.Finset"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        },
        {
          name: "positivity",
          why: "Prove a supported sign goal from the expression structure and hypotheses."
        }
      ],
      example: "-- Prove positivity of a finite product.\n-- Establish positivity at every included index.\ntheorem recipe_finite_product_positive (s : Finset \u2115) (f : \u2115 \u2192 \u211D) (h : \u2200 i \u2208 s, 0 < f i) : 0 < \u220F i \u2208 s, f i := by\n  -- The empty product is one, consistent with strict positivity.\n  exact Finset.prod_pos h\n",
      template: "-- Prove positivity of a finite product.\n-- Establish positivity at every included index.\ntheorem ${1:recipe_finite_product_positive} (${2:s} : Finset \u2115) (${3:f} : \u2115 \u2192 \u211D) (h : \u2200 i \u2208 $2, 0 < $3 i) : 0 < \u220F i \u2208 $2, $3 i := by\n  -- The empty product is one, consistent with strict positivity.\n  exact Finset.prod_pos h\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, f",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Use nonnegative variants if zero factors are allowed and revise the conclusion."
        }
      ],
      limitations: [
        "A single zero factor destroys strict positivity.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "sum-add-distribute",
        "sum-pointwise-congruence",
        "sum-pointwise-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "inductive-lower-invariant",
      title: "Preserve a lower-bound invariant along an iteration",
      domain: "Induction",
      summary: "Package an initial bound and a one-step monotonicity estimate into a theorem valid at every natural-number iteration.",
      goals: [
        "prove an invariant by induction",
        "bound every iterate of a sequence",
        "structure an induction proof for a recurrence"
      ],
      keywords: [
        "induction",
        "recurrence",
        "iteration",
        "invariant",
        "sequence",
        "lower bound",
        "monotone",
        "r\xE9currence"
      ],
      prefixes: [
        "lean-inductive-invariant"
      ],
      prerequisites: [
        "A sequence u : \u2115 \u2192 \u211D and an initial estimate L \u2264 u 0.",
        "A one-step theorem u n \u2264 u (n + 1). This is a proof obligation, not something induction establishes for free."
      ],
      strategy: "Separate the local step estimate from the global induction. The reusable theorem assumes the local estimate, proves the invariant once and can then be instantiated with a particular recurrence after that estimate has been proved.",
      steps: [
        "State the reusable theorem with u, L, the initial estimate and the local step estimate as explicit arguments.",
        "Induct on the iteration index n, not on the real sequence value.",
        "Use the initial estimate in the zero case.",
        "In the successor case, compose the induction hypothesis with the local step via transitivity."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic"
      ],
      tactics: [
        {
          name: "induction n",
          why: "Exposes the base and successor obligations for a natural-number index."
        },
        {
          name: "exact le_trans ih (hstep n)",
          why: "Combines the already-proved invariant at n with the local transition estimate."
        }
      ],
      example: "-- Global guarantee, assuming a separately established local transition bound.\ntheorem lower_bound_invariant (u : \u2115 \u2192 \u211D) (L : \u211D)\n    (hzero : L \u2264 u 0) (hstep : \u2200 n, u n \u2264 u (n + 1))\n    (n : \u2115) : L \u2264 u n := by\n  -- The induction hypothesis records the invariant at the preceding index.\n  induction n with\n  | zero => exact hzero\n  | succ n ih =>\n      -- Compose the invariant with the one-step estimate.\n      exact le_trans ih (hstep n)\n",
      template: "-- Global guarantee, assuming a separately established local transition bound.\ntheorem ${1:lower_bound_invariant} (${2:u} : \u2115 \u2192 \u211D) (${3:L} : \u211D)\n    (hzero : $3 \u2264 $2 0) (hstep : \u2200 n, $2 n \u2264 $2 (n + 1))\n    (n : \u2115) : $3 \u2264 $2 n := by\n  -- The induction hypothesis records the invariant at the preceding index.\n  induction n with\n  | zero => exact hzero\n  | succ n ih =>\n      -- Compose the invariant with the one-step estimate.\n      exact le_trans ih (hstep n)\n",
      adaptations: [
        {
          parameter: "1\u20133 \xB7 declaration and variable names",
          instruction: "Rename the theorem, sequence and lower bound. Linked occurrences follow automatically."
        },
        {
          parameter: "Local transition estimate",
          instruction: "Prove hstep for your recurrence before applying this theorem. If the step needs an invariant hypothesis, use a different induction contract."
        }
      ],
      limitations: [
        "The template proves propagation, not the one-step inequality required by a specific dynamical system.",
        "For strengthened invariants, strong induction or dependence on earlier indices, a different guide is needed."
      ],
      related: [
        "finite-computation-certificate",
        "rational-bound-positive-denominator",
        "induction-exponential-bound"
      ],
      references: [
        {
          label: "Lean reference: induction",
          url: "https://lean-lang.org/doc/reference/latest/Tactic-Proofs/Tactic-Reference/#induction"
        }
      ],
      level: "Building block"
    },
    {
      id: "induction-exponential-bound",
      title: "Prove a discrete exponential bound by induction",
      domain: "Induction",
      level: "Building block",
      summary: "Choose an induction statement strong enough to control the next index. Rewrite the power at the successor and finish the linear consequence.",
      goals: [
        "prove a discrete exponential bound by induction"
      ],
      keywords: [
        "induction",
        "exponential",
        "natural",
        "induction"
      ],
      prefixes: [
        "lean-induction-exponential-bound"
      ],
      prerequisites: [
        "A natural index and a recurrence-compatible power expression."
      ],
      strategy: "Choose an induction statement strong enough to control the next index. Rewrite the power at the successor and finish the linear consequence.",
      steps: [
        "Choose an induction statement strong enough to control the next index.",
        "Rewrite the power at the successor and finish the linear consequence."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "rw",
          why: "Rewrite by the displayed identity; check that the direction matches the goal."
        },
        {
          name: "norm_num",
          why: "Certify closed numerical arithmetic; it does not prove a symbolic generalization."
        },
        {
          name: "omega",
          why: "Solve Presburger arithmetic over naturals/integers, including supported subtraction and remainder constraints."
        },
        {
          name: "induction",
          why: "Make the base case and induction hypothesis explicit."
        }
      ],
      example: "-- Prove a discrete exponential bound by induction.\n-- Choose an induction statement strong enough to control the next index.\ntheorem recipe_induction_exponential_bound (n : \u2115) : n + 1 \u2264 2 ^ n := by\n  -- The successor case reuses the previous exponential bound.\n  induction n with\n  | zero => norm_num\n  | succ n ih =>\n      rw [pow_succ]\n      omega\n",
      template: "-- Prove a discrete exponential bound by induction.\n-- Choose an induction statement strong enough to control the next index.\ntheorem ${1:recipe_induction_exponential_bound} (${2:n} : \u2115) : $2 + 1 \u2264 2 ^ $2 := by\n  -- The successor case reuses the previous exponential bound.\n  induction $2 with\n  | zero => norm_num\n  | succ $2 ih =>\n      rw [pow_succ]\n      omega\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For another base or offset, verify the base case and successor implication anew."
        }
      ],
      limitations: [
        "This does not establish every exponential growth comparison.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "inductive-lower-invariant",
        "strong-induction-contract",
        "predicate-invariant"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "strong-induction-contract",
      title: "Structure a proof using all smaller indices",
      domain: "Induction",
      level: "Workflow",
      summary: "State the local theorem assuming every smaller case. Apply strong induction to turn that obligation into the global result.",
      goals: [
        "structure a proof using all smaller indices"
      ],
      keywords: [
        "strong induction",
        "well founded",
        "smaller",
        "induction"
      ],
      prefixes: [
        "lean-strong-induction-contract"
      ],
      prerequisites: [
        "A separately proved step using only strictly smaller indices."
      ],
      strategy: "State the local theorem assuming every smaller case. Apply strong induction to turn that obligation into the global result.",
      steps: [
        "State the local theorem assuming every smaller case.",
        "Apply strong induction to turn that obligation into the global result."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Structure a proof using all smaller indices.\n-- State the local theorem assuming every smaller case.\ntheorem recipe_strong_induction_contract (P : \u2115 \u2192 Prop) (step : \u2200 n, (\u2200 m, m < n \u2192 P m) \u2192 P n) (n : \u2115) : P n := by\n  -- step is the mathematical obligation your application must supply.\n  exact Nat.strong_induction_on n step\n",
      template: "-- Structure a proof using all smaller indices.\n-- State the local theorem assuming every smaller case.\ntheorem ${1:recipe_strong_induction_contract} (${2:P} : \u2115 \u2192 Prop) (step : \u2200 ${3:n}, (\u2200 m, m < $3 \u2192 $2 m) \u2192 $2 $3) ($3 : \u2115) : $2 $3 := by\n  -- step is the mathematical obligation your application must supply.\n  exact Nat.strong_induction_on $3 step\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 P, n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace P with your target property and prove step; the template does not prove step for you."
        }
      ],
      limitations: [
        "Circular use of P n is not allowed in the step hypothesis.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "inductive-lower-invariant",
        "induction-exponential-bound",
        "predicate-invariant"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "predicate-invariant",
      title: "Propagate an arbitrary inductive invariant",
      domain: "Induction",
      level: "Workflow",
      summary: "Separate initialization from preservation of a predicate. Induct on the iteration count with the predicate as invariant.",
      goals: [
        "propagate an arbitrary inductive invariant"
      ],
      keywords: [
        "induction",
        "invariant",
        "predicate",
        "induction"
      ],
      prefixes: [
        "lean-predicate-invariant"
      ],
      prerequisites: [
        "A base proof and a transition that consumes the invariant."
      ],
      strategy: "Separate initialization from preservation of a predicate. Induct on the iteration count with the predicate as invariant.",
      steps: [
        "Separate initialization from preservation of a predicate.",
        "Induct on the iteration count with the predicate as invariant."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        },
        {
          name: "induction",
          why: "Make the base case and induction hypothesis explicit."
        }
      ],
      example: "-- Propagate an arbitrary inductive invariant.\n-- Separate initialization from preservation of a predicate.\ntheorem recipe_predicate_invariant (P : \u2115 \u2192 Prop) (hzero : P 0) (hstep : \u2200 n, P n \u2192 P (n + 1)) (n : \u2115) : P n := by\n  induction n with\n  | zero => exact hzero\n  | succ n ih =>\n      -- Apply the transition to the established invariant.\n      exact hstep n ih\n",
      template: "-- Propagate an arbitrary inductive invariant.\n-- Separate initialization from preservation of a predicate.\ntheorem ${1:recipe_predicate_invariant} (${2:P} : \u2115 \u2192 Prop) (hzero : $2 0) (hstep : \u2200 ${3:n}, $2 $3 \u2192 $2 ($3 + 1)) ($3 : \u2115) : $2 $3 := by\n  induction $3 with\n  | zero => exact hzero\n  | succ $3 ih =>\n      -- Apply the transition to the established invariant.\n      exact hstep $3 ih\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 P, n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Strengthen P if the transition needs extra information absent from the current invariant."
        }
      ],
      limitations: [
        "This does not construct a suitable invariant automatically.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "inductive-lower-invariant",
        "induction-exponential-bound",
        "strong-induction-contract"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "additive-recurrence",
      title: "Derive the closed form of an additive recurrence",
      domain: "Induction",
      level: "Workflow",
      summary: "Rewrite one recurrence step at the successor. Substitute the induction hypothesis and normalize the resulting polynomial identity.",
      goals: [
        "derive the closed form of an additive recurrence"
      ],
      keywords: [
        "recurrence",
        "closed form",
        "arithmetic progression",
        "induction"
      ],
      prefixes: [
        "lean-additive-recurrence"
      ],
      prerequisites: [
        "An exact additive recurrence over real values."
      ],
      strategy: "Rewrite one recurrence step at the successor. Substitute the induction hypothesis and normalize the resulting polynomial identity.",
      steps: [
        "Rewrite one recurrence step at the successor.",
        "Substitute the induction hypothesis and normalize the resulting polynomial identity."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "rw",
          why: "Rewrite by the displayed identity; check that the direction matches the goal."
        },
        {
          name: "simp",
          why: "Normalize using the explicitly named definitions and standard simplification rules."
        },
        {
          name: "ring",
          why: "Normalize commutative polynomial expressions, not arbitrary functions."
        },
        {
          name: "induction",
          why: "Make the base case and induction hypothesis explicit."
        }
      ],
      example: "-- Derive the closed form of an additive recurrence.\n-- Rewrite one recurrence step at the successor.\ntheorem recipe_additive_recurrence (u : \u2115 \u2192 \u211D) (c : \u211D) (hstep : \u2200 n, u (n + 1) = u n + c) (n : \u2115) : u n = u 0 + n * c := by\n  induction n with\n  | zero => simp\n  | succ n ih =>\n      -- Rewrite the recurrence before normalizing the casted index.\n      rw [hstep n, ih]\n      push_cast\n      ring\n",
      template: "-- Derive the closed form of an additive recurrence.\n-- Rewrite one recurrence step at the successor.\ntheorem ${1:recipe_additive_recurrence} (${2:u} : \u2115 \u2192 \u211D) (${3:c} : \u211D) (hstep : \u2200 ${4:n}, $2 ($4 + 1) = $2 $4 + $3) ($4 : \u2115) : $2 $4 = $2 0 + $4 * $3 := by\n  induction $4 with\n  | zero => simp\n  | succ $4 ih =>\n      -- Rewrite the recurrence before normalizing the casted index.\n      rw [hstep $4, ih]\n      push_cast\n      ring\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 u, c, n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the recurrence and closed form together; variable increments normally require a finite sum."
        }
      ],
      limitations: [
        "An inequality recurrence does not justify equality of closed forms.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "inductive-lower-invariant",
        "induction-exponential-bound",
        "strong-induction-contract"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "geometric-recurrence",
      title: "Derive the closed form of a geometric recurrence",
      domain: "Induction",
      level: "Workflow",
      summary: "Align the multiplicative transition with the successor law of powers. Use the initial value to fix the scale.",
      goals: [
        "derive the closed form of a geometric recurrence"
      ],
      keywords: [
        "recurrence",
        "geometric",
        "powers",
        "induction"
      ],
      prefixes: [
        "lean-geometric-recurrence"
      ],
      prerequisites: [
        "An exact multiplicative recurrence and initial value one."
      ],
      strategy: "Align the multiplicative transition with the successor law of powers. Use the initial value to fix the scale.",
      steps: [
        "Align the multiplicative transition with the successor law of powers.",
        "Use the initial value to fix the scale."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "rw",
          why: "Rewrite by the displayed identity; check that the direction matches the goal."
        },
        {
          name: "simpa",
          why: "Normalize both the available theorem and target before matching them."
        },
        {
          name: "ring",
          why: "Normalize commutative polynomial expressions, not arbitrary functions."
        },
        {
          name: "induction",
          why: "Make the base case and induction hypothesis explicit."
        }
      ],
      example: "-- Derive the closed form of a geometric recurrence.\n-- Align the multiplicative transition with the successor law of powers.\ntheorem recipe_geometric_recurrence (u : \u2115 \u2192 \u211D) (r : \u211D) (hzero : u 0 = 1) (hstep : \u2200 n, u (n + 1) = r * u n) (n : \u2115) : u n = r ^ n := by\n  induction n with\n  | zero => simpa using hzero\n  | succ n ih =>\n      -- Match the multiplicative recurrence with the power successor identity.\n      rw [hstep n, ih, pow_succ]\n      ring\n",
      template: "-- Derive the closed form of a geometric recurrence.\n-- Align the multiplicative transition with the successor law of powers.\ntheorem ${1:recipe_geometric_recurrence} (${2:u} : \u2115 \u2192 \u211D) (${3:r} : \u211D) (hzero : $2 0 = 1) (hstep : \u2200 ${4:n}, $2 ($4 + 1) = $3 * $2 $4) ($4 : \u2115) : $2 $4 = $3 ^ $4 := by\n  induction $4 with\n  | zero => simpa using hzero\n  | succ $4 ih =>\n      -- Match the multiplicative recurrence with the power successor identity.\n      rw [hstep $4, ih, pow_succ]\n      ring\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 u, r, n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For initial value u\u2080, state the scaled form u\u2080 * r^n and adapt the proof."
        }
      ],
      limitations: [
        "No convergence conclusion follows without assumptions on r.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "inductive-lower-invariant",
        "induction-exponential-bound",
        "strong-induction-contract"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "monotone-successor",
      title: "Turn adjacent-step estimates into monotonicity",
      domain: "Induction",
      level: "Building block",
      summary: "Prove only the adjacent-step estimate for a natural-indexed sequence. Reuse the theorem that extends it to every ordered pair of indices.",
      goals: [
        "turn adjacent-step estimates into monotonicity"
      ],
      keywords: [
        "sequence",
        "monotone",
        "successor",
        "induction",
        "induction"
      ],
      prefixes: [
        "lean-monotone-successor"
      ],
      prerequisites: [
        "A local nondecreasing transition for every index."
      ],
      strategy: "Prove only the adjacent-step estimate for a natural-indexed sequence. Reuse the theorem that extends it to every ordered pair of indices.",
      steps: [
        "Prove only the adjacent-step estimate for a natural-indexed sequence.",
        "Reuse the theorem that extends it to every ordered pair of indices."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        },
        {
          name: "induction",
          why: "Make the base case and induction hypothesis explicit."
        }
      ],
      example: "-- Turn adjacent-step estimates into monotonicity.\n-- Prove only the adjacent-step estimate for a natural-indexed sequence.\ntheorem recipe_monotone_successor (u : \u2115 \u2192 \u211D) (hstep : \u2200 n, u n \u2264 u (n + 1)) : Monotone u := by\n  -- The library theorem packages induction between any two indices.\n  exact monotone_nat_of_le_succ hstep\n",
      template: "-- Turn adjacent-step estimates into monotonicity.\n-- Prove only the adjacent-step estimate for a natural-indexed sequence.\ntheorem ${1:recipe_monotone_successor} (${2:u} : \u2115 \u2192 \u211D) (hstep : \u2200 n, $2 n \u2264 $2 (n + 1)) : Monotone $2 := by\n  -- The library theorem packages induction between any two indices.\n  exact monotone_nat_of_le_succ hstep\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 u",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Prove hstep from your recurrence, then apply monotonicity to compare distant indices."
        }
      ],
      limitations: [
        "Indices in \u2124 or \u211D need a different local-to-global argument.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "inductive-lower-invariant",
        "induction-exponential-bound",
        "strong-induction-contract"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "induction-generalize",
      title: "Keep an auxiliary variable general during induction",
      domain: "Induction",
      level: "Building block",
      summary: "Generalize auxiliary parameters that may change in a recursive call. Prove the successor equality by transporting the induction hypothesis.",
      goals: [
        "keep an auxiliary variable general during induction"
      ],
      keywords: [
        "induction",
        "generalizing",
        "auxiliary parameter",
        "induction"
      ],
      prefixes: [
        "lean-induction-generalize"
      ],
      prerequisites: [
        "A statement whose recursive use may need a fresh auxiliary parameter."
      ],
      strategy: "Generalize auxiliary parameters that may change in a recursive call. Prove the successor equality by transporting the induction hypothesis.",
      steps: [
        "Generalize auxiliary parameters that may change in a recursive call.",
        "Prove the successor equality by transporting the induction hypothesis."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "simp",
          why: "Normalize using the explicitly named definitions and standard simplification rules."
        },
        {
          name: "simpa",
          why: "Normalize both the available theorem and target before matching them."
        },
        {
          name: "induction",
          why: "Make the base case and induction hypothesis explicit."
        }
      ],
      example: "-- Keep an auxiliary variable general during induction.\n-- Generalize auxiliary parameters that may change in a recursive call.\ntheorem recipe_induction_generalize (n m : \u2115) : n + m = m + n := by\n  -- Generalizing m keeps the induction hypothesis reusable at any m.\n  induction n generalizing m with\n  | zero => simp\n  | succ n ih =>\n      simpa only [Nat.succ_add, Nat.add_succ] using congrArg Nat.succ (ih m)\n",
      template: "-- Keep an auxiliary variable general during induction.\n-- Generalize auxiliary parameters that may change in a recursive call.\ntheorem ${1:recipe_induction_generalize} (${2:n} ${3:m} : \u2115) : $2 + $3 = $3 + $2 := by\n  -- Generalizing $3 keeps the induction hypothesis reusable at any $3.\n  induction $2 generalizing $3 with\n  | zero => simp\n  | succ $2 ih =>\n      simpa only [Nat.succ_add, Nat.add_succ] using congrArg Nat.succ (ih $3)\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 n, m",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For a substantive recurrence, identify which parameters must remain universally quantified in the induction hypothesis."
        }
      ],
      limitations: [
        "The arithmetic identity is an illustrative vehicle, not a new commutativity theorem.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "inductive-lower-invariant",
        "induction-exponential-bound",
        "strong-induction-contract"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "constant-sum-induction",
      title: "Prove a finite constant-sum formula by induction",
      domain: "Induction",
      level: "Building block",
      summary: "Expose the endpoint contribution in a sum over range n. Combine it with the induction hypothesis and the casted successor identity.",
      goals: [
        "prove a finite constant-sum formula by induction"
      ],
      keywords: [
        "induction",
        "sum",
        "range",
        "induction"
      ],
      prefixes: [
        "lean-constant-sum-induction"
      ],
      prerequisites: [
        "A natural finite range and a real constant summand."
      ],
      strategy: "Expose the endpoint contribution in a sum over range n. Combine it with the induction hypothesis and the casted successor identity.",
      steps: [
        "Expose the endpoint contribution in a sum over range n.",
        "Combine it with the induction hypothesis and the casted successor identity."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic",
        "Mathlib.Algebra.Order.BigOperators.Group.Finset",
        "Mathlib.Algebra.BigOperators.Ring.Finset"
      ],
      tactics: [
        {
          name: "rw",
          why: "Rewrite by the displayed identity; check that the direction matches the goal."
        },
        {
          name: "simp",
          why: "Normalize using the explicitly named definitions and standard simplification rules."
        },
        {
          name: "ring",
          why: "Normalize commutative polynomial expressions, not arbitrary functions."
        },
        {
          name: "induction",
          why: "Make the base case and induction hypothesis explicit."
        }
      ],
      example: "-- Prove a finite constant-sum formula by induction.\n-- Expose the endpoint contribution in a sum over range n.\ntheorem recipe_constant_sum_induction (c : \u211D) (n : \u2115) : (\u2211 _i \u2208 Finset.range n, c) = n * c := by\n  induction n with\n  | zero => simp\n  | succ n ih =>\n      -- Expose the added endpoint before applying the induction hypothesis.\n      rw [Finset.sum_range_succ, ih]\n      push_cast\n      ring\n",
      template: "-- Prove a finite constant-sum formula by induction.\n-- Expose the endpoint contribution in a sum over range ${3:n}.\ntheorem ${1:recipe_constant_sum_induction} (${2:c} : \u211D) ($3 : \u2115) : (\u2211 _i \u2208 Finset.range $3, $2) = $3 * $2 := by\n  induction $3 with\n  | zero => simp\n  | succ $3 ih =>\n      -- Expose the added endpoint before applying the induction hypothesis.\n      rw [Finset.sum_range_succ, ih]\n      push_cast\n      ring\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 c, n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For a variable summand, replace the closed form and prove the new successor identity."
        }
      ],
      limitations: [
        "Do not reuse the constant-summand formula for varying terms.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "inductive-lower-invariant",
        "induction-exponential-bound",
        "strong-induction-contract"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "list-nonnegative-induction",
      title: "Prove a list aggregate invariant structurally",
      domain: "Induction",
      level: "Building block",
      summary: "Induct on the data structure rather than a numerical index. Separate the head condition and tail invariant in the constructor case.",
      goals: [
        "prove a list aggregate invariant structurally"
      ],
      keywords: [
        "list",
        "structural induction",
        "sum",
        "nonnegative",
        "induction"
      ],
      prefixes: [
        "lean-list-nonnegative-induction"
      ],
      prerequisites: [
        "A nonnegativity hypothesis for every list member."
      ],
      strategy: "Induct on the data structure rather than a numerical index. Separate the head condition and tail invariant in the constructor case.",
      steps: [
        "Induct on the data structure rather than a numerical index.",
        "Separate the head condition and tail invariant in the constructor case."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        },
        {
          name: "intro",
          why: "Introduce the quantified variables or hypotheses required by the goal."
        },
        {
          name: "simp",
          why: "Normalize using the explicitly named definitions and standard simplification rules."
        },
        {
          name: "simpa",
          why: "Normalize both the available theorem and target before matching them."
        },
        {
          name: "induction",
          why: "Make the base case and induction hypothesis explicit."
        },
        {
          name: "have",
          why: "Name an intermediate fact so the mathematical dependency is visible."
        }
      ],
      example: "-- Prove a list aggregate invariant structurally.\n-- Induct on the data structure rather than a numerical index.\ntheorem recipe_list_nonnegative_induction (xs : List \u211D) (h : \u2200 x \u2208 xs, 0 \u2264 x) : 0 \u2264 xs.sum := by\n  induction xs with\n  | nil => simp\n  | cons a xs ih =>\n      -- Split the head hypothesis from the tail invariant.\n      have ha : 0 \u2264 a := h a (by simp)\n      have ht : \u2200 x \u2208 xs, 0 \u2264 x := by\n        intro x hx\n        exact h x (by simp [hx])\n      simpa using add_nonneg ha (ih ht)\n",
      template: "-- Prove a list aggregate invariant structurally.\n-- Induct on the data structure rather than a numerical index.\ntheorem ${1:recipe_list_nonnegative_induction} (${2:xs} : List \u211D) (h : \u2200 x \u2208 $2, 0 \u2264 x) : 0 \u2264 $2.sum := by\n  induction $2 with\n  | nil => simp\n  | cons a $2 ih =>\n      -- Split the head hypothesis from the tail invariant.\n      have ha : 0 \u2264 a := h a (by simp)\n      have ht : \u2200 x \u2208 $2, 0 \u2264 x := by\n        intro x hx\n        exact h x (by simp [hx])\n      simpa using add_nonneg ha (ih ht)\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 xs",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the aggregate and invariant while preserving the head/tail contract."
        }
      ],
      limitations: [
        "Lists retain duplicates; a Finset has different membership and counting semantics.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "inductive-lower-invariant",
        "induction-exponential-bound",
        "strong-induction-contract"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "rational-bound-positive-denominator",
      title: "Prove a rational bound with a positive denominator",
      domain: "Inequalities",
      summary: "Prove 1 / (1 + x) \u2264 1 \u2212 x + x\xB2 for x \u2265 0 by isolating denominator positivity and supplying a polynomial sign certificate.",
      goals: [
        "prove an explicit rational inequality",
        "bound a reciprocal",
        "clear denominators in a real inequality"
      ],
      keywords: [
        "inequality",
        "rational",
        "bound",
        "denominator",
        "nonlinear",
        "polynomial",
        "positive",
        "greater than",
        "less than",
        "linarith",
        "nlinarith",
        "in\xE9galit\xE9"
      ],
      prefixes: [
        "lean-rational-bound"
      ],
      prerequisites: [
        "Real variables, with a hypothesis ensuring the denominator is strictly positive.",
        "A polynomial nonnegativity fact strong enough to close the transformed goal."
      ],
      strategy: "Do not multiply an inequality by a denominator before proving its sign. Use div_le_iff\u2080 to reduce the rational bound to a polynomial inequality, then give nlinarith the nonnegative product x \xB7 x\xB2 as a certificate.",
      steps: [
        "Prove 0 < 1 + x from 0 \u2264 x.",
        "Use div_le_iff\u2080 to multiply through by the positive denominator without changing the inequality direction.",
        "Supply 0 \u2264 x * x^2. This follows from mul_nonneg hx (sq_nonneg x).",
        "Let nlinarith normalize the polynomial consequence; it is not expected to discover every nonlinear sign fact."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic.Linarith"
      ],
      tactics: [
        {
          name: "linarith",
          why: "Derives the strict positivity of the affine denominator."
        },
        {
          name: "apply (div_le_iff\u2080 hd).2",
          why: "Uses a proved positive denominator to turn the rational inequality into a polynomial goal."
        },
        {
          name: "nlinarith",
          why: "Combines the supplied sign certificate with normalized polynomial expressions."
        }
      ],
      example: "-- A certified reciprocal bound on the half-line x \u2265 0.\ntheorem reciprocal_quadratic_bound (x : \u211D) (hx : 0 \u2264 x) :\n    1 / (1 + x) \u2264 1 - x + x ^ 2 := by\n  -- Multiplication preserves order only after this sign proof.\n  have hd : 0 < 1 + x := by linarith\n  apply (div_le_iff\u2080 hd).2\n  -- Supply the cubic nonnegativity certificate explicitly.\n  have hcertificate : 0 \u2264 x * x ^ 2 := mul_nonneg hx (sq_nonneg x)\n  nlinarith [hcertificate]\n",
      template: "-- A certified reciprocal bound on the half-line x \u2265 0.\ntheorem ${1:reciprocal_quadratic_bound} (${2:x} : \u211D) (${3:hx} : 0 \u2264 $2) :\n    1 / (1 + $2) \u2264 1 - $2 + $2 ^ 2 := by\n  -- Multiplication preserves order only after this sign proof.\n  have hd : 0 < 1 + $2 := by linarith\n  apply (div_le_iff\u2080 hd).2\n  -- Supply the cubic nonnegativity certificate explicitly.\n  have hcertificate : 0 \u2264 $2 * $2 ^ 2 := mul_nonneg $3 (sq_nonneg $2)\n  nlinarith [hcertificate]\n",
      adaptations: [
        {
          parameter: "1\u20133 \xB7 names",
          instruction: "Tab through the theorem, variable and hypothesis names; repeated occurrences are linked."
        },
        {
          parameter: "Mathematical bound",
          instruction: "For a different bound, edit the statement, denominator sign proof and certificate together. Name tabstops do not automatically generalize the mathematics."
        },
        {
          parameter: "Domain",
          instruction: "This proof is over \u211D. Natural-number division has different semantics and is not a drop-in replacement."
        }
      ],
      limitations: [
        "This is an algebraic rational bound, not an automatic verifier of arbitrary analytic estimates.",
        "Negative denominators require a different order argument. A nonzero denominator alone is insufficient."
      ],
      related: [
        "analytic-bound-library-transfer",
        "linear-system-bound",
        "strict-linear-bound"
      ],
      references: [
        {
          label: "Mathlib linear and nonlinear arithmetic tactics",
          url: "https://github.com/leanprover-community/mathlib4/tree/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Tactic/Linarith"
        }
      ],
      level: "Building block"
    },
    {
      id: "linear-system-bound",
      title: "Combine linear hypotheses into a bound",
      domain: "Inequalities",
      level: "Building block",
      summary: "State every linear constraint with consistent real types. Use linarith to eliminate intermediate variables.",
      goals: [
        "combine linear hypotheses into a bound"
      ],
      keywords: [
        "linear",
        "inequality",
        "system",
        "linarith",
        "inequalities"
      ],
      prefixes: [
        "lean-linear-system-bound"
      ],
      prerequisites: [
        "A linear system whose hypotheses imply the target."
      ],
      strategy: "State every linear constraint with consistent real types. Use linarith to eliminate intermediate variables.",
      steps: [
        "State every linear constraint with consistent real types.",
        "Use linarith to eliminate intermediate variables."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "linarith",
          why: "Derive a linear arithmetic consequence of the available inequalities."
        }
      ],
      example: "-- Combine linear hypotheses into a bound.\n-- State every linear constraint with consistent real types.\ntheorem recipe_linear_system_bound (x y : \u211D) (h\u2081 : 2 * x + y \u2264 7) (h\u2082 : 3 \u2264 y) : x \u2264 2 := by\n  -- Elimination of y is a linear consequence of the assumptions.\n  linarith\n",
      template: "-- Combine linear hypotheses into a bound.\n-- State every linear constraint with consistent real types.\ntheorem ${1:recipe_linear_system_bound} (${2:x} ${3:y} : \u211D) (h\u2081 : 2 * $2 + $3 \u2264 7) (h\u2082 : 3 \u2264 $3) : $2 \u2264 2 := by\n  -- Elimination of $3 is a linear consequence of the assumptions.\n  linarith\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 x, y",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the constraints and target together; linarith does not create missing assumptions."
        }
      ],
      limitations: [
        "Nonlinear products of unknowns are outside this linear contract.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "rational-bound-positive-denominator",
        "strict-linear-bound",
        "natural-linear-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "strict-linear-bound",
      title: "Derive a strict inequality from a strict hypothesis",
      domain: "Inequalities",
      level: "Building block",
      summary: "Preserve the strict hypothesis in the context. Combine strict and weak linear constraints.",
      goals: [
        "derive a strict inequality from a strict hypothesis"
      ],
      keywords: [
        "strict",
        "less than",
        "linear",
        "inequalities"
      ],
      prefixes: [
        "lean-strict-linear-bound"
      ],
      prerequisites: [
        "A consistent chain with a strict link."
      ],
      strategy: "Preserve the strict hypothesis in the context. Combine strict and weak linear constraints.",
      steps: [
        "Preserve the strict hypothesis in the context.",
        "Combine strict and weak linear constraints."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "linarith",
          why: "Derive a linear arithmetic consequence of the available inequalities."
        }
      ],
      example: "-- Derive a strict inequality from a strict hypothesis.\n-- Preserve the strict hypothesis in the context.\ntheorem recipe_strict_linear_bound (x y : \u211D) (h\u2081 : x < y) (h\u2082 : y \u2264 4) : x < 4 := by\n  -- Strictness is inherited from at least one link.\n  linarith\n",
      template: "-- Derive a strict inequality from a strict hypothesis.\n-- Preserve the strict hypothesis in the context.\ntheorem ${1:recipe_strict_linear_bound} (${2:x} ${3:y} : \u211D) (h\u2081 : $2 < $3) (h\u2082 : $3 \u2264 4) : $2 < 4 := by\n  -- Strictness is inherited from at least one link.\n  linarith\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 x, y",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Check whether your intended conclusion is strict or weak before choosing hypotheses."
        }
      ],
      limitations: [
        "Weak inequalities alone need not imply a strict conclusion.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "rational-bound-positive-denominator",
        "linear-system-bound",
        "natural-linear-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "natural-linear-bound",
      title: "Handle bounded natural subtraction with omega",
      domain: "Inequalities",
      level: "Building block",
      summary: "Keep natural subtraction in the natural-number domain. Supply a bound that rules out truncation in the relevant range.",
      goals: [
        "handle bounded natural subtraction with omega"
      ],
      keywords: [
        "natural",
        "subtraction",
        "omega",
        "inequalities"
      ],
      prefixes: [
        "lean-natural-linear-bound"
      ],
      prerequisites: [
        "Linear natural-number constraints."
      ],
      strategy: "Keep natural subtraction in the natural-number domain. Supply a bound that rules out truncation in the relevant range.",
      steps: [
        "Keep natural subtraction in the natural-number domain.",
        "Supply a bound that rules out truncation in the relevant range."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "omega",
          why: "Solve Presburger arithmetic over naturals/integers, including supported subtraction and remainder constraints."
        }
      ],
      example: "-- Handle bounded natural subtraction with omega.\n-- Keep natural subtraction in the natural-number domain.\ntheorem recipe_natural_linear_bound (n m : \u2115) (h : m + 3 \u2264 n) : 3 \u2264 n - m := by\n  -- Natural subtraction is truncated; omega handles the stated linear bound.\n  omega\n",
      template: "-- Handle bounded natural subtraction with omega.\n-- Keep natural subtraction in the natural-number domain.\ntheorem ${1:recipe_natural_linear_bound} (${2:n} ${3:m} : \u2115) (h : $3 + 3 \u2264 $2) : 3 \u2264 $2 - $3 := by\n  -- Natural subtraction is truncated; omega handles the stated linear bound.\n  omega\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 n, m",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the offset and range conditions; distinguish \u2115 subtraction from \u2124 subtraction."
        }
      ],
      limitations: [
        "Variable multiplication and general exponentiation are not Presburger arithmetic.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "rational-bound-positive-denominator",
        "linear-system-bound",
        "strict-linear-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "square-nonnegative",
      title: "Expose the nonnegativity of a square",
      domain: "Inequalities",
      level: "Building block",
      summary: "Identify a squared real expression as a sign certificate. Apply sq_nonneg without assuming the base is positive.",
      goals: [
        "expose the nonnegativity of a square"
      ],
      keywords: [
        "square",
        "nonnegative",
        "sign certificate",
        "inequalities"
      ],
      prefixes: [
        "lean-square-nonnegative"
      ],
      prerequisites: [
        "A real squared expression."
      ],
      strategy: "Identify a squared real expression as a sign certificate. Apply sq_nonneg without assuming the base is positive.",
      steps: [
        "Identify a squared real expression as a sign certificate.",
        "Apply sq_nonneg without assuming the base is positive."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Expose the nonnegativity of a square.\n-- Identify a squared real expression as a sign certificate.\ntheorem recipe_square_nonnegative (x y : \u211D) : 0 \u2264 (x - y) ^ 2 := by\n  -- A square certificate works without a sign assumption on x - y.\n  exact sq_nonneg (x - y)\n",
      template: "-- Expose the nonnegativity of a square.\n-- Identify a squared real expression as a sign certificate.\ntheorem ${1:recipe_square_nonnegative} (${2:x} ${3:y} : \u211D) : 0 \u2264 ($2 - $3) ^ 2 := by\n  -- A square certificate works without a sign assumption on $2 - $3.\n  exact sq_nonneg ($2 - $3)\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 x, y",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace x - y by the expression appearing in your certificate."
        }
      ],
      limitations: [
        "Odd powers do not satisfy the same unconditional sign statement.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "rational-bound-positive-denominator",
        "linear-system-bound",
        "strict-linear-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "product-nonnegative",
      title: "Propagate sign information through a product",
      domain: "Inequalities",
      level: "Building block",
      summary: "Prove the sign of each factor independently. Combine the sign proofs with mul_nonneg.",
      goals: [
        "propagate sign information through a product"
      ],
      keywords: [
        "product",
        "nonnegative",
        "positivity",
        "inequalities"
      ],
      prefixes: [
        "lean-product-nonnegative"
      ],
      prerequisites: [
        "Nonnegativity of both factors."
      ],
      strategy: "Prove the sign of each factor independently. Combine the sign proofs with mul_nonneg.",
      steps: [
        "Prove the sign of each factor independently.",
        "Combine the sign proofs with mul_nonneg."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Propagate sign information through a product.\n-- Prove the sign of each factor independently.\ntheorem recipe_product_nonnegative (x y : \u211D) (hx : 0 \u2264 x) (hy : 0 \u2264 y) : 0 \u2264 x * y := by\n  -- Both sign hypotheses are used explicitly.\n  exact mul_nonneg hx hy\n",
      template: "-- Propagate sign information through a product.\n-- Prove the sign of each factor independently.\ntheorem ${1:recipe_product_nonnegative} (${2:x} ${3:y} : \u211D) (hx : 0 \u2264 $2) (hy : 0 \u2264 $3) : 0 \u2264 $2 * $3 := by\n  -- Both sign hypotheses are used explicitly.\n  exact mul_nonneg hx hy\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 x, y",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Supply suitable local lemmas for each factor; positive and negative factors need other rules."
        }
      ],
      limitations: [
        "The result does not establish either sign hypothesis.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "rational-bound-positive-denominator",
        "linear-system-bound",
        "strict-linear-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "quadratic-sos-bound",
      title: "Prove a quadratic bound using a square certificate",
      domain: "Inequalities",
      level: "Building block",
      summary: "Rewrite the gap conceptually as a square. Give nlinarith the nonnegativity certificate that makes the inequality follow.",
      goals: [
        "prove a quadratic bound using a square certificate"
      ],
      keywords: [
        "quadratic",
        "sum of squares",
        "polynomial",
        "nlinarith",
        "inequalities"
      ],
      prefixes: [
        "lean-quadratic-sos-bound"
      ],
      prerequisites: [
        "Real variables and an explicit polynomial sign certificate."
      ],
      strategy: "Rewrite the gap conceptually as a square. Give nlinarith the nonnegativity certificate that makes the inequality follow.",
      steps: [
        "Rewrite the gap conceptually as a square.",
        "Give nlinarith the nonnegativity certificate that makes the inequality follow."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "nlinarith",
          why: "Normalize polynomial consequences; additional sign certificates may be necessary."
        }
      ],
      example: "-- Prove a quadratic bound using a square certificate.\n-- Rewrite the gap conceptually as a square.\ntheorem recipe_quadratic_sos_bound (x y : \u211D) : 2 * x * y \u2264 x ^ 2 + y ^ 2 := by\n  -- Supply the missing nonlinear sign fact, not just the target polynomial.\n  nlinarith [sq_nonneg (x - y)]\n",
      template: "-- Prove a quadratic bound using a square certificate.\n-- Rewrite the gap conceptually as a square.\ntheorem ${1:recipe_quadratic_sos_bound} (${2:x} ${3:y} : \u211D) : 2 * $2 * $3 \u2264 $2 ^ 2 + $3 ^ 2 := by\n  -- Supply the missing nonlinear sign fact, not just the target polynomial.\n  nlinarith [sq_nonneg ($2 - $3)]\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 x, y",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For a new quadratic form, find the corresponding square decomposition rather than changing coefficients blindly."
        }
      ],
      limitations: [
        "Not every nonnegative polynomial is handled by this single-square pattern.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "rational-bound-positive-denominator",
        "linear-system-bound",
        "strict-linear-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "absolute-value-interval",
      title: "Convert a two-sided bound into an absolute-value bound",
      domain: "Inequalities",
      level: "Building block",
      summary: "Treat an absolute-value upper bound as a pair of order obligations. Prove the lower and upper sides separately.",
      goals: [
        "convert a two-sided bound into an absolute-value bound"
      ],
      keywords: [
        "absolute value",
        "interval",
        "two-sided",
        "inequalities"
      ],
      prefixes: [
        "lean-absolute-value-interval"
      ],
      prerequisites: [
        "A symmetric two-sided interval bound."
      ],
      strategy: "Treat an absolute-value upper bound as a pair of order obligations. Prove the lower and upper sides separately.",
      steps: [
        "Treat an absolute-value upper bound as a pair of order obligations.",
        "Prove the lower and upper sides separately."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Convert a two-sided bound into an absolute-value bound.\n-- Treat an absolute-value upper bound as a pair of order obligations.\ntheorem recipe_absolute_value_interval (x a : \u211D) (hl : -a \u2264 x) (hu : x \u2264 a) : |x| \u2264 a := by\n  -- abs_le packages exactly these two inequalities.\n  exact abs_le.mpr \u27E8hl, hu\u27E9\n",
      template: "-- Convert ${3:a} two-sided bound into an absolute-value bound.\n-- Treat an absolute-value upper bound as $3 pair of order obligations.\ntheorem ${1:recipe_absolute_value_interval} (${2:x} $3 : \u211D) (hl : -$3 \u2264 $2) (hu : $2 \u2264 $3) : |$2| \u2264 $3 := by\n  -- abs_le packages exactly these two inequalities.\n  exact abs_le.mpr \u27E8hl, hu\u27E9\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 x, a",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the centered expression, for example x - c, and establish both sides."
        }
      ],
      limitations: [
        "A one-sided bound alone does not control the absolute value.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "rational-bound-positive-denominator",
        "linear-system-bound",
        "strict-linear-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "triangle-bound",
      title: "Bound the absolute value of a sum",
      domain: "Inequalities",
      level: "Building block",
      summary: "Introduce the triangle inequality for the actual expressions. Combine it with the separate error budgets.",
      goals: [
        "bound the absolute value of a sum"
      ],
      keywords: [
        "triangle",
        "error bound",
        "absolute value",
        "inequalities"
      ],
      prefixes: [
        "lean-triangle-bound"
      ],
      prerequisites: [
        "Bounds on the absolute values of both summands."
      ],
      strategy: "Introduce the triangle inequality for the actual expressions. Combine it with the separate error budgets.",
      steps: [
        "Introduce the triangle inequality for the actual expressions.",
        "Combine it with the separate error budgets."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "linarith",
          why: "Derive a linear arithmetic consequence of the available inequalities."
        },
        {
          name: "have",
          why: "Name an intermediate fact so the mathematical dependency is visible."
        }
      ],
      example: "-- Bound the absolute value of a sum.\n-- Introduce the triangle inequality for the actual expressions.\ntheorem recipe_triangle_bound (x y a b : \u211D) (hx : |x| \u2264 a) (hy : |y| \u2264 b) : |x + y| \u2264 a + b := by\n  -- First use an analytic/algebraic library inequality, then arithmetic.\n  have htriangle := abs_add_le x y\n  linarith\n",
      template: "-- Bound the absolute value of ${4:a} sum.\n-- Introduce the triangle inequality for the actual expressions.\ntheorem ${1:recipe_triangle_bound} (${2:x} ${3:y} $4 ${5:b} : \u211D) (hx : |$2| \u2264 $4) (hy : |$3| \u2264 $5) : |$2 + $3| \u2264 $4 + $5 := by\n  -- First use an analytic/algebraic library inequality, then arithmetic.\n  have htriangle := abs_add_le $2 $3\n  linarith\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 x, y, a, b",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the summands and error budgets; iterate the argument for more terms."
        }
      ],
      limitations: [
        "This is an upper bound, not an identity or a sharpness claim.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "rational-bound-positive-denominator",
        "linear-system-bound",
        "strict-linear-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "sum-upper-bounds",
      title: "Combine separate additive upper bounds",
      domain: "Inequalities",
      level: "Building block",
      summary: "Keep the two component estimates separate. Add the inequalities in an ordered additive structure.",
      goals: [
        "combine separate additive upper bounds"
      ],
      keywords: [
        "sum",
        "upper bound",
        "add inequalities",
        "inequalities"
      ],
      prefixes: [
        "lean-sum-upper-bounds"
      ],
      prerequisites: [
        "Two upper bounds in the same ordered type."
      ],
      strategy: "Keep the two component estimates separate. Add the inequalities in an ordered additive structure.",
      steps: [
        "Keep the two component estimates separate.",
        "Add the inequalities in an ordered additive structure."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Combine separate additive upper bounds.\n-- Keep the two component estimates separate.\ntheorem recipe_sum_upper_bounds (x y a b : \u211D) (hx : x \u2264 a) (hy : y \u2264 b) : x + y \u2264 a + b := by\n  -- Each summand is compared with its own upper bound.\n  exact add_le_add hx hy\n",
      template: "-- Combine separate additive upper bounds.\n-- Keep the two component estimates separate.\ntheorem ${1:recipe_sum_upper_bounds} (${2:x} ${3:y} ${4:a} ${5:b} : \u211D) (hx : $2 \u2264 $4) (hy : $3 \u2264 $5) : $2 + $3 \u2264 $4 + $5 := by\n  -- Each summand is compared with its own upper bound.\n  exact add_le_add hx hy\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 x, y, a, b",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace each component with the estimate established earlier in your proof."
        }
      ],
      limitations: [
        "Product estimates also need sign information.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "rational-bound-positive-denominator",
        "linear-system-bound",
        "strict-linear-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "positive-ratio",
      title: "Prove positivity of a quotient",
      domain: "Inequalities",
      level: "Building block",
      summary: "Establish strict positivity of numerator and denominator. Apply the quotient sign rule.",
      goals: [
        "prove positivity of a quotient"
      ],
      keywords: [
        "quotient",
        "ratio",
        "positive",
        "denominator",
        "inequalities"
      ],
      prefixes: [
        "lean-positive-ratio"
      ],
      prerequisites: [
        "Strictly positive real numerator and denominator."
      ],
      strategy: "Establish strict positivity of numerator and denominator. Apply the quotient sign rule.",
      steps: [
        "Establish strict positivity of numerator and denominator.",
        "Apply the quotient sign rule."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        },
        {
          name: "positivity",
          why: "Prove a supported sign goal from the expression structure and hypotheses."
        }
      ],
      example: "-- Prove positivity of a quotient.\n-- Establish strict positivity of numerator and denominator.\ntheorem recipe_positive_ratio (x y : \u211D) (hx : 0 < x) (hy : 0 < y) : 0 < x / y := by\n  -- Strict positivity excludes a zero denominator.\n  exact div_pos hx hy\n",
      template: "-- Prove positivity of a quotient.\n-- Establish strict positivity of numerator and denominator.\ntheorem ${1:recipe_positive_ratio} (${2:x} ${3:y} : \u211D) (hx : 0 < $2) (hy : 0 < $3) : 0 < $2 / $3 := by\n  -- Strict positivity excludes a zero denominator.\n  exact div_pos hx hy\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 x, y",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "If either input can vanish, use a nonnegative version and revise the conclusion."
        }
      ],
      limitations: [
        "A denominator that is merely nonzero has no fixed sign.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "rational-bound-positive-denominator",
        "linear-system-bound",
        "strict-linear-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "reciprocal-order",
      title: "Reverse order when taking positive reciprocals",
      domain: "Inequalities",
      level: "Building block",
      summary: "Prove positivity of the smaller denominator. Use the order-reversing reciprocal theorem on the positive domain.",
      goals: [
        "reverse order when taking positive reciprocals"
      ],
      keywords: [
        "reciprocal",
        "inverse",
        "order",
        "inequalities"
      ],
      prefixes: [
        "lean-reciprocal-order"
      ],
      prerequisites: [
        "0 < a and a \u2264 b."
      ],
      strategy: "Prove positivity of the smaller denominator. Use the order-reversing reciprocal theorem on the positive domain.",
      steps: [
        "Prove positivity of the smaller denominator.",
        "Use the order-reversing reciprocal theorem on the positive domain."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Reverse order when taking positive reciprocals.\n-- Prove positivity of the smaller denominator.\ntheorem recipe_reciprocal_order (a b : \u211D) (ha : 0 < a) (hab : a \u2264 b) : 1 / b \u2264 1 / a := by\n  -- The reciprocal map reverses order on the positive half-line.\n  exact one_div_le_one_div_of_le ha hab\n",
      template: "-- Reverse order when taking positive reciprocals.\n-- Prove positivity of the smaller denominator.\ntheorem ${1:recipe_reciprocal_order} (${2:a} ${3:b} : \u211D) (ha : 0 < $2) (hab : $2 \u2264 $3) : 1 / $3 \u2264 1 / $2 := by\n  -- The reciprocal map reverses order on the positive half-line.\n  exact one_div_le_one_div_of_le ha hab\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 a, b",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Keep the positivity side condition when substituting more complicated denominators."
        }
      ],
      limitations: [
        "Reciprocals across zero cannot be compared by this rule.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "rational-bound-positive-denominator",
        "linear-system-bound",
        "strict-linear-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "cross-multiply-positive",
      title: "Compare two fractions using positive denominators",
      domain: "Inequalities",
      level: "Building block",
      summary: "Prove both denominator signs before cross multiplication. Use the equivalent cross-product inequality as the certificate.",
      goals: [
        "compare two fractions using positive denominators"
      ],
      keywords: [
        "fractions",
        "cross multiplication",
        "denominators",
        "inequalities"
      ],
      prefixes: [
        "lean-cross-multiply-positive"
      ],
      prerequisites: [
        "Two strictly positive denominators and a cross-product bound."
      ],
      strategy: "Prove both denominator signs before cross multiplication. Use the equivalent cross-product inequality as the certificate.",
      steps: [
        "Prove both denominator signs before cross multiplication.",
        "Use the equivalent cross-product inequality as the certificate."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Compare two fractions using positive denominators.\n-- Prove both denominator signs before cross multiplication.\ntheorem recipe_cross_multiply_positive (a b c d : \u211D) (hb : 0 < b) (hd : 0 < d) (h : a * d \u2264 c * b) : a / b \u2264 c / d := by\n  -- Positivity justifies preserving the comparison direction.\n  exact (div_le_div_iff\u2080 hb hd).mpr h\n",
      template: "-- Compare two fractions using positive denominators.\n-- Prove both denominator signs before cross multiplication.\ntheorem ${1:recipe_cross_multiply_positive} (${2:a} ${3:b} ${4:c} ${5:d} : \u211D) (hb : 0 < $3) (hd : 0 < $5) (h : $2 * $5 \u2264 $4 * $3) : $2 / $3 \u2264 $4 / $5 := by\n  -- Positivity justifies preserving the comparison direction.\n  exact (div_le_div_iff\u2080 hb hd).mpr h\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 a, b, c, d",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace both fractions and prove the new cross-product inequality separately."
        }
      ],
      limitations: [
        "For negative denominators the orientation changes.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "rational-bound-positive-denominator",
        "linear-system-bound",
        "strict-linear-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "convex-combination-bound",
      title: "Bound a convex combination by a common ceiling",
      domain: "Inequalities",
      level: "Workflow",
      summary: "Express the desired bound using weighted gaps to the ceiling. Prove both weights nonnegative and supply those certificates.",
      goals: [
        "bound a convex combination by a common ceiling"
      ],
      keywords: [
        "convex combination",
        "weighted average",
        "polynomial",
        "inequalities"
      ],
      prefixes: [
        "lean-convex-combination-bound"
      ],
      prerequisites: [
        "A weight in [0,1] and a common upper bound."
      ],
      strategy: "Express the desired bound using weighted gaps to the ceiling. Prove both weights nonnegative and supply those certificates.",
      steps: [
        "Express the desired bound using weighted gaps to the ceiling.",
        "Prove both weights nonnegative and supply those certificates."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "nlinarith",
          why: "Normalize polynomial consequences; additional sign certificates may be necessary."
        },
        {
          name: "have",
          why: "Name an intermediate fact so the mathematical dependency is visible."
        }
      ],
      example: "-- Bound a convex combination by a common ceiling.\n-- Express the desired bound using weighted gaps to the ceiling.\ntheorem recipe_convex_combination_bound (x y t M : \u211D) (hx : x \u2264 M) (hy : y \u2264 M) (ht : 0 \u2264 t) (ht\u2081 : t \u2264 1) : t * x + (1 - t) * y \u2264 M := by\n  -- Supply weighted nonnegative gaps explicitly.\n  have h\u2081 := mul_nonneg ht (sub_nonneg.mpr hx)\n  have h\u2082 := mul_nonneg (sub_nonneg.mpr ht\u2081) (sub_nonneg.mpr hy)\n  nlinarith\n",
      template: "-- Bound a convex combination by a common ceiling.\n-- Express the desired bound using weighted gaps to the ceiling.\ntheorem ${1:recipe_convex_combination_bound} (${2:x} ${3:y} ${4:t} ${5:M} : \u211D) (hx : $2 \u2264 $5) (hy : $3 \u2264 $5) (ht : 0 \u2264 $4) (ht\u2081 : $4 \u2264 1) : $4 * $2 + (1 - $4) * $3 \u2264 $5 := by\n  -- Supply weighted nonnegative gaps explicitly.\n  have h\u2081 := mul_nonneg ht (sub_nonneg.mpr hx)\n  have h\u2082 := mul_nonneg (sub_nonneg.mpr ht\u2081) (sub_nonneg.mpr hy)\n  nlinarith\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 x, y, t, M",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the endpoints or ceiling; retain both weight constraints."
        }
      ],
      limitations: [
        "Extrapolation outside [0,1] does not preserve this bound.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "rational-bound-positive-denominator",
        "linear-system-bound",
        "strict-linear-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "minimum-bound",
      title: "Prove an upper bound by the minimum of two quantities",
      domain: "Inequalities",
      level: "Building block",
      summary: "Split a minimum upper target into its two defining order constraints. Reuse separately proved estimates.",
      goals: [
        "prove an upper bound by the minimum of two quantities"
      ],
      keywords: [
        "minimum",
        "min",
        "combine bounds",
        "inequalities"
      ],
      prefixes: [
        "lean-minimum-bound"
      ],
      prerequisites: [
        "Two bounds on the same quantity."
      ],
      strategy: "Split a minimum upper target into its two defining order constraints. Reuse separately proved estimates.",
      steps: [
        "Split a minimum upper target into its two defining order constraints.",
        "Reuse separately proved estimates."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Prove an upper bound by the minimum of two quantities.\n-- Split a minimum upper target into its two defining order constraints.\ntheorem recipe_minimum_bound (x a b : \u211D) (ha : x \u2264 a) (hb : x \u2264 b) : x \u2264 min a b := by\n  -- The minimum goal is equivalent to both component comparisons.\n  exact le_min ha hb\n",
      template: "-- Prove an upper bound by the minimum of two quantities.\n-- Split ${3:a} minimum upper target into its two defining order constraints.\ntheorem ${1:recipe_minimum_bound} (${2:x} $3 ${4:b} : \u211D) (ha : $2 \u2264 $3) (hb : $2 \u2264 $4) : $2 \u2264 min $3 $4 := by\n  -- The minimum goal is equivalent to both component comparisons.\n  exact le_min ha hb\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 x, a, b",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "When using max instead, check the direction and the appropriate order rule."
        }
      ],
      limitations: [
        "Do not substitute maximum for minimum without changing the argument.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "rational-bound-positive-denominator",
        "linear-system-bound",
        "strict-linear-bound"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "analytic-bound-library-transfer",
      title: "Build an exponential bound from a library inequality",
      domain: "Integrals & series",
      summary: "Combine a global analytic theorem with an application-specific linear hypothesis, rather than asking polynomial automation to reason about exp.",
      goals: [
        "prove an analytic bound using Mathlib",
        "lower bound an exponential",
        "combine an analytic theorem with arithmetic"
      ],
      keywords: [
        "analysis",
        "analytic",
        "exponential",
        "exp",
        "estimate",
        "tangent",
        "bound",
        "library theorem",
        "linarith"
      ],
      prefixes: [
        "lean-exp-bound"
      ],
      prerequisites: [
        "A real variable and an explicit hypothesis, here 3 \u2264 x.",
        "An applicable analytic theorem, here Real.add_one_le_exp."
      ],
      strategy: "Separate the analytic fact from the arithmetic consequence. Mathlib supplies x + 1 \u2264 exp x; linarith combines this inequality with 3 \u2264 x to prove 4 \u2264 exp x. Polynomial automation does not derive the exponential theorem.",
      steps: [
        "Import the file providing the exponential inequality and the arithmetic tactic.",
        "Instantiate Real.add_one_le_exp at the actual real argument.",
        "Pass the resulting inequality and the application hypothesis to linarith.",
        "For a different special function, locate and verify a matching theorem, including its domain restrictions."
      ],
      imports: [
        "Mathlib.Analysis.Complex.Exponential",
        "Mathlib.Tactic.Linarith"
      ],
      tactics: [
        {
          name: "have hanalytic := Real.add_one_le_exp x",
          why: "Introduces the proven analytic lower estimate."
        },
        {
          name: "linarith",
          why: "Solves the remaining linear consequence, treating exp x as an expression constrained by hanalytic."
        }
      ],
      example: "-- Separate the analytic theorem from the application-specific arithmetic.\ntheorem exponential_lower_bound (x : \u211D) (hx : 3 \u2264 x) : 4 \u2264 Real.exp x := by\n  -- The analytic content comes from Mathlib, not from linarith.\n  have hanalytic : x + 1 \u2264 Real.exp x := Real.add_one_le_exp x\n  -- Combine x \u2265 3 with exp x \u2265 x + 1.\n  linarith\n",
      template: "-- Separate the analytic theorem from the application-specific arithmetic.\ntheorem ${1:exponential_lower_bound} (${2:x} : \u211D) (hx : ${3:3} \u2264 $2) : ${4:4} \u2264 Real.exp $2 := by\n  -- The analytic content comes from Mathlib, not from linarith.\n  have hanalytic : $2 + 1 \u2264 Real.exp $2 := Real.add_one_le_exp $2\n  -- Combine x \u2265 3 with exp x \u2265 x + 1.\n  linarith\n",
      adaptations: [
        {
          parameter: "1\u20132 \xB7 names",
          instruction: "Choose a theorem name and argument name."
        },
        {
          parameter: "3\u20134 \xB7 thresholds",
          instruction: "Set an input lower bound A and a desired output bound B with B \u2264 A + 1. Update the explanatory comment. Larger B may be mathematically valid but require a stronger analytic theorem."
        },
        {
          parameter: "Analytic estimate",
          instruction: "For a different function or sharper bound, replace hanalytic by an established theorem with all its side conditions proved."
        }
      ],
      limitations: [
        "This is a theorem-composition workflow, not automatic discovery of sharp analytic bounds.",
        "The template does not supply interval arithmetic or numerical error control for arbitrary transcendental computations."
      ],
      related: [
        "rational-bound-positive-denominator",
        "integral-additivity",
        "integral-constant"
      ],
      references: [
        {
          label: "Mathlib exponential inequalities",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Analysis/Complex/Exponential.lean"
        }
      ],
      level: "Building block"
    },
    {
      id: "integral-additivity",
      title: "Split an interval integral of a sum",
      domain: "Integrals & series",
      level: "Building block",
      summary: "Prove interval integrability of each summand. Apply linearity only after those obligations are available.",
      goals: [
        "split an interval integral of a sum"
      ],
      keywords: [
        "integral",
        "additivity",
        "integrable",
        "integrals & series"
      ],
      prefixes: [
        "lean-integral-additivity"
      ],
      prerequisites: [
        "IntervalIntegrable witnesses for both real functions."
      ],
      strategy: "Prove interval integrability of each summand. Apply linearity only after those obligations are available.",
      steps: [
        "Prove interval integrability of each summand.",
        "Apply linearity only after those obligations are available."
      ],
      imports: [
        "Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic",
        "Mathlib.Analysis.SpecificLimits.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Split an interval integral of a sum.\n-- Prove interval integrability of each summand.\ntheorem recipe_integral_additivity (f g : \u211D \u2192 \u211D) (a b : \u211D) (hf : IntervalIntegrable f MeasureTheory.volume a b) (hg : IntervalIntegrable g MeasureTheory.volume a b) : (\u222B x in a..b, (f x + g x)) = (\u222B x in a..b, f x) + \u222B x in a..b, g x := by\n  -- Integrability of both terms is required by additivity.\n  exact intervalIntegral.integral_add hf hg\n",
      template: "-- Split an interval integral of ${4:a} sum.\n-- Prove interval integrability of each summand.\ntheorem ${1:recipe_integral_additivity} (${2:f} ${3:g} : \u211D \u2192 \u211D) ($4 ${5:b} : \u211D) (hf : IntervalIntegrable $2 MeasureTheory.volume $4 $5) (hg : IntervalIntegrable $3 MeasureTheory.volume $4 $5) : (\u222B x in $4..$5, ($2 x + $3 x)) = (\u222B x in $4..$5, $2 x) + \u222B x in $4..$5, $3 x := by\n  -- Integrability of both terms is required by additivity.\n  exact intervalIntegral.integral_add hf hg\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, g, a, b",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Construct the witnesses from continuity or an appropriate integrability theorem."
        }
      ],
      limitations: [
        "The totalized integral notation does not make linearity unconditional.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "analytic-bound-library-transfer",
        "integral-constant",
        "integral-nonnegative"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/MeasureTheory/Integral/IntervalIntegral/Basic.lean"
        }
      ]
    },
    {
      id: "integral-constant",
      title: "Evaluate a constant interval integral",
      domain: "Integrals & series",
      level: "Building block",
      summary: "Use the constant-integral theorem instead of numerical quadrature. Interpret the interval orientation through the signed length b - a.",
      goals: [
        "evaluate a constant interval integral"
      ],
      keywords: [
        "integral",
        "constant",
        "interval",
        "integrals & series"
      ],
      prefixes: [
        "lean-integral-constant"
      ],
      prerequisites: [
        "A constant real integrand."
      ],
      strategy: "Use the constant-integral theorem instead of numerical quadrature. Interpret the interval orientation through the signed length b - a.",
      steps: [
        "Use the constant-integral theorem instead of numerical quadrature.",
        "Interpret the interval orientation through the signed length b - a."
      ],
      imports: [
        "Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic",
        "Mathlib.Analysis.SpecificLimits.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "simpa",
          why: "Normalize both the available theorem and target before matching them."
        }
      ],
      example: "-- Evaluate a constant interval integral.\n-- Use the constant-integral theorem instead of numerical quadrature.\ntheorem recipe_integral_constant (a b c : \u211D) : (\u222B _x in a..b, c) = (b - a) * c := by\n  -- The interval orientation is encoded by b-a.\n  simpa using (intervalIntegral.integral_const c (a := a) (b := b))\n",
      template: "-- Evaluate ${2:a} constant interval integral.\n-- Use the constant-integral theorem instead of numerical quadrature.\ntheorem ${1:recipe_integral_constant} ($2 ${3:b} ${4:c} : \u211D) : (\u222B _x in $2..$3, $4) = ($3 - $2) * $4 := by\n  -- The interval orientation is encoded by $3-$2.\n  simpa using (intervalIntegral.integral_const $4 ($2 := $2) ($3 := $3))\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 a, b, c",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For a variable integrand, first establish a genuine identity or comparison with a constant."
        }
      ],
      limitations: [
        "A reversed interval produces the corresponding sign change.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "analytic-bound-library-transfer",
        "integral-additivity",
        "integral-nonnegative"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/MeasureTheory/Integral/IntervalIntegral/Basic.lean"
        }
      ]
    },
    {
      id: "integral-nonnegative",
      title: "Transfer pointwise nonnegativity to an interval integral",
      domain: "Integrals & series",
      level: "Building block",
      summary: "Fix the interval orientation before applying a sign theorem. Supply pointwise nonnegativity of the integrand.",
      goals: [
        "transfer pointwise nonnegativity to an interval integral"
      ],
      keywords: [
        "integral",
        "nonnegative",
        "sign",
        "integrals & series"
      ],
      prefixes: [
        "lean-integral-nonnegative"
      ],
      prerequisites: [
        "Ordered endpoints and a nonnegative real integrand."
      ],
      strategy: "Fix the interval orientation before applying a sign theorem. Supply pointwise nonnegativity of the integrand.",
      steps: [
        "Fix the interval orientation before applying a sign theorem.",
        "Supply pointwise nonnegativity of the integrand."
      ],
      imports: [
        "Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic",
        "Mathlib.Analysis.SpecificLimits.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Transfer pointwise nonnegativity to an interval integral.\n-- Fix the interval orientation before applying a sign theorem.\ntheorem recipe_integral_nonnegative (f : \u211D \u2192 \u211D) (a b : \u211D) (hab : a \u2264 b) (hf : \u2200 x, 0 \u2264 f x) : 0 \u2264 \u222B x in a..b, f x := by\n  -- The endpoint order controls the orientation of the interval integral.\n  exact intervalIntegral.integral_nonneg_of_forall hab hf\n",
      template: "-- Transfer pointwise nonnegativity to an interval integral.\n-- Fix the interval orientation before applying ${3:a} sign theorem.\ntheorem ${1:recipe_integral_nonnegative} (${2:f} : \u211D \u2192 \u211D) ($3 ${4:b} : \u211D) (hab : $3 \u2264 $4) (hf : \u2200 x, 0 \u2264 $2 x) : 0 \u2264 \u222B x in $3..$4, $2 x := by\n  -- The endpoint order controls the orientation of the interval integral.\n  exact intervalIntegral.integral_nonneg_of_forall hab hf\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, a, b",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "If the sign proof holds only on the interval, use the interval-restricted variant."
        }
      ],
      limitations: [
        "For a finite-valued quantitative estimate, also establish the integrability appropriate to your application.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "analytic-bound-library-transfer",
        "integral-additivity",
        "integral-constant"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/MeasureTheory/Integral/IntervalIntegral/Basic.lean"
        }
      ]
    },
    {
      id: "integral-comparison",
      title: "Compare interval integrals of ordered functions",
      domain: "Integrals & series",
      level: "Workflow",
      summary: "Prove both integrability statements and the pointwise comparison. Transfer the comparison through the correctly oriented interval integral.",
      goals: [
        "compare interval integrals of ordered functions"
      ],
      keywords: [
        "integral",
        "comparison",
        "estimate",
        "integrals & series"
      ],
      prefixes: [
        "lean-integral-comparison"
      ],
      prerequisites: [
        "Ordered endpoints, integrable functions and a comparison."
      ],
      strategy: "Prove both integrability statements and the pointwise comparison. Transfer the comparison through the correctly oriented interval integral.",
      steps: [
        "Prove both integrability statements and the pointwise comparison.",
        "Transfer the comparison through the correctly oriented interval integral."
      ],
      imports: [
        "Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic",
        "Mathlib.Analysis.SpecificLimits.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Compare interval integrals of ordered functions.\n-- Prove both integrability statements and the pointwise comparison.\ntheorem recipe_integral_comparison (f g : \u211D \u2192 \u211D) (a b : \u211D) (hab : a \u2264 b) (hf : IntervalIntegrable f MeasureTheory.volume a b) (hg : IntervalIntegrable g MeasureTheory.volume a b) (hle : \u2200 x, f x \u2264 g x) : (\u222B x in a..b, f x) \u2264 \u222B x in a..b, g x := by\n  -- Comparison requires both orientation and integrability inputs.\n  exact intervalIntegral.integral_mono hab hf hg hle\n",
      template: "-- Compare interval integrals of ordered functions.\n-- Prove both integrability statements and the pointwise comparison.\ntheorem ${1:recipe_integral_comparison} (${2:f} ${3:g} : \u211D \u2192 \u211D) (${4:a} ${5:b} : \u211D) (hab : $4 \u2264 $5) (hf : IntervalIntegrable $2 MeasureTheory.volume $4 $5) (hg : IntervalIntegrable $3 MeasureTheory.volume $4 $5) (hle : \u2200 x, $2 x \u2264 $3 x) : (\u222B x in $4..$5, $2 x) \u2264 \u222B x in $4..$5, $3 x := by\n  -- Comparison requires both orientation and integrability inputs.\n  exact intervalIntegral.integral_mono hab hf hg hle\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, g, a, b",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the upper function with an explicitly integrable envelope."
        }
      ],
      limitations: [
        "Without integrability, totalized integrals do not support this naive comparison rule.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "analytic-bound-library-transfer",
        "integral-additivity",
        "integral-constant"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/MeasureTheory/Integral/IntervalIntegral/Basic.lean"
        }
      ]
    },
    {
      id: "geometric-series-sum",
      title: "Evaluate a real geometric series inside its convergence domain",
      domain: "Integrals & series",
      level: "Building block",
      summary: "Establish the convergence-domain inequalities for the ratio. Apply the geometric-series identity with those hypotheses.",
      goals: [
        "evaluate a real geometric series inside its convergence domain"
      ],
      keywords: [
        "series",
        "geometric",
        "tsum",
        "convergence",
        "integrals & series"
      ],
      prefixes: [
        "lean-geometric-series-sum"
      ],
      prerequisites: [
        "A real ratio in [0,1)."
      ],
      strategy: "Establish the convergence-domain inequalities for the ratio. Apply the geometric-series identity with those hypotheses.",
      steps: [
        "Establish the convergence-domain inequalities for the ratio.",
        "Apply the geometric-series identity with those hypotheses."
      ],
      imports: [
        "Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic",
        "Mathlib.Analysis.SpecificLimits.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Evaluate a real geometric series inside its convergence domain.\n-- Establish the convergence-domain inequalities for the ratio.\ntheorem recipe_geometric_series_sum (r : \u211D) (hr\u2080 : 0 \u2264 r) (hr\u2081 : r < 1) : (\u2211' n : \u2115, r ^ n) = (1 - r)\u207B\xB9 := by\n  -- Convergence is ensured by the explicit ratio constraints.\n  exact tsum_geometric_of_lt_one hr\u2080 hr\u2081\n",
      template: "-- Evaluate a real geometric series inside its convergence domain.\n-- Establish the convergence-domain inequalities for the ratio.\ntheorem ${1:recipe_geometric_series_sum} (${2:r} : \u211D) (hr\u2080 : 0 \u2264 $2) (hr\u2081 : $2 < 1) : (\u2211' n : \u2115, $2 ^ n) = (1 - $2)\u207B\xB9 := by\n  -- Convergence is ensured by the explicit ratio constraints.\n  exact tsum_geometric_of_lt_one hr\u2080 hr\u2081\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 r",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For negative ratios, use the absolute-value convergence formulation instead."
        }
      ],
      limitations: [
        "The denominator formula cannot be used for a divergent series.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "analytic-bound-library-transfer",
        "integral-additivity",
        "integral-constant"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/MeasureTheory/Integral/IntervalIntegral/Basic.lean"
        }
      ]
    },
    {
      id: "series-nonnegative",
      title: "Prove nonnegativity of a real infinite sum",
      domain: "Integrals & series",
      level: "Building block",
      summary: "Provide nonnegativity of every term. Apply the sign theorem for the real tsum operator.",
      goals: [
        "prove nonnegativity of a real infinite sum"
      ],
      keywords: [
        "series",
        "nonnegative",
        "tsum",
        "integrals & series"
      ],
      prefixes: [
        "lean-series-nonnegative"
      ],
      prerequisites: [
        "A pointwise nonnegative real sequence."
      ],
      strategy: "Provide nonnegativity of every term. Apply the sign theorem for the real tsum operator.",
      steps: [
        "Provide nonnegativity of every term.",
        "Apply the sign theorem for the real tsum operator."
      ],
      imports: [
        "Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic",
        "Mathlib.Analysis.SpecificLimits.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Prove nonnegativity of a real infinite sum.\n-- Provide nonnegativity of every term.\ntheorem recipe_series_nonnegative (f : \u2115 \u2192 \u211D) (hf : \u2200 n, 0 \u2264 f n) : 0 \u2264 \u2211' n : \u2115, f n := by\n  -- This is a sign theorem for Lean's totalized tsum.\n  exact tsum_nonneg hf\n",
      template: "-- Prove nonnegativity of a real infinite sum.\n-- Provide nonnegativity of every term.\ntheorem ${1:recipe_series_nonnegative} (${2:f} : \u2115 \u2192 \u211D) (hf : \u2200 n, 0 \u2264 $2 n) : 0 \u2264 \u2211' n : \u2115, $2 n := by\n  -- This is a sign theorem for Lean's totalized tsum.\n  exact tsum_nonneg hf\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Prove Summable f separately whenever the claim is meant as a convergent-series value."
        }
      ],
      limitations: [
        "Lean's tsum is totalized; this sign theorem alone is not a convergence proof.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "analytic-bound-library-transfer",
        "integral-additivity",
        "integral-constant"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/MeasureTheory/Integral/IntervalIntegral/Basic.lean"
        }
      ]
    },
    {
      id: "series-comparison-summability",
      title: "Prove summability by a nonnegative majorant",
      domain: "Integrals & series",
      level: "Workflow",
      summary: "Find a summable upper envelope and prove the termwise sign bounds. Use the comparison test to establish summability of the smaller sequence.",
      goals: [
        "prove summability by a nonnegative majorant"
      ],
      keywords: [
        "series",
        "comparison",
        "summable",
        "majorant",
        "integrals & series"
      ],
      prefixes: [
        "lean-series-comparison-summability"
      ],
      prerequisites: [
        "Nonnegative target terms and a proved summable majorant."
      ],
      strategy: "Find a summable upper envelope and prove the termwise sign bounds. Use the comparison test to establish summability of the smaller sequence.",
      steps: [
        "Find a summable upper envelope and prove the termwise sign bounds.",
        "Use the comparison test to establish summability of the smaller sequence."
      ],
      imports: [
        "Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic",
        "Mathlib.Analysis.SpecificLimits.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        },
        {
          name: "have",
          why: "Name an intermediate fact so the mathematical dependency is visible."
        }
      ],
      example: "-- Prove summability by a nonnegative majorant.\n-- Find a summable upper envelope and prove the termwise sign bounds.\ntheorem recipe_series_comparison_summability (f g : \u2115 \u2192 \u211D) (hf : \u2200 n, 0 \u2264 f n) (hfg : \u2200 n, f n \u2264 g n) (hg : Summable g) : Summable f := by\n  -- The majorant must already have a summability proof.\n  exact Summable.of_nonneg_of_le hf hfg hg\n",
      template: "-- Prove summability by a nonnegative majorant.\n-- Find a summable upper envelope and prove the termwise sign bounds.\ntheorem ${1:recipe_series_comparison_summability} (${2:f} ${3:g} : \u2115 \u2192 \u211D) (hf : \u2200 n, 0 \u2264 $2 n) (hfg : \u2200 n, $2 n \u2264 $3 n) (hg : Summable $3) : Summable $2 := by\n  -- The majorant must already have a summability proof.\n  exact Summable.of_nonneg_of_le hf hfg hg\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, g",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Choose a geometric or other established majorant and prove the actual inequalities."
        }
      ],
      limitations: [
        "A bound by a nonsummable sequence does not establish convergence.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "analytic-bound-library-transfer",
        "integral-additivity",
        "integral-constant"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/MeasureTheory/Integral/IntervalIntegral/Basic.lean"
        }
      ]
    },
    {
      id: "limit-addition",
      title: "Combine two convergent sequences by addition",
      domain: "Limits & continuity",
      level: "Building block",
      summary: "Keep the source filter consistent across the two limits. Apply continuity of addition through the Tendsto API.",
      goals: [
        "combine two convergent sequences by addition"
      ],
      keywords: [
        "limit",
        "sequence",
        "addition",
        "convergence",
        "limits & continuity"
      ],
      prefixes: [
        "lean-limit-addition"
      ],
      prerequisites: [
        "Two real sequences with established limits."
      ],
      strategy: "Keep the source filter consistent across the two limits. Apply continuity of addition through the Tendsto API.",
      steps: [
        "Keep the source filter consistent across the two limits.",
        "Apply continuity of addition through the Tendsto API."
      ],
      imports: [
        "Mathlib.Topology.Instances.Real.Lemmas",
        "Mathlib.Topology.MetricSpace.Pseudo.Lemmas",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Combine two convergent sequences by addition.\n-- Keep the source filter consistent across the two limits.\ntheorem recipe_limit_addition (u v : \u2115 \u2192 \u211D) (a b : \u211D) (hu : Filter.Tendsto u Filter.atTop (nhds a)) (hv : Filter.Tendsto v Filter.atTop (nhds b)) : Filter.Tendsto (fun n => u n + v n) Filter.atTop (nhds (a + b)) := by\n  -- Both limits must use the same source filter.\n  exact hu.add hv\n",
      template: "-- Combine two convergent sequences by addition.\n-- Keep the source filter consistent across the two limits.\ntheorem ${1:recipe_limit_addition} (${2:u} ${3:v} : \u2115 \u2192 \u211D) (${4:a} ${5:b} : \u211D) (hu : Filter.Tendsto $2 Filter.atTop (nhds $4)) (hv : Filter.Tendsto $3 Filter.atTop (nhds $5)) : Filter.Tendsto (fun n => $2 n + $3 n) Filter.atTop (nhds ($4 + $5)) := by\n  -- Both limits must use the same source filter.\n  exact hu.add hv\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 u, v, a, b",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the sequences and limits; prove their convergence independently."
        }
      ],
      limitations: [
        "A bounded sequence need not be convergent.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "limit-multiplication",
        "limit-continuous-composition",
        "limit-uniqueness"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Topology.Instances.Real.Lemmas",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Topology/Instances/Real/Lemmas.lean"
        }
      ]
    },
    {
      id: "limit-multiplication",
      title: "Combine limits of two real sequences by multiplication",
      domain: "Limits & continuity",
      level: "Building block",
      summary: "Provide the two convergence statements as analytic input. Apply the product limit theorem.",
      goals: [
        "combine limits of two real sequences by multiplication"
      ],
      keywords: [
        "limit",
        "product",
        "multiplication",
        "limits & continuity"
      ],
      prefixes: [
        "lean-limit-multiplication"
      ],
      prerequisites: [
        "Finite real limits of both factors."
      ],
      strategy: "Provide the two convergence statements as analytic input. Apply the product limit theorem.",
      steps: [
        "Provide the two convergence statements as analytic input.",
        "Apply the product limit theorem."
      ],
      imports: [
        "Mathlib.Topology.Instances.Real.Lemmas",
        "Mathlib.Topology.MetricSpace.Pseudo.Lemmas",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        },
        {
          name: "linarith",
          why: "Derive a linear arithmetic consequence of the available inequalities."
        }
      ],
      example: "-- Combine limits of two real sequences by multiplication.\n-- Provide the two convergence statements as analytic input.\ntheorem recipe_limit_multiplication (u v : \u2115 \u2192 \u211D) (a b : \u211D) (hu : Filter.Tendsto u Filter.atTop (nhds a)) (hv : Filter.Tendsto v Filter.atTop (nhds b)) : Filter.Tendsto (fun n => u n * v n) Filter.atTop (nhds (a * b)) := by\n  -- A product limit uses continuity of multiplication, not linarith.\n  exact hu.mul hv\n",
      template: "-- Combine limits of two real sequences by multiplication.\n-- Provide the two convergence statements as analytic input.\ntheorem ${1:recipe_limit_multiplication} (${2:u} ${3:v} : \u2115 \u2192 \u211D) (${4:a} ${5:b} : \u211D) (hu : Filter.Tendsto $2 Filter.atTop (nhds $4)) (hv : Filter.Tendsto $3 Filter.atTop (nhds $5)) : Filter.Tendsto (fun n => $2 n * $3 n) Filter.atTop (nhds ($4 * $5)) := by\n  -- A product limit uses continuity of multiplication, not linarith.\n  exact hu.mul hv\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 u, v, a, b",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Infinite-limit products have different hypotheses and need another theorem."
        }
      ],
      limitations: [
        "Expressions such as zero times an unbounded sequence are not covered.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "limit-addition",
        "limit-continuous-composition",
        "limit-uniqueness"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Topology.Instances.Real.Lemmas",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Topology/Instances/Real/Lemmas.lean"
        }
      ]
    },
    {
      id: "limit-continuous-composition",
      title: "Pass a sequence limit through a continuous function",
      domain: "Limits & continuity",
      level: "Building block",
      summary: "Prove convergence of the inner sequence. Compose it with continuity of the outer function at the limit.",
      goals: [
        "pass a sequence limit through a continuous function"
      ],
      keywords: [
        "limit",
        "compose",
        "continuous",
        "limits & continuity"
      ],
      prefixes: [
        "lean-limit-continuous-composition"
      ],
      prerequisites: [
        "Continuity at the actual limit point."
      ],
      strategy: "Prove convergence of the inner sequence. Compose it with continuity of the outer function at the limit.",
      steps: [
        "Prove convergence of the inner sequence.",
        "Compose it with continuity of the outer function at the limit."
      ],
      imports: [
        "Mathlib.Topology.Instances.Real.Lemmas",
        "Mathlib.Topology.MetricSpace.Pseudo.Lemmas",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Pass a sequence limit through a continuous function.\n-- Prove convergence of the inner sequence.\ntheorem recipe_limit_continuous_composition (u : \u2115 \u2192 \u211D) (f : \u211D \u2192 \u211D) (a : \u211D) (hu : Filter.Tendsto u Filter.atTop (nhds a)) (hf : ContinuousAt f a) : Filter.Tendsto (fun n => f (u n)) Filter.atTop (nhds (f a)) := by\n  -- Continuity is needed at the limiting value.\n  exact hf.tendsto.comp hu\n",
      template: "-- Pass ${4:a} sequence limit through $4 continuous function.\n-- Prove convergence of the inner sequence.\ntheorem ${1:recipe_limit_continuous_composition} (${2:u} : \u2115 \u2192 \u211D) (${3:f} : \u211D \u2192 \u211D) ($4 : \u211D) (hu : Filter.Tendsto $2 Filter.atTop (nhds $4)) (hf : ContinuousAt $3 $4) : Filter.Tendsto (fun n => $3 ($2 n)) Filter.atTop (nhds ($3 $4)) := by\n  -- Continuity is needed at the limiting value.\n  exact hf.tendsto.comp hu\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 u, f, a",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For reciprocal or logarithmic functions, discharge their domain restrictions first."
        }
      ],
      limitations: [
        "Continuity away from the limit point is insufficient.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "limit-addition",
        "limit-multiplication",
        "limit-uniqueness"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Topology.Instances.Real.Lemmas",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Topology/Instances/Real/Lemmas.lean"
        }
      ]
    },
    {
      id: "limit-uniqueness",
      title: "Identify two claimed limits of one real sequence",
      domain: "Limits & continuity",
      level: "Building block",
      summary: "Establish both convergence statements for the same sequence and filter. Invoke uniqueness in a Hausdorff target.",
      goals: [
        "identify two claimed limits of one real sequence"
      ],
      keywords: [
        "limit",
        "unique",
        "identify",
        "limits & continuity"
      ],
      prefixes: [
        "lean-limit-uniqueness"
      ],
      prerequisites: [
        "A nontrivial source filter, supplied here by natural atTop."
      ],
      strategy: "Establish both convergence statements for the same sequence and filter. Invoke uniqueness in a Hausdorff target.",
      steps: [
        "Establish both convergence statements for the same sequence and filter.",
        "Invoke uniqueness in a Hausdorff target."
      ],
      imports: [
        "Mathlib.Topology.Instances.Real.Lemmas",
        "Mathlib.Topology.MetricSpace.Pseudo.Lemmas",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Identify two claimed limits of one real sequence.\n-- Establish both convergence statements for the same sequence and filter.\ntheorem recipe_limit_uniqueness (u : \u2115 \u2192 \u211D) (a b : \u211D) (ha : Filter.Tendsto u Filter.atTop (nhds a)) (hb : Filter.Tendsto u Filter.atTop (nhds b)) : a = b := by\n  -- The natural atTop filter is nontrivial, and \u211D is Hausdorff.\n  exact tendsto_nhds_unique ha hb\n",
      template: "-- Identify two claimed limits of one real sequence.\n-- Establish both convergence statements for the same sequence and filter.\ntheorem ${1:recipe_limit_uniqueness} (${2:u} : \u2115 \u2192 \u211D) (${3:a} ${4:b} : \u211D) (ha : Filter.Tendsto $2 Filter.atTop (nhds $3)) (hb : Filter.Tendsto $2 Filter.atTop (nhds $4)) : $3 = $4 := by\n  -- The natural atTop filter is nontrivial, and \u211D is Hausdorff.\n  exact tendsto_nhds_unique ha hb\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 u, a, b",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "When changing the source filter, ensure its NeBot instance exists."
        }
      ],
      limitations: [
        "The bottom filter would make a naive uniqueness assertion false.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "limit-addition",
        "limit-multiplication",
        "limit-continuous-composition"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Topology.Instances.Real.Lemmas",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Topology/Instances/Real/Lemmas.lean"
        }
      ]
    },
    {
      id: "squeeze-sequence-zero",
      title: "Squeeze a nonnegative sequence to zero",
      domain: "Limits & continuity",
      level: "Workflow",
      summary: "Find a nonnegative lower bound and a convergent upper envelope. Apply the squeeze theorem to transfer convergence.",
      goals: [
        "squeeze a nonnegative sequence to zero"
      ],
      keywords: [
        "squeeze",
        "sandwich",
        "limit",
        "zero",
        "limits & continuity"
      ],
      prefixes: [
        "lean-squeeze-sequence-zero"
      ],
      prerequisites: [
        "Pointwise bounds and convergence of the envelope to zero."
      ],
      strategy: "Find a nonnegative lower bound and a convergent upper envelope. Apply the squeeze theorem to transfer convergence.",
      steps: [
        "Find a nonnegative lower bound and a convergent upper envelope.",
        "Apply the squeeze theorem to transfer convergence."
      ],
      imports: [
        "Mathlib.Topology.Instances.Real.Lemmas",
        "Mathlib.Topology.MetricSpace.Pseudo.Lemmas",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Squeeze a nonnegative sequence to zero.\n-- Find a nonnegative lower bound and a convergent upper envelope.\ntheorem recipe_squeeze_sequence_zero (u v : \u2115 \u2192 \u211D) (hzero : \u2200 n, 0 \u2264 u n) (hle : \u2200 n, u n \u2264 v n) (hv : Filter.Tendsto v Filter.atTop (nhds 0)) : Filter.Tendsto u Filter.atTop (nhds 0) := by\n  -- The pointwise bounds connect u to a convergent envelope.\n  exact squeeze_zero hzero hle hv\n",
      template: "-- Squeeze a nonnegative sequence to zero.\n-- Find a nonnegative lower bound and a convergent upper envelope.\ntheorem ${1:recipe_squeeze_sequence_zero} (${2:u} ${3:v} : \u2115 \u2192 \u211D) (hzero : \u2200 n, 0 \u2264 $2 n) (hle : \u2200 n, $2 n \u2264 $3 n) (hv : Filter.Tendsto $3 Filter.atTop (nhds 0)) : Filter.Tendsto $2 Filter.atTop (nhds 0) := by\n  -- The pointwise bounds connect $2 to a convergent envelope.\n  exact squeeze_zero hzero hle hv\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 u, v",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For bounds that hold only eventually, use the eventual version of the theorem."
        }
      ],
      limitations: [
        "An envelope that is merely bounded does not force convergence to zero.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "limit-addition",
        "limit-multiplication",
        "limit-continuous-composition"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Topology.Instances.Real.Lemmas",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Topology/Instances/Real/Lemmas.lean"
        }
      ]
    },
    {
      id: "continuous-addition",
      title: "Assemble continuity of an additive expression",
      domain: "Limits & continuity",
      level: "Building block",
      summary: "Prove continuity of the component functions. Combine them through the Continuous API.",
      goals: [
        "assemble continuity of an additive expression"
      ],
      keywords: [
        "continuous",
        "addition",
        "limits & continuity"
      ],
      prefixes: [
        "lean-continuous-addition"
      ],
      prerequisites: [
        "Global continuity of both functions."
      ],
      strategy: "Prove continuity of the component functions. Combine them through the Continuous API.",
      steps: [
        "Prove continuity of the component functions.",
        "Combine them through the Continuous API."
      ],
      imports: [
        "Mathlib.Topology.Instances.Real.Lemmas",
        "Mathlib.Topology.MetricSpace.Pseudo.Lemmas",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Assemble continuity of an additive expression.\n-- Prove continuity of the component functions.\ntheorem recipe_continuous_addition (f g : \u211D \u2192 \u211D) (hf : Continuous f) (hg : Continuous g) : Continuous (fun x => f x + g x) := by\n  -- Global continuity is composed from the two established pieces.\n  exact hf.add hg\n",
      template: "-- Assemble continuity of an additive expression.\n-- Prove continuity of the component functions.\ntheorem ${1:recipe_continuous_addition} (${2:f} ${3:g} : \u211D \u2192 \u211D) (hf : Continuous $2) (hg : Continuous $3) : Continuous (fun x => $2 x + $3 x) := by\n  -- Global continuity is composed from the two established pieces.\n  exact hf.add hg\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, g",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For pointwise or restricted continuity, use the corresponding API instead."
        }
      ],
      limitations: [
        "A function continuous only on a subset does not provide this global hypothesis.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "limit-addition",
        "limit-multiplication",
        "limit-continuous-composition"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Topology.Instances.Real.Lemmas",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Topology/Instances/Real/Lemmas.lean"
        }
      ]
    },
    {
      id: "continuous-composition",
      title: "Compose two continuous real functions",
      domain: "Limits & continuity",
      level: "Building block",
      summary: "Identify the outer and inner functions separately. Compose their global continuity proofs in the correct order.",
      goals: [
        "compose two continuous real functions"
      ],
      keywords: [
        "continuous",
        "composition",
        "domain",
        "limits & continuity"
      ],
      prefixes: [
        "lean-continuous-composition"
      ],
      prerequisites: [
        "Continuity of both component functions."
      ],
      strategy: "Identify the outer and inner functions separately. Compose their global continuity proofs in the correct order.",
      steps: [
        "Identify the outer and inner functions separately.",
        "Compose their global continuity proofs in the correct order."
      ],
      imports: [
        "Mathlib.Topology.Instances.Real.Lemmas",
        "Mathlib.Topology.MetricSpace.Pseudo.Lemmas",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Compose two continuous real functions.\n-- Identify the outer and inner functions separately.\ntheorem recipe_continuous_composition (f g : \u211D \u2192 \u211D) (hf : Continuous f) (hg : Continuous g) : Continuous (fun x => f (g x)) := by\n  -- The order is outer function first, then inner function.\n  exact hf.comp hg\n",
      template: "-- Compose two continuous real functions.\n-- Identify the outer and inner functions separately.\ntheorem ${1:recipe_continuous_composition} (${2:f} ${3:g} : \u211D \u2192 \u211D) (hf : Continuous $2) (hg : Continuous $3) : Continuous (fun x => $2 ($3 x)) := by\n  -- The order is outer function first, then inner function.\n  exact hf.comp hg\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, g",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For restricted domains, verify the inner function maps into the outer function domain."
        }
      ],
      limitations: [
        "Domain compatibility becomes essential for ContinuousOn versions.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "limit-addition",
        "limit-multiplication",
        "limit-continuous-composition"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Topology.Instances.Real.Lemmas",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Topology/Instances/Real/Lemmas.lean"
        }
      ]
    },
    {
      id: "continuous-reciprocal",
      title: "Prove continuity of a reciprocal at a nonzero point",
      domain: "Limits & continuity",
      level: "Building block",
      summary: "Isolate continuity of the denominator and its nonzero value. Apply continuity of inversion at that point.",
      goals: [
        "prove continuity of a reciprocal at a nonzero point"
      ],
      keywords: [
        "continuous",
        "inverse",
        "reciprocal",
        "nonzero",
        "limits & continuity"
      ],
      prefixes: [
        "lean-continuous-reciprocal"
      ],
      prerequisites: [
        "Continuity at x and a proof f x \u2260 0."
      ],
      strategy: "Isolate continuity of the denominator and its nonzero value. Apply continuity of inversion at that point.",
      steps: [
        "Isolate continuity of the denominator and its nonzero value.",
        "Apply continuity of inversion at that point."
      ],
      imports: [
        "Mathlib.Topology.Instances.Real.Lemmas",
        "Mathlib.Topology.MetricSpace.Pseudo.Lemmas",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Prove continuity of a reciprocal at a nonzero point.\n-- Isolate continuity of the denominator and its nonzero value.\ntheorem recipe_continuous_reciprocal (f : \u211D \u2192 \u211D) (x : \u211D) (hf : ContinuousAt f x) (hne : f x \u2260 0) : ContinuousAt (fun y => (f y)\u207B\xB9) x := by\n  -- Nonvanishing is required at the point under consideration.\n  exact hf.inv\u2080 hne\n",
      template: "-- Prove continuity of a reciprocal at a nonzero point.\n-- Isolate continuity of the denominator and its nonzero value.\ntheorem ${1:recipe_continuous_reciprocal} (${2:f} : \u211D \u2192 \u211D) (${3:x} : \u211D) (hf : ContinuousAt $2 $3) (hne : $2 $3 \u2260 0) : ContinuousAt (fun y => ($2 y)\u207B\xB9) $3 := by\n  -- Nonvanishing is required at the point under consideration.\n  exact hf.inv\u2080 hne\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, x",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Prove hne from a strict sign or other domain estimate."
        }
      ],
      limitations: [
        "No reciprocal continuity claim is made at a zero.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "limit-addition",
        "limit-multiplication",
        "limit-continuous-composition"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Topology.Instances.Real.Lemmas",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Topology/Instances/Real/Lemmas.lean"
        }
      ]
    },
    {
      id: "nat-int-order",
      title: "Transfer a natural inequality to integers",
      domain: "Numeric types",
      level: "Building block",
      summary: "State the destination type explicitly. Transfer the compatible inequality with exact_mod_cast.",
      goals: [
        "transfer a natural inequality to integers"
      ],
      keywords: [
        "cast",
        "natural",
        "integer",
        "coercion",
        "numeric types"
      ],
      prefixes: [
        "lean-nat-int-order"
      ],
      prerequisites: [
        "A natural inequality with no incompatible division/subtraction."
      ],
      strategy: "State the destination type explicitly. Transfer the compatible inequality with exact_mod_cast.",
      steps: [
        "State the destination type explicitly.",
        "Transfer the compatible inequality with exact_mod_cast."
      ],
      imports: [
        "Mathlib.Data.Nat.Prime.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact_mod_cast",
          why: "Transfer a supported statement across compatible numerical casts."
        }
      ],
      example: "-- Transfer a natural inequality to integers.\n-- State the destination type explicitly.\ntheorem recipe_nat_int_order (m n : \u2115) (h : m \u2264 n) : (m : \u2124) \u2264 (n : \u2124) := by\n  -- The natural-to-integer map preserves and reflects this order.\n  exact_mod_cast h\n",
      template: "-- Transfer a natural inequality to integers.\n-- State the destination type explicitly.\ntheorem ${1:recipe_nat_int_order} (${2:m} ${3:n} : \u2115) (h : $2 \u2264 $3) : ($2 : \u2124) \u2264 ($3 : \u2124) := by\n  -- The natural-to-integer map preserves and reflects this order.\n  exact_mod_cast h\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 m, n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Choose the destination type and establish the source proposition first."
        }
      ],
      limitations: [
        "Casting a truncated subtraction requires its own side conditions.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "nat-real-add",
        "int-real-order",
        "cast-natural-subtraction"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Data.Nat.Prime.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/Nat/Prime/Basic.lean"
        }
      ]
    },
    {
      id: "nat-real-add",
      title: "Normalize a natural sum cast into the reals",
      domain: "Numeric types",
      level: "Building block",
      summary: "Separate the natural expression from its real interpretation. Normalize the cast of addition.",
      goals: [
        "normalize a natural sum cast into the reals"
      ],
      keywords: [
        "cast",
        "real",
        "natural",
        "addition",
        "numeric types"
      ],
      prefixes: [
        "lean-nat-real-add"
      ],
      prerequisites: [
        "An expression built from cast-compatible operations."
      ],
      strategy: "Separate the natural expression from its real interpretation. Normalize the cast of addition.",
      steps: [
        "Separate the natural expression from its real interpretation.",
        "Normalize the cast of addition."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "norm_cast",
          why: "Normalize compatible cast expressions; subtraction/division require care."
        }
      ],
      example: "-- Normalize a natural sum cast into the reals.\n-- Separate the natural expression from its real interpretation.\ntheorem recipe_nat_real_add (m n : \u2115) : ((m + n : \u2115) : \u211D) = (m : \u211D) + (n : \u211D) := by\n  -- Ring-homomorphic operations commute with this cast.\n  norm_cast\n",
      template: "-- Normalize a natural sum cast into the reals.\n-- Separate the natural expression from its real interpretation.\ntheorem ${1:recipe_nat_real_add} (${2:m} ${3:n} : \u2115) : (($2 + $3 : \u2115) : \u211D) = ($2 : \u211D) + ($3 : \u211D) := by\n  -- Ring-homomorphic operations commute with this cast.\n  norm_cast\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 m, n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Apply the same pattern to additions inside larger real formulas."
        }
      ],
      limitations: [
        "Natural division is not preserved by the cast.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "nat-int-order",
        "int-real-order",
        "cast-natural-subtraction"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "int-real-order",
      title: "Transfer a signed integer bound to the reals",
      domain: "Numeric types",
      level: "Building block",
      summary: "Prove the discrete signed estimate before moving to real arithmetic. Transfer the order statement through the integer cast.",
      goals: [
        "transfer a signed integer bound to the reals"
      ],
      keywords: [
        "integer",
        "real",
        "signed",
        "cast",
        "numeric types"
      ],
      prefixes: [
        "lean-int-real-order"
      ],
      prerequisites: [
        "A proved integer inequality."
      ],
      strategy: "Prove the discrete signed estimate before moving to real arithmetic. Transfer the order statement through the integer cast.",
      steps: [
        "Prove the discrete signed estimate before moving to real arithmetic.",
        "Transfer the order statement through the integer cast."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact_mod_cast",
          why: "Transfer a supported statement across compatible numerical casts."
        }
      ],
      example: "-- Transfer a signed integer bound to the reals.\n-- Prove the discrete signed estimate before moving to real arithmetic.\ntheorem recipe_int_real_order (z : \u2124) (h : -3 \u2264 z) : (-3 : \u211D) \u2264 (z : \u211D) := by\n  -- Keep the negative constant and source variable in explicit types.\n  exact_mod_cast h\n",
      template: "-- Transfer a signed integer bound to the reals.\n-- Prove the discrete signed estimate before moving to real arithmetic.\ntheorem ${1:recipe_int_real_order} (${2:z} : \u2124) (h : -3 \u2264 $2) : (-3 : \u211D) \u2264 ($2 : \u211D) := by\n  -- Keep the negative constant and source variable in explicit types.\n  exact_mod_cast h\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 z",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the integer threshold and target ordered field as supported."
        }
      ],
      limitations: [
        "Rounding a real estimate back to an integer needs a separate argument.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "nat-int-order",
        "nat-real-add",
        "cast-natural-subtraction"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "cast-natural-subtraction",
      title: "Cast natural subtraction only after proving its range",
      domain: "Numeric types",
      level: "Building block",
      summary: "Prove that the subtrahend is no larger than the minuend. Use Nat.cast_sub with that hypothesis.",
      goals: [
        "cast natural subtraction only after proving its range"
      ],
      keywords: [
        "cast",
        "subtraction",
        "truncated",
        "natural",
        "numeric types"
      ],
      prefixes: [
        "lean-cast-natural-subtraction"
      ],
      prerequisites: [
        "A proof n \u2264 m."
      ],
      strategy: "Prove that the subtrahend is no larger than the minuend. Use Nat.cast_sub with that hypothesis.",
      steps: [
        "Prove that the subtrahend is no larger than the minuend.",
        "Use Nat.cast_sub with that hypothesis."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Cast natural subtraction only after proving its range.\n-- Prove that the subtrahend is no larger than the minuend.\ntheorem recipe_cast_natural_subtraction (m n : \u2115) (h : n \u2264 m) : ((m - n : \u2115) : \u211D) = (m : \u211D) - (n : \u211D) := by\n  -- The range condition is essential because subtraction in \u2115 truncates.\n  exact Nat.cast_sub h\n",
      template: "-- Cast natural subtraction only after proving its range.\n-- Prove that the subtrahend is no larger than the minuend.\ntheorem ${1:recipe_cast_natural_subtraction} (${2:m} ${3:n} : \u2115) (h : $3 \u2264 $2) : (($2 - $3 : \u2115) : \u211D) = ($2 : \u211D) - ($3 : \u211D) := by\n  -- The range condition is essential because subtraction in \u2115 truncates.\n  exact Nat.cast_sub h\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 m, n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Carry the range hypothesis from your application instead of assuming all subtraction casts commute."
        }
      ],
      limitations: [
        "Without n \u2264 m this identity can fail.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "nat-int-order",
        "nat-real-add",
        "int-real-order"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "natural-division-semantics",
      title: "Distinguish natural division from real division",
      domain: "Numeric types",
      level: "Building block",
      summary: "Use an explicit counterexample to expose the two meanings of division. Choose the intended domain before formalizing a quotient.",
      goals: [
        "distinguish natural division from real division"
      ],
      keywords: [
        "division",
        "natural",
        "real",
        "type mismatch",
        "numeric types"
      ],
      prefixes: [
        "lean-natural-division-semantics"
      ],
      prerequisites: [
        "Concrete arithmetic used as a diagnostic example."
      ],
      strategy: "Use an explicit counterexample to expose the two meanings of division. Choose the intended domain before formalizing a quotient.",
      steps: [
        "Use an explicit counterexample to expose the two meanings of division.",
        "Choose the intended domain before formalizing a quotient."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "norm_num",
          why: "Certify closed numerical arithmetic; it does not prove a symbolic generalization."
        }
      ],
      example: "-- Distinguish natural division from real division.\n-- Use an explicit counterexample to expose the two meanings of division.\ntheorem recipe_natural_division_semantics : ((5 / 2 : \u2115) : \u211D) \u2260 (5 : \u211D) / 2 := by\n  -- The left side is floor division before casting; the right is field division.\n  norm_num\n",
      template: "-- Distinguish natural division from real division.\n-- Use an explicit counterexample to expose the two meanings of division.\ntheorem ${1:recipe_natural_division_semantics} : ((5 / 2 : \u2115) : \u211D) \u2260 (5 : \u211D) / 2 := by\n  -- The left side is floor division before casting; the right is field division.\n  norm_num\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For exact division transfer, add and use an appropriate divisibility hypothesis; do not copy this inequality as a general theorem."
        }
      ],
      limitations: [
        "This is a semantics diagnostic, not an automatic conversion recipe.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "nat-int-order",
        "nat-real-add",
        "int-real-order"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "cast-finite-sum",
      title: "Move a natural finite sum into real arithmetic",
      domain: "Numeric types",
      level: "Building block",
      summary: "View a finite sum cast as repeated preservation of addition. Let simp apply the cast lemmas over the finite index set.",
      goals: [
        "move a natural finite sum into real arithmetic"
      ],
      keywords: [
        "cast",
        "sum",
        "finite",
        "real",
        "numeric types"
      ],
      prefixes: [
        "lean-cast-finite-sum"
      ],
      prerequisites: [
        "A finite sum of natural terms."
      ],
      strategy: "View a finite sum cast as repeated preservation of addition. Let simp apply the cast lemmas over the finite index set.",
      steps: [
        "View a finite sum cast as repeated preservation of addition.",
        "Let simp apply the cast lemmas over the finite index set."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic",
        "Mathlib.Algebra.Order.BigOperators.Group.Finset",
        "Mathlib.Algebra.BigOperators.Ring.Finset"
      ],
      tactics: [
        {
          name: "simp",
          why: "Normalize using the explicitly named definitions and standard simplification rules."
        }
      ],
      example: "-- Move a natural finite sum into real arithmetic.\n-- View a finite sum cast as repeated preservation of addition.\ntheorem recipe_cast_finite_sum (s : Finset \u2115) (f : \u2115 \u2192 \u2115) : ((\u2211 i \u2208 s, f i : \u2115) : \u211D) = \u2211 i \u2208 s, (f i : \u211D) := by\n  -- Normalize the cast across each finite addition.\n  simp\n",
      template: "-- Move a natural finite sum into real arithmetic.\n-- View a finite sum cast as repeated preservation of addition.\ntheorem ${1:recipe_cast_finite_sum} (${2:s} : Finset \u2115) (${3:f} : \u2115 \u2192 \u2115) : ((\u2211 i \u2208 $2, $3 i : \u2115) : \u211D) = \u2211 i \u2208 $2, ($3 i : \u211D) := by\n  -- Normalize the cast across each finite addition.\n  simp\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 s, f",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Keep the finite index domain fixed and change the summand with its explicit destination cast."
        }
      ],
      limitations: [
        "This does not justify exchanging an infinite sum with an arbitrary map.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "nat-int-order",
        "nat-real-add",
        "int-real-order"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "cast-powers",
      title: "Normalize a cast through natural powers",
      domain: "Numeric types",
      level: "Building block",
      summary: "Distinguish casting the base from changing the exponent type. Apply preservation of natural powers.",
      goals: [
        "normalize a cast through natural powers"
      ],
      keywords: [
        "cast",
        "power",
        "exponent",
        "numeric types"
      ],
      prefixes: [
        "lean-cast-powers"
      ],
      prerequisites: [
        "A natural exponent and a compatible numerical cast."
      ],
      strategy: "Distinguish casting the base from changing the exponent type. Apply preservation of natural powers.",
      steps: [
        "Distinguish casting the base from changing the exponent type.",
        "Apply preservation of natural powers."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "norm_cast",
          why: "Normalize compatible cast expressions; subtraction/division require care."
        }
      ],
      example: "-- Normalize a cast through natural powers.\n-- Distinguish casting the base from changing the exponent type.\ntheorem recipe_cast_powers (n k : \u2115) : ((n ^ k : \u2115) : \u211D) = (n : \u211D) ^ k := by\n  -- Natural powers use multiplication, which the cast preserves.\n  norm_cast\n",
      template: "-- Normalize a cast through natural powers.\n-- Distinguish casting the base from changing the exponent type.\ntheorem ${1:recipe_cast_powers} (${2:n} ${3:k} : \u2115) : (($2 ^ $3 : \u2115) : \u211D) = ($2 : \u211D) ^ $3 := by\n  -- Natural powers use multiplication, which the cast preserves.\n  norm_cast\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 n, k",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Keep k natural even when the base is real; real exponentiation is a different operation."
        }
      ],
      limitations: [
        "This recipe does not concern real powers with real exponents.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "nat-int-order",
        "nat-real-add",
        "int-real-order"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "cast-positive-natural",
      title: "Use positivity of a natural parameter in real arithmetic",
      domain: "Numeric types",
      level: "Building block",
      summary: "Establish positivity in the original discrete domain. Transfer it before using real division or logarithmic side conditions.",
      goals: [
        "use positivity of a natural parameter in real arithmetic"
      ],
      keywords: [
        "cast",
        "positive",
        "natural",
        "real",
        "numeric types"
      ],
      prefixes: [
        "lean-cast-positive-natural"
      ],
      prerequisites: [
        "A positive natural parameter."
      ],
      strategy: "Establish positivity in the original discrete domain. Transfer it before using real division or logarithmic side conditions.",
      steps: [
        "Establish positivity in the original discrete domain.",
        "Transfer it before using real division or logarithmic side conditions."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact_mod_cast",
          why: "Transfer a supported statement across compatible numerical casts."
        }
      ],
      example: "-- Use positivity of a natural parameter in real arithmetic.\n-- Establish positivity in the original discrete domain.\ntheorem recipe_cast_positive_natural (n : \u2115) (hn : 0 < n) : (0 : \u211D) < (n : \u211D) := by\n  -- A nonzero natural parameter becomes a strictly positive real.\n  exact_mod_cast hn\n",
      template: "-- Use positivity of a natural parameter in real arithmetic.\n-- Establish positivity in the original discrete domain.\ntheorem ${1:recipe_cast_positive_natural} (${2:n} : \u2115) (hn : 0 < $2) : (0 : \u211D) < ($2 : \u211D) := by\n  -- A nonzero natural parameter becomes a strictly positive real.\n  exact_mod_cast hn\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 n",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Prove hn from your range assumptions, then reuse the resulting real sign fact."
        }
      ],
      limitations: [
        "A natural variable without hn may be zero.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "nat-int-order",
        "nat-real-add",
        "int-real-order"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "equivalence-two-directions",
      title: "Organize a characterization as two implications",
      domain: "Proof architecture",
      level: "Building block",
      summary: "Separate necessity from sufficiency before composing an equivalence. Keep each direction available as its own lemma.",
      goals: [
        "organize a characterization as two implications"
      ],
      keywords: [
        "iff",
        "equivalence",
        "characterization",
        "proof architecture"
      ],
      prefixes: [
        "lean-equivalence-two-directions"
      ],
      prerequisites: [
        "Proofs of both directions."
      ],
      strategy: "Separate necessity from sufficiency before composing an equivalence. Keep each direction available as its own lemma.",
      steps: [
        "Separate necessity from sufficiency before composing an equivalence.",
        "Keep each direction available as its own lemma."
      ],
      imports: [
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        },
        {
          name: "constructor",
          why: "Split a conjunction or equivalence into its component obligations."
        }
      ],
      example: "-- Organize a characterization as two implications.\n-- Separate necessity from sufficiency before composing an equivalence.\ntheorem recipe_equivalence_two_directions (P Q : Prop) (forward : P \u2192 Q) (backward : Q \u2192 P) : P \u2194 Q := by\n  -- Each implication is a separate mathematical obligation.\n  constructor\n  \xB7 exact forward\n  \xB7 exact backward\n",
      template: "-- Organize a characterization as two implications.\n-- Separate necessity from sufficiency before composing an equivalence.\ntheorem ${1:recipe_equivalence_two_directions} (${2:P} ${3:Q} : Prop) (forward : $2 \u2192 $3) (backward : $3 \u2192 $2) : $2 \u2194 $3 := by\n  -- Each implication is a separate mathematical obligation.\n  constructor\n  \xB7 exact forward\n  \xB7 exact backward\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 P, Q",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace P and Q with your characterization and supply the two implications."
        }
      ],
      limitations: [
        "Proving only the forward implication does not establish equivalence.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "existential-witness-bound",
        "extract-existential-witness",
        "contrapositive-structure"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Tactic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Tactic.lean"
        }
      ]
    },
    {
      id: "existential-witness-bound",
      title: "Package a constructed witness with its properties",
      domain: "Proof architecture",
      level: "Building block",
      summary: "Choose the candidate witness explicitly. Package its defining property and range estimates into one existence statement.",
      goals: [
        "package a constructed witness with its properties"
      ],
      keywords: [
        "exists",
        "witness",
        "construction",
        "bound",
        "proof architecture"
      ],
      prefixes: [
        "lean-existential-witness-bound"
      ],
      prerequisites: [
        "A constructed candidate with all required proofs."
      ],
      strategy: "Choose the candidate witness explicitly. Package its defining property and range estimates into one existence statement.",
      steps: [
        "Choose the candidate witness explicitly.",
        "Package its defining property and range estimates into one existence statement."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        }
      ],
      example: "-- Package a constructed witness with its properties.\n-- Choose the candidate witness explicitly.\ntheorem recipe_existential_witness_bound (P : \u211D \u2192 Prop) (a b w : \u211D) (hw : P w) (hl : a \u2264 w) (hu : w \u2264 b) : \u2203 x, P x \u2227 a \u2264 x \u2227 x \u2264 b := by\n  -- The same witness must satisfy all three obligations.\n  exact \u27E8w, hw, hl, hu\u27E9\n",
      template: "-- Package ${3:a} constructed witness with its properties.\n-- Choose the candidate witness explicitly.\ntheorem ${1:recipe_existential_witness_bound} (${2:P} : \u211D \u2192 Prop) ($3 ${4:b} ${5:w} : \u211D) (hw : $2 $5) (hl : $3 \u2264 $5) (hu : $5 \u2264 $4) : \u2203 x, $2 x \u2227 $3 \u2264 x \u2227 x \u2264 $4 := by\n  -- The same witness must satisfy all three obligations.\n  exact \u27E8$5, hw, hl, hu\u27E9\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 P, a, b, w",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Replace the witness and prove every conjunct for that same object."
        }
      ],
      limitations: [
        "Separate existence proofs for different objects cannot be combined into this one witness.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "equivalence-two-directions",
        "extract-existential-witness",
        "contrapositive-structure"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    },
    {
      id: "extract-existential-witness",
      title: "Use an existence theorem without losing its hypothesis",
      domain: "Proof architecture",
      level: "Building block",
      summary: "Unpack the existential statement into a named object and proof. Transform its property while preserving the witness.",
      goals: [
        "use an existence theorem without losing its hypothesis"
      ],
      keywords: [
        "exists",
        "obtain",
        "rcases",
        "witness",
        "proof architecture"
      ],
      prefixes: [
        "lean-extract-existential-witness"
      ],
      prerequisites: [
        "An existence theorem and a property-transfer lemma."
      ],
      strategy: "Unpack the existential statement into a named object and proof. Transform its property while preserving the witness.",
      steps: [
        "Unpack the existential statement into a named object and proof.",
        "Transform its property while preserving the witness."
      ],
      imports: [
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        },
        {
          name: "rcases",
          why: "Extract witnesses or split an explicit disjunction."
        }
      ],
      example: "-- Use an existence theorem without losing its hypothesis.\n-- Unpack the existential statement into a named object and proof.\ntheorem recipe_extract_existential_witness (P Q : \u2115 \u2192 Prop) (hex : \u2203 n, P n) (hstep : \u2200 n, P n \u2192 Q n) : \u2203 n, Q n := by\n  -- Obtain a witness and its attached property together.\n  rcases hex with \u27E8n, hn\u27E9\n  exact \u27E8n, hstep n hn\u27E9\n",
      template: "-- Use an existence theorem without losing its hypothesis.\n-- Unpack the existential statement into a named object and proof.\ntheorem ${1:recipe_extract_existential_witness} (${2:P} ${3:Q} : \u2115 \u2192 Prop) (hex : \u2203 n, $2 n) (hstep : \u2200 n, $2 n \u2192 $3 n) : \u2203 n, $3 n := by\n  -- Obtain a witness and its attached property together.\n  rcases hex with \u27E8n, hn\u27E9\n  exact \u27E8n, hstep n hn\u27E9\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 P, Q",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Keep the extracted hypothesis in scope when calling the transfer lemma."
        }
      ],
      limitations: [
        "The witness is not an arbitrary variable; it comes with a specific proof.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "equivalence-two-directions",
        "existential-witness-bound",
        "contrapositive-structure"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Tactic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Tactic.lean"
        }
      ]
    },
    {
      id: "contrapositive-structure",
      title: "Transport a proof by contraposition",
      domain: "Proof architecture",
      level: "Building block",
      summary: "Assume the source proposition and the negation of the desired conclusion. Use the contrapositive hypothesis to contradict the source.",
      goals: [
        "transport a proof by contraposition"
      ],
      keywords: [
        "contrapositive",
        "contradiction",
        "classical",
        "proof architecture"
      ],
      prefixes: [
        "lean-contrapositive-structure"
      ],
      prerequisites: [
        "A proof of not Q implies not P."
      ],
      strategy: "Assume the source proposition and the negation of the desired conclusion. Use the contrapositive hypothesis to contradict the source.",
      steps: [
        "Assume the source proposition and the negation of the desired conclusion.",
        "Use the contrapositive hypothesis to contradict the source."
      ],
      imports: [
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        },
        {
          name: "intro",
          why: "Introduce the quantified variables or hypotheses required by the goal."
        },
        {
          name: "by_contra",
          why: "Assume the negation of the goal and derive False."
        }
      ],
      example: "-- Transport a proof by contraposition.\n-- Assume the source proposition and the negation of the desired conclusion.\ntheorem recipe_contrapositive_structure (P Q : Prop) (h : \xAC Q \u2192 \xAC P) : P \u2192 Q := by\n  intro hp\n  -- Classical contradiction is explicit at the point where it is used.\n  by_contra hnq\n  exact h hnq hp\n",
      template: "-- Transport a proof by contraposition.\n-- Assume the source proposition and the negation of the desired conclusion.\ntheorem ${1:recipe_contrapositive_structure} (${2:P} ${3:Q} : Prop) (h : \xAC $3 \u2192 \xAC $2) : $2 \u2192 $3 := by\n  intro hp\n  -- Classical contradiction is explicit at the point where it is used.\n  by_contra hnq\n  exact h hnq hp\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 P, Q",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Supply the actual obstruction argument as h; the tactic does not discover it."
        }
      ],
      limitations: [
        "This classical formulation may use classical logic rather than a constructive implication.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "equivalence-two-directions",
        "existential-witness-bound",
        "extract-existential-witness"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Tactic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Tactic.lean"
        }
      ]
    },
    {
      id: "case-split-interface",
      title: "Prove a result by an exhaustive proposition split",
      domain: "Proof architecture",
      level: "Building block",
      summary: "Choose a proposition that divides the argument into exhaustive cases. Prove the same target under each branch assumption.",
      goals: [
        "prove a result by an exhaustive proposition split"
      ],
      keywords: [
        "cases",
        "by_cases",
        "exhaustive",
        "proof architecture"
      ],
      prefixes: [
        "lean-case-split-interface"
      ],
      prerequisites: [
        "Proofs covering both the proposition and its negation."
      ],
      strategy: "Choose a proposition that divides the argument into exhaustive cases. Prove the same target under each branch assumption.",
      steps: [
        "Choose a proposition that divides the argument into exhaustive cases.",
        "Prove the same target under each branch assumption."
      ],
      imports: [
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        },
        {
          name: "by_cases",
          why: "Split on a proposition and retain the corresponding hypothesis in each branch."
        }
      ],
      example: "-- Prove a result by an exhaustive proposition split.\n-- Choose a proposition that divides the argument into exhaustive cases.\ntheorem recipe_case_split_interface (P Q : Prop) (hyes : P \u2192 Q) (hno : \xAC P \u2192 Q) : Q := by\n  -- Both branches must prove the same final proposition.\n  by_cases hp : P\n  \xB7 exact hyes hp\n  \xB7 exact hno hp\n",
      template: "-- Prove a result by an exhaustive proposition split.\n-- Choose a proposition that divides the argument into exhaustive cases.\ntheorem ${1:recipe_case_split_interface} (${2:P} ${3:Q} : Prop) (hyes : $2 \u2192 $3) (hno : \xAC $2 \u2192 $3) : $3 := by\n  -- Both branches must prove the same final proposition.\n  by_cases hp : $2\n  \xB7 exact hyes hp\n  \xB7 exact hno hp\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 P, Q",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "Choose a split that gives useful mathematical information; add further local cases only where needed."
        }
      ],
      limitations: [
        "A case split alone provides no mathematical solution in either branch.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "equivalence-two-directions",
        "existential-witness-bound",
        "extract-existential-witness"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Tactic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Tactic.lean"
        }
      ]
    },
    {
      id: "function-extensionality",
      title: "Prove equality of functions pointwise",
      domain: "Proof architecture",
      level: "Building block",
      summary: "Replace function equality by equality at each input. Apply the supplied pointwise identity.",
      goals: [
        "prove equality of functions pointwise"
      ],
      keywords: [
        "function",
        "equality",
        "extensionality",
        "funext",
        "proof architecture"
      ],
      prefixes: [
        "lean-function-extensionality"
      ],
      prerequisites: [
        "A proof of equality for every input in the domain."
      ],
      strategy: "Replace function equality by equality at each input. Apply the supplied pointwise identity.",
      steps: [
        "Replace function equality by equality at each input.",
        "Apply the supplied pointwise identity."
      ],
      imports: [
        "Mathlib.Basic.Real.Basic",
        "Mathlib.Tactic"
      ],
      tactics: [
        {
          name: "exact",
          why: "Apply the stated theorem or hypothesis with all arguments checked."
        },
        {
          name: "funext",
          why: "Reduce function equality to equality at each argument."
        }
      ],
      example: "-- Prove equality of functions pointwise.\n-- Replace function equality by equality at each input.\ntheorem recipe_function_extensionality (f g : \u211D \u2192 \u211D) (h : \u2200 x, f x = g x) : f = g := by\n  -- Reduce an object-level equality to its value at an arbitrary argument.\n  funext x\n  exact h x\n",
      template: "-- Prove equality of functions pointwise.\n-- Replace function equality by equality at each input.\ntheorem ${1:recipe_function_extensionality} (${2:f} ${3:g} : \u211D \u2192 \u211D) (h : \u2200 x, $2 x = $3 x) : $2 = $3 := by\n  -- Reduce an object-level equality to its value at an arbitrary argument.\n  funext x\n  exact h x\n",
      adaptations: [
        {
          parameter: "1 \xB7 declaration name",
          instruction: "Choose a fresh theorem name; the supplied example is a top-level declaration, not a tactic fragment."
        },
        {
          parameter: "Linked names \xB7 f, g",
          instruction: "Tab renames the linked identifiers only. Mathematical changes require adapting the statement and proof together."
        },
        {
          parameter: "Mathematical adaptation",
          instruction: "For functions on a subtype, retain the domain proof carried by the input."
        }
      ],
      limitations: [
        "Equality on a finite sample is not equality of arbitrary functions.",
        "Only the displayed default example has the compiled badge. Different parameters, statements or project versions require fresh Lean checking."
      ],
      related: [
        "equivalence-two-directions",
        "existential-witness-bound",
        "extract-existential-witness"
      ],
      references: [
        {
          label: "Version-pinned Mathlib source: Mathlib.Basic.Real.Basic",
          url: "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Basic/Real/Basic.lean"
        }
      ]
    }
  ],
  paths: [
    {
      id: "primality",
      title: "Certify primality or arithmetic facts",
      question: "What mathematical evidence do you already have?",
      choices: [
        {
          label: "An explicit Lucas witness",
          description: "Use a root and the prime factors of n \u2212 1.",
          guideIds: [
            "lucas-primality-certificate"
          ]
        },
        {
          label: "A small candidate or a finite list",
          description: "Certify the displayed concrete arithmetic.",
          guideIds: [
            "concrete-primality",
            "prime-list-certificate",
            "gcd-certificate"
          ]
        },
        {
          label: "A proper factor or a product divisibility fact",
          description: "Prove compositeness or split a prime divisor.",
          guideIds: [
            "composite-factor",
            "prime-divides-product",
            "divisibility-witness"
          ]
        },
        {
          label: "A congruence or modular identity",
          description: "Choose remainder arithmetic or a modular ring.",
          guideIds: [
            "modular-remainder",
            "zmod-polynomial",
            "finite-residue-certificate"
          ]
        },
        {
          label: "Other supporting methods in this area",
          description: "Browse the remaining curated building blocks for this objective.",
          guideIds: [
            "divisibility-transitivity",
            "even-witness",
            "odd-witness",
            "bezout-certificate"
          ]
        }
      ]
    },
    {
      id: "inequalities",
      title: "Prove an explicit inequality",
      question: "Which expressions and sign information are involved?",
      choices: [
        {
          label: "Linear real constraints",
          description: "Eliminate variables using proved linear hypotheses.",
          guideIds: [
            "linear-system-bound",
            "strict-linear-bound"
          ]
        },
        {
          label: "Natural-number bounds or subtraction",
          description: "Keep discrete arithmetic and truncation explicit.",
          guideIds: [
            "natural-linear-bound"
          ]
        },
        {
          label: "Polynomial expressions with a sign certificate",
          description: "Expose a square, product or weighted nonnegative gap.",
          guideIds: [
            "quadratic-sos-bound",
            "sos-certificate-transfer",
            "convex-combination-bound"
          ]
        },
        {
          label: "Fractions with positive denominators",
          description: "Prove denominator signs before transforming the goal.",
          guideIds: [
            "rational-bound-positive-denominator",
            "cross-multiply-positive",
            "reciprocal-order"
          ]
        },
        {
          label: "Absolute values and error budgets",
          description: "Use two-sided bounds or the triangle inequality.",
          guideIds: [
            "absolute-value-interval",
            "triangle-bound"
          ]
        },
        {
          label: "Special functions",
          description: "Bring an analytic theorem before arithmetic automation.",
          guideIds: [
            "analytic-bound-library-transfer"
          ]
        },
        {
          label: "Other supporting methods in this area",
          description: "Browse the remaining curated building blocks for this objective.",
          guideIds: [
            "square-nonnegative",
            "product-nonnegative",
            "sum-upper-bounds",
            "positive-ratio",
            "minimum-bound"
          ]
        }
      ]
    },
    {
      id: "numeric-types",
      title: "Resolve a numerical type conversion",
      question: "Which operation causes the mismatch?",
      choices: [
        {
          label: "An inequality across \u2115, \u2124 and \u211D",
          description: "Transfer a compatible order statement.",
          guideIds: [
            "nat-int-order",
            "int-real-order",
            "cast-positive-natural"
          ]
        },
        {
          label: "A sum or power inside a cast",
          description: "Normalize operations preserved by the cast.",
          guideIds: [
            "nat-real-add",
            "cast-finite-sum",
            "cast-powers"
          ]
        },
        {
          label: "Subtraction or division",
          description: "Check truncation and domain semantics first.",
          guideIds: [
            "cast-natural-subtraction",
            "natural-division-semantics"
          ]
        }
      ]
    },
    {
      id: "induction",
      title: "Organize an induction or recurrence argument",
      question: "What is the local mathematical input?",
      choices: [
        {
          label: "A one-step invariant or comparison",
          description: "State initialization and transition obligations.",
          guideIds: [
            "predicate-invariant",
            "inductive-lower-invariant",
            "monotone-successor"
          ]
        },
        {
          label: "An exact recurrence",
          description: "Align the recurrence with a candidate closed form.",
          guideIds: [
            "additive-recurrence",
            "geometric-recurrence"
          ]
        },
        {
          label: "All smaller indices or a changing parameter",
          description: "Choose strong induction or generalize the hypothesis.",
          guideIds: [
            "strong-induction-contract",
            "induction-generalize"
          ]
        },
        {
          label: "A list or partial sum",
          description: "Induct on the relevant finite structure.",
          guideIds: [
            "list-nonnegative-induction",
            "constant-sum-induction",
            "telescoping-sum"
          ]
        },
        {
          label: "Other supporting methods in this area",
          description: "Browse the remaining curated building blocks for this objective.",
          guideIds: [
            "induction-exponential-bound"
          ]
        }
      ]
    },
    {
      id: "finite-sums",
      title: "Manipulate a finite sum or product",
      question: "What transformation do you need?",
      choices: [
        {
          label: "Rewrite or compare summands",
          description: "Keep the index domain visible.",
          guideIds: [
            "sum-pointwise-congruence",
            "sum-pointwise-bound",
            "sum-restrict-support"
          ]
        },
        {
          label: "Reindex or exchange finite sums",
          description: "Check injectivity or the product-domain structure.",
          guideIds: [
            "sum-image-injective",
            "double-sum-swap"
          ]
        },
        {
          label: "Expose recurrence structure",
          description: "Separate an endpoint or telescope differences.",
          guideIds: [
            "sum-range-endpoint",
            "telescoping-sum"
          ]
        },
        {
          label: "Split algebraic operations or prove signs",
          description: "Use finite distributivity or pointwise positivity.",
          guideIds: [
            "sum-add-distribute",
            "product-multiply-distribute",
            "finite-product-positive"
          ]
        }
      ]
    },
    {
      id: "counting",
      title: "Prove a finite counting statement",
      question: "What combinatorial certificate can you construct?",
      choices: [
        {
          label: "An inclusion, injection or equivalence",
          description: "Translate the map or inclusion into a count.",
          guideIds: [
            "finite-cardinality-monotone",
            "finite-image-cardinality",
            "finite-type-bijection"
          ]
        },
        {
          label: "A union decomposition",
          description: "Distinguish disjoint counting from overlap.",
          guideIds: [
            "finite-disjoint-union",
            "finite-inclusion-exclusion"
          ]
        },
        {
          label: "A membership condition or witness",
          description: "Unpack the finite domain or certify nonemptiness.",
          guideIds: [
            "finite-filter-membership",
            "finite-set-extensionality",
            "positive-count-witness"
          ]
        }
      ]
    },
    {
      id: "certification",
      title: "Turn a computation into a theorem",
      question: "Which part still needs justification?",
      choices: [
        {
          label: "A small finite verification",
          description: "Check the exact bounded proposition inside Lean.",
          guideIds: [
            "finite-computation-certificate",
            "bounded-case-enumeration",
            "finite-residue-certificate"
          ]
        },
        {
          label: "Meaning of a Boolean or algebraic certificate",
          description: "Prove a bridge from the checked data to the predicate.",
          guideIds: [
            "boolean-list-soundness",
            "sos-certificate-transfer"
          ]
        },
        {
          label: "Passage from finite inputs to all inputs",
          description: "Supply a proved reduction, not a numerical extrapolation.",
          guideIds: [
            "periodic-finite-transfer"
          ]
        },
        {
          label: "Other supporting methods in this area",
          description: "Browse the remaining curated building blocks for this objective.",
          guideIds: [
            "prime-list-certificate"
          ]
        }
      ]
    },
    {
      id: "limits",
      title: "Prove a limit or continuity statement",
      question: "What analytic facts are already established?",
      choices: [
        {
          label: "Limits of component sequences",
          description: "Compose addition, multiplication or a continuous outer function.",
          guideIds: [
            "limit-addition",
            "limit-multiplication",
            "limit-continuous-composition"
          ]
        },
        {
          label: "A convergent envelope or two candidate limits",
          description: "Use a squeeze argument or limit uniqueness.",
          guideIds: [
            "squeeze-sequence-zero",
            "limit-uniqueness"
          ]
        },
        {
          label: "Continuity of component functions",
          description: "Assemble the expression and discharge inverse domain conditions.",
          guideIds: [
            "continuous-addition",
            "continuous-composition",
            "continuous-reciprocal"
          ]
        }
      ]
    },
    {
      id: "derivatives",
      title: "Differentiate or deduce monotonicity",
      question: "Which proof stage are you at?",
      choices: [
        {
          label: "Assembling a derivative from components",
          description: "Use explicit derivative witnesses and check the intermediate point.",
          guideIds: [
            "derivative-addition",
            "derivative-product",
            "derivative-chain"
          ]
        },
        {
          label: "A power, exponential or reciprocal",
          description: "Use the function-specific rule with its domain assumptions.",
          guideIds: [
            "derivative-power",
            "derivative-exponential",
            "derivative-reciprocal"
          ]
        },
        {
          label: "Using a derivative theorem",
          description: "Extract continuity or prove monotonicity from a sign.",
          guideIds: [
            "derivative-implies-continuity",
            "derivative-monotonicity"
          ]
        }
      ]
    },
    {
      id: "integrals-series",
      title: "Estimate an integral or infinite series",
      question: "Which analytic obligation do you need to discharge?",
      choices: [
        {
          label: "Evaluate or split an interval integral",
          description: "Keep integrability and orientation explicit.",
          guideIds: [
            "integral-constant",
            "integral-additivity"
          ]
        },
        {
          label: "Compare interval integrals",
          description: "Supply an integrable envelope and pointwise bounds.",
          guideIds: [
            "integral-comparison",
            "integral-nonnegative"
          ]
        },
        {
          label: "Evaluate a geometric series",
          description: "Check the ratio lies in the convergence domain.",
          guideIds: [
            "geometric-series-sum"
          ]
        },
        {
          label: "Prove summability or a sign",
          description: "Distinguish convergence from totalized-sum inequalities.",
          guideIds: [
            "series-comparison-summability",
            "series-nonnegative"
          ]
        },
        {
          label: "Other supporting methods in this area",
          description: "Browse the remaining curated building blocks for this objective.",
          guideIds: [
            "analytic-bound-library-transfer"
          ]
        }
      ]
    },
    {
      id: "proof-structure",
      title: "Structure a logical argument",
      question: "What is the shape of the target?",
      choices: [
        {
          label: "An equivalence or function equality",
          description: "Split directions or use pointwise extensionality.",
          guideIds: [
            "equivalence-two-directions",
            "function-extensionality"
          ]
        },
        {
          label: "An existence statement",
          description: "Construct or unpack a witness together with its properties.",
          guideIds: [
            "existential-witness-bound",
            "extract-existential-witness"
          ]
        },
        {
          label: "A contradiction or exhaustive split",
          description: "Make both branches and assumptions explicit.",
          guideIds: [
            "contrapositive-structure",
            "case-split-interface"
          ]
        }
      ]
    }
  ]
};

// ../../../tmp/leanrecipes-v030/src/core.ts
function normalize(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
var stop = /* @__PURE__ */ new Set(["a", "an", "the", "i", "to", "of", "in", "on", "for", "how", "do", "can", "my", "want", "please"]);
function terms(text) {
  return normalize(text).split(" ").filter((w) => w && !stop.has(w));
}
function distance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const old = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = old;
    }
  }
  return row[b.length];
}
function search(guides, query, domain = "") {
  const q = terms(query).slice(0, 24);
  return guides.filter((g) => !domain || g.domain === domain).map((guide) => {
    if (!q.length) return { guide, score: 1 };
    const fields = [
      [guide.title, 8],
      [guide.goals.join(" "), 6],
      [guide.keywords.join(" "), 7],
      [guide.domain, 3],
      [guide.summary, 3],
      [guide.strategy + " " + guide.steps.join(" "), 1]
    ];
    let score = 0, matches = 0;
    for (const token of q) {
      let best = 0;
      for (const [field, weight] of fields) {
        const words = terms(field);
        for (const word of words) {
          if (word === token) best = Math.max(best, weight);
          else if (token.length >= 3 && word.startsWith(token)) best = Math.max(best, weight * 0.75);
          else if (token.length >= 5 && Math.abs(word.length - token.length) <= 2 && distance(word, token) <= (token.length >= 8 ? 2 : 1)) best = Math.max(best, weight * 0.55);
        }
      }
      if (best) matches++;
      score += best;
    }
    if (matches / q.length < 0.5) score = 0;
    return { guide, score };
  }).filter((h) => h.score > 0).sort((a, b) => b.score - a.score || a.guide.title.localeCompare(b.guide.title));
}
function expandTemplate(template) {
  const defaults = /* @__PURE__ */ new Map();
  for (const m of template.matchAll(/\$\{([1-9]\d*):([^{}$\\\n]*)\}/g)) {
    if (defaults.has(m[1]) && defaults.get(m[1]) !== m[2]) throw new Error("Conflicting snippet defaults");
    defaults.set(m[1], m[2]);
  }
  const expanded = template.replace(/\$\{([1-9]\d*):([^{}$\\\n]*)\}|\$(\d+)/g, (_all, id, value, mirror) => {
    if (id) return value;
    if (mirror === "0") return "";
    if (!defaults.has(mirror)) throw new Error("Undefined snippet mirror $" + mirror);
    return defaults.get(mirror);
  });
  if (expanded.includes("$") || expanded.includes("\\")) throw new Error("Unsupported snippet syntax");
  return expanded;
}
function validateCatalog(value) {
  const c = value;
  if (!c || c.schemaVersion !== 1 || !Array.isArray(c.guides) || c.guides.length === 0) throw new Error("Invalid catalog");
  if (!c.compatibility || typeof c.compatibility.compiled !== "boolean" || typeof c.compatibility.lean !== "string" || !/^[0-9a-f]{40}$/.test(c.compatibility.mathlib) || typeof c.compatibility.note !== "string") throw new Error("Missing pinned compatibility");
  const ids = /* @__PURE__ */ new Set(), prefixes = /* @__PURE__ */ new Set();
  const arrays = ["goals", "keywords", "prefixes", "prerequisites", "steps", "imports", "limitations", "related"];
  for (const g of c.guides) {
    if (!g || typeof g.id !== "string" || !/^[a-z][a-z0-9-]+$/.test(g.id) || ids.has(g.id)) throw new Error("Invalid or duplicate guide ID");
    ids.add(g.id);
    if (!["Workflow", "Building block"].includes(g.level)) throw new Error(g.id + ": invalid recipe level");
    for (const key of ["title", "domain", "summary", "strategy", "example", "template"])
      if (typeof g[key] !== "string" || !g[key].trim()) throw new Error(g.id + ": missing " + key);
    for (const key of arrays)
      if (!Array.isArray(g[key]) || g[key].some((x) => typeof x !== "string" || !x.trim()) || key !== "related" && !g[key].length) throw new Error(g.id + ": invalid " + key);
    if (!Array.isArray(g.tactics) || !g.tactics.length || g.tactics.some((t) => !t || typeof t.name !== "string" || typeof t.why !== "string")) throw new Error(g.id + ": invalid tactics");
    if (!Array.isArray(g.adaptations) || !g.adaptations.length || g.adaptations.some((a) => !a || typeof a.parameter !== "string" || typeof a.instruction !== "string")) throw new Error(g.id + ": invalid adaptation guide");
    if (!Array.isArray(g.references) || g.references.some((r) => !r || typeof r.label !== "string" || typeof r.url !== "string" || !r.url.startsWith("https://"))) throw new Error(g.id + ": invalid references");
    for (const p of g.prefixes) {
      if (!/^lean-[a-z0-9-]+$/.test(p) || prefixes.has(p)) throw new Error("Invalid or duplicate prefix " + p);
      prefixes.add(p);
    }
    if (g.imports.some((i) => !/^Mathlib(?:\.[A-Za-z0-9_]+)*$/.test(i))) throw new Error(g.id + ": invalid import");
    if (/\b(sorry|admit|axiom|unsafe|native_decide)\b/.test(g.example.replace(/--[^\n]*/g, ""))) throw new Error(g.id + ": disallowed proof shortcut");
    if (expandTemplate(g.template) !== g.example) throw new Error(g.id + ": template defaults differ from example");
  }
  for (const g of c.guides) for (const r of g.related) if (!ids.has(r)) throw new Error("Unknown related guide " + r);
  if (!Array.isArray(c.paths) || !c.paths.length) throw new Error("Missing objective paths");
  const pathIds = /* @__PURE__ */ new Set();
  for (const p of c.paths) {
    if (!p || typeof p.id !== "string" || pathIds.has(p.id) || typeof p.title !== "string" || typeof p.question !== "string" || !Array.isArray(p.choices) || !p.choices.length) throw new Error("Invalid objective path");
    pathIds.add(p.id);
    for (const ch of p.choices) {
      if (!ch || typeof ch.label !== "string" || typeof ch.description !== "string" || !Array.isArray(ch.guideIds) || !ch.guideIds.length || ch.guideIds.some((id) => !ids.has(id))) throw new Error("Invalid path choice");
    }
  }
}

// ../../../tmp/leanrecipes-v030/src/imports.ts
function planImports(source, required) {
  const wanted = [...new Set(required)];
  if (wanted.some((name) => !/^[A-Za-z_][A-Za-z0-9_'.]*$/.test(name))) throw new Error("Invalid bundled import name.");
  let clean = "", depth = 0, line = false;
  const insideAtEnd = [];
  for (let i = 0; i < source.length; i++) {
    const pair = source.slice(i, i + 2), ch = source[i];
    if (!depth && !line && pair === "--") {
      line = true;
      clean += "  ";
      i++;
    } else if (!line && pair === "/-") {
      depth++;
      clean += "  ";
      i++;
    } else if (depth && pair === "-/") {
      depth--;
      clean += "  ";
      i++;
    } else if (ch === "\n") {
      insideAtEnd.push(depth > 0);
      line = false;
      clean += ch;
    } else clean += depth || line || ch === "\uFEFF" ? " " : ch;
  }
  insideAtEnd.push(depth > 0);
  let offset = 0, lineNumber = 0, end = 0;
  const existing = /* @__PURE__ */ new Set();
  for (const part of clean.match(/[^\n]*\n|[^\n]+$/g) || []) {
    end += part.length;
    const trimmed = part.trim();
    if (!trimmed) {
      lineNumber++;
      continue;
    }
    if (/^(module|prelude)$/.test(trimmed)) {
      if (insideAtEnd[lineNumber]) throw new Error("Automatic imports cannot edit a header with a trailing multi-line comment. Copy the imports separately.");
      offset = end;
    } else if (/^(?:(?:public|meta)\s+)*import\b/.test(trimmed)) {
      const body = trimmed.replace(/^(?:(?:public|meta)\s+)*import\s+/, "");
      if (!/^[\p{L}\p{N}_'.]+(?:\s+[\p{L}\p{N}_'.]+)*$/u.test(body) || insideAtEnd[lineNumber]) {
        throw new Error("This import header needs manual review. Disable automatic imports and use Copy required imports.");
      }
      body.split(/\s+/).forEach((name) => existing.add(name));
      offset = end;
    } else break;
    lineNumber++;
  }
  const added = wanted.filter((name) => !existing.has(name));
  if (!added.length) return { offset: 0, text: "", added };
  if (!offset) {
    offset = source.startsWith("\uFEFF") ? 1 : 0;
    for (; ; ) {
      const whitespace = /^\s*/.exec(source.slice(offset))[0];
      offset += whitespace.length;
      if (source.startsWith("--", offset)) {
        const next = source.indexOf("\n", offset);
        offset = next < 0 ? source.length : next + 1;
        continue;
      }
      if (source.startsWith("/-", offset) && !source.startsWith("/--", offset) && !source.startsWith("/-!", offset)) {
        let cursor = offset + 2, nesting = 1;
        while (cursor < source.length && nesting) {
          if (source.startsWith("/-", cursor)) {
            nesting++;
            cursor += 2;
          } else if (source.startsWith("-/", cursor)) {
            nesting--;
            cursor += 2;
          } else cursor++;
        }
        if (nesting) throw new Error("Close the initial block comment before adding imports automatically.");
        offset = cursor;
        continue;
      }
      break;
    }
  }
  const lastNewline = source.lastIndexOf("\n", Math.max(0, offset - 1));
  if (offset > 0 && /^\s*$/.test(source.slice(lastNewline + 1, offset)) && lastNewline >= 0) offset = lastNewline + 1;
  const eol = source.includes("\r\n") ? "\r\n" : "\n";
  const prefix = offset > 0 && source[offset - 1] !== "\n" && source[offset - 1] !== "\uFEFF" ? eol : "";
  return { offset, text: prefix + added.map((name) => "import " + name).join(eol) + eol + eol, added };
}

// ../../../tmp/leanrecipes-v030/src/extension.ts
function viewHtml(webview, extensionUri) {
  const nonce = Array.from(globalThis.crypto.getRandomValues(new Uint8Array(18)), (n) => n.toString(16).padStart(2, "0")).join("");
  const script = webview.asWebviewUri(vscode.Uri.joinPath(extensionUri, "dist", "webview.js"));
  const style = webview.asWebviewUri(vscode.Uri.joinPath(extensionUri, "media", "styles.css"));
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource}; script-src 'nonce-${nonce}'; font-src 'none'; img-src 'none'; connect-src 'none'; base-uri 'none'; form-action 'none';">
<link rel="stylesheet" href="${style}"><title>LeanRecipes</title></head>
<body><main id="app" aria-label="LeanRecipes methodological assistant"><p>Loading local proof guides\u2026</p></main>
<script nonce="${nonce}" src="${script}"></script></body></html>`;
}
function activate(context) {
  const catalog = catalog_default;
  validateCatalog(catalog);
  const output = vscode.window.createOutputChannel("LeanRecipes");
  context.subscriptions.push(output);
  const provider = new GuidesProvider(context, catalog, output);
  context.subscriptions.push(vscode.window.registerWebviewViewProvider("leanrecipes.guides", provider));
  context.subscriptions.push(vscode.window.onDidChangeActiveTextEditor((e) => provider.remember(e)));
  context.subscriptions.push(vscode.workspace.onDidCloseTextDocument(() => provider.refreshTarget()));
  context.subscriptions.push(vscode.workspace.onDidChangeConfiguration((e) => {
    if (e.affectsConfiguration("leanrecipes.autoImports")) provider.refreshSettings();
  }));
  provider.remember(vscode.window.activeTextEditor);
  context.subscriptions.push(vscode.commands.registerCommand("leanrecipes.open", () => provider.reveal()));
  context.subscriptions.push(vscode.commands.registerCommand("leanrecipes.search", async () => {
    const picker = vscode.window.createQuickPick();
    picker.title = "LeanRecipes \u2014 Find a proof guide";
    picker.placeholder = "Describe your goal, e.g. verify a primality certificate";
    picker.matchOnDescription = true;
    const update = (query) => {
      picker.items = search(catalog.guides, query).map(({ guide }) => ({
        label: guide.title,
        description: guide.domain,
        detail: guide.summary,
        guide,
        alwaysShow: true
      }));
    };
    update("");
    picker.onDidChangeValue(update);
    picker.onDidAccept(() => {
      const selected = picker.selectedItems[0];
      if (selected) {
        void provider.reveal(selected.guide.id);
        picker.hide();
      }
    });
    picker.onDidHide(() => picker.dispose());
    picker.show();
  }));
}
var GuidesProvider = class {
  constructor(context, catalog, output) {
    this.context = context;
    this.catalog = catalog;
    this.output = output;
  }
  context;
  catalog;
  output;
  view;
  lastEditor;
  pendingGuide;
  ready = false;
  inserting = false;
  remember(editor) {
    if (editor && this.isLean(editor)) this.lastEditor = editor;
    this.refreshTarget();
  }
  isLean(editor) {
    return !editor.document.isClosed && editor.document.languageId === "lean4";
  }
  target() {
    const active = vscode.window.activeTextEditor;
    if (active && this.isLean(active)) return active;
    return this.lastEditor && this.isLean(this.lastEditor) ? this.lastEditor : void 0;
  }
  refreshTarget() {
    const editor = this.target();
    void this.view?.webview.postMessage({ type: "target", name: editor ? vscode.workspace.asRelativePath(editor.document.uri) : null });
  }
  refreshSettings() {
    void this.view?.webview.postMessage({ type: "settings", autoImports: vscode.workspace.getConfiguration("leanrecipes").get("autoImports", false) });
  }
  async reveal(guideId) {
    if (guideId) this.pendingGuide = guideId;
    await vscode.commands.executeCommand("workbench.view.extension.leanrecipes");
    await vscode.commands.executeCommand("leanrecipes.guides.focus");
    this.sendInit();
  }
  resolveWebviewView(view) {
    this.view = view;
    this.ready = false;
    view.webview.options = { enableScripts: true, localResourceRoots: [vscode.Uri.joinPath(this.context.extensionUri, "dist"), vscode.Uri.joinPath(this.context.extensionUri, "media")] };
    view.webview.html = viewHtml(view.webview, this.context.extensionUri);
    this.context.subscriptions.push(view.webview.onDidReceiveMessage((message) => {
      void this.onMessage(message).catch((error) => {
        const detail = error instanceof Error ? error.message : "Unknown local error";
        this.output.appendLine(detail);
        void vscode.window.showErrorMessage("LeanRecipes: " + detail);
        void view.webview.postMessage({ type: "feedback", text: detail, error: true });
      });
    }));
    this.context.subscriptions.push(view.onDidDispose(() => {
      if (this.view === view) {
        this.view = void 0;
        this.ready = false;
      }
    }));
  }
  sendInit() {
    if (!this.ready) return;
    void this.view?.webview.postMessage({ type: "init", catalog: this.catalog, selected: this.pendingGuide });
    this.pendingGuide = void 0;
    this.refreshTarget();
    this.refreshSettings();
  }
  async onMessage(value) {
    if (!value || typeof value !== "object") return;
    const m = value;
    if (m.type === "ready") {
      this.ready = true;
      this.sendInit();
      return;
    }
    if (m.type === "setAutoImports") {
      if (typeof m.enabled !== "boolean") return;
      const scope = vscode.workspace.workspaceFolders?.length ? vscode.ConfigurationTarget.Workspace : vscode.ConfigurationTarget.Global;
      await vscode.workspace.getConfiguration("leanrecipes").update("autoImports", m.enabled, scope);
      this.refreshSettings();
      this.feedback("Automatic imports " + (m.enabled ? "enabled." : "disabled."));
      return;
    }
    if (!["insert", "copyImports", "openExample"].includes(String(m.type)) || typeof m.guideId !== "string") return;
    const guide = this.catalog.guides.find((g) => g.id === m.guideId);
    if (!guide) throw new Error("Unknown guide. Reload the extension.");
    if (m.type === "copyImports") {
      await vscode.env.clipboard.writeText(guide.imports.map((i) => "import " + i).join("\n"));
      this.feedback("Required imports copied. Paste them at the top of the file.");
    } else if (m.type === "openExample") {
      const document = await vscode.workspace.openTextDocument({ language: "lean4", content: guide.imports.map((i) => "import " + i).join("\n") + "\n\n" + guide.example });
      this.remember(await vscode.window.showTextDocument(document, { preview: false }));
      this.feedback("Complete example opened with imports. This does not run Lean; proof checking needs your project environment.");
    } else {
      if (this.inserting) throw new Error("An insertion is already in progress.");
      this.inserting = true;
      try {
        await this.insert(guide);
      } finally {
        this.inserting = false;
      }
    }
  }
  async insert(guide) {
    const target = this.target();
    if (!target) throw new Error("Open and focus a Lean (.lean) editor first.");
    const document = target.document, version = document.version, selection = target.selection;
    const auto = vscode.workspace.getConfiguration("leanrecipes").get("autoImports", false);
    const plan = auto ? planImports(document.getText(), guide.imports) : { offset: 0, text: "", added: [] };
    const start = document.offsetAt(selection.start), end = document.offsetAt(selection.end);
    if (plan.text && start < plan.offset) throw new Error("Place the insertion cursor after the existing file header and imports, then retry.");
    if (!selection.isEmpty) {
      const choice = await vscode.window.showWarningMessage("Replace the selected text with the LeanRecipes template?", { modal: true }, "Replace selection");
      if (choice !== "Replace selection") return;
    }
    const editor = await vscode.window.showTextDocument(document, { viewColumn: target.viewColumn, preserveFocus: false });
    if (document.isClosed || document.version !== version) throw new Error("The target changed. Place your cursor again and retry.");
    let range = selection;
    if (plan.text) {
      const ok2 = await editor.edit((edit) => edit.insert(document.positionAt(plan.offset), plan.text), { undoStopBefore: true, undoStopAfter: false });
      if (!ok2) throw new Error("Could not add imports. Check that the document is writable.");
      if (document.isClosed || document.version !== version + 1) throw new Error("The document changed during import insertion. Check the imports, then retry.");
      range = new vscode.Range(document.positionAt(start + plan.text.length), document.positionAt(end + plan.text.length));
    }
    const ok = await editor.insertSnippet(new vscode.SnippetString(guide.template), range, { undoStopBefore: !plan.text, undoStopAfter: true });
    if (!ok) throw new Error(plan.text ? "Snippet insertion failed after imports were added. Undo to revert the imports, then check the document." : "VS Code could not insert into this document. Check that it is writable.");
    this.remember(editor);
    this.feedback("Template inserted. Press Tab to edit parameters. " + (auto ? `${plan.added.length} missing import(s) added. ` : "Imports were not added automatically. ") + "Lean must check your adaptation.");
  }
  feedback(text) {
    void this.view?.webview.postMessage({ type: "feedback", text, error: false });
  }
};
function deactivate() {
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  activate,
  deactivate,
  viewHtml
});
