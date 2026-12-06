"""Standard-library-only converter and governance metadata regression tests."""
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('converter', ROOT / 'scripts/issue_to_recipe.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
VALUES = {
    'Recipe title': 'A reflexive natural-number equality',
    'Mathematical domain': 'Arithmetic', 'Objective path': 'proof-structure',
    'Summary and goal': 'Prove equality of a natural number with itself.',
    'Prerequisites': 'A natural number n.', 'Proof strategy': 'Use reflexivity.',
    'Proof steps': 'Introduce the number.\nApply reflexivity.',
    'Lean code': '```lean\nimport Mathlib.Tactic\n\ntheorem community_demo (n : ℕ) : n = n := by\n  rfl\n```',
    'Adaptation instructions': 'Change the type only if reflexivity still applies.',
    'Limitations': 'This is an illustrative test fixture, not a catalog contribution.',
    'Tactics and roles': 'rfl | Proves a definitional equality.', 'References': '_No response_',
    'License and provenance': '\n'.join('- [X] ' + a for a in module.ACKS)
}

def event(values=None, number=123):
    v = VALUES if values is None else values
    return {'issue': {'number': number, 'html_url': 'https://github.com/judicaelbrindel/leanrecipes/issues/' + str(number),
                      'user': {'login': 'test-contributor'},
                      'body': '\n\n'.join('### ' + k + '\n\n' + value for k, value in v.items())}}


class ConverterTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        (self.root / 'data').mkdir()
        (self.root / 'data/paths.json').write_bytes((ROOT / 'data/paths.json').read_bytes())
    def tearDown(self):
        self.temp.cleanup()
    def altered(self, field, value):
        result = copy.deepcopy(VALUES); result[field] = value
        return event(result)
    def reject(self, e):
        with self.assertRaises((ValueError, KeyError, TypeError)):
            module.convert(e, self.root)
        self.assertFalse((self.root / 'data/guides').exists())
    def test_valid_conversion_and_exact_default(self):
        names = module.convert(event(), self.root)
        self.assertEqual(len(names), 3)
        g = json.loads((self.root / names[0]).read_text())[0]
        self.assertEqual(g['imports'], ['Mathlib.Tactic'])
        self.assertEqual(g['template'].replace('${1:community_demo}', 'community_demo'), g['example'])
        self.assertEqual(g['references'][-1]['url'], event()['issue']['html_url'])
        self.assertNotIn('```', g['example'])
    def test_catalog_grows_by_one_recipe_and_validates(self):
        module.convert(event(), self.root)
        c = json.loads((ROOT / 'generated/catalog.json').read_text())
        base_count = len(c['guides'])
        c['guides'] += json.loads((self.root / 'data/guides/community-issue-123.json').read_text())
        c['compatibility']['compiled'] = False  # The new fixture has not been Lean-compiled.
        c['paths'] = json.loads((self.root / 'data/paths.json').read_text())
        p = subprocess.run(['node', '-e', 'const c=JSON.parse(require("fs").readFileSync(0,"utf8"));require(process.argv[1]).validateCatalog(c);console.log(c.guides.length)', str(ROOT / 'dist/core.cjs')], input=json.dumps(c), text=True, capture_output=True)
        self.assertEqual(p.returncode, 0, p.stderr)
        self.assertEqual(int(p.stdout), base_count + 1)
    def test_provenance_is_preserved(self):
        module.convert(event(), self.root)
        p = json.loads((self.root / 'contributions/issue-123.json').read_text())
        self.assertEqual(p['githubAuthor'], 'test-contributor'); self.assertTrue(p['reviewRequired'])
    def test_no_overwriting(self):
        module.convert(event(), self.root)
        before = (self.root / 'data/paths.json').read_bytes()
        with self.assertRaises(ValueError): module.convert(event(), self.root)
        self.assertEqual(before, (self.root / 'data/paths.json').read_bytes())
    def test_reject_missing_field(self):
        v = copy.deepcopy(VALUES); del v['Proof strategy']; self.reject(event(v))
    def test_reject_duplicate_heading(self):
        e = event(); e['issue']['body'] += '\n### Recipe title\nDuplicate'; self.reject(e)
    def test_reject_unknown_heading(self):
        e = event(); e['issue']['body'] += '\n### Arbitrary field\nIgnored?'; self.reject(e)
    def test_reject_unclosed_fence(self):
        self.reject(self.altered('Lean code', VALUES['Lean code'][:-3]))
    def test_heading_inside_lean_fence_not_a_form_field(self):
        e = self.altered('Lean code', VALUES['Lean code'].replace('  rfl', '  -- ### Recipe title\n  rfl'))
        module.convert(e, self.root)
    def test_reject_unchecked_license(self):
        self.reject(self.altered('License and provenance', VALUES['License and provenance'].replace('[X]', '[ ]')))
    def test_reject_unknown_route(self): self.reject(self.altered('Objective path', '../../secrets'))
    def test_reject_missing_import(self): self.reject(self.altered('Lean code', 'theorem test : True := by trivial'))
    def test_reject_non_mathlib_import(self): self.reject(self.altered('Lean code', 'import Private\ntheorem test : True := by trivial'))
    def test_reject_anonymous_example(self): self.reject(self.altered('Lean code', 'import Mathlib.Tactic\nexample : True := by trivial'))
    def test_reject_multiple_theorems(self): self.reject(self.altered('Lean code', 'import Mathlib.Tactic\ntheorem a : True := by trivial\ntheorem b : True := by trivial'))
    def test_reject_shortcuts(self): self.reject(self.altered('Lean code', 'import Mathlib.Tactic\ntheorem test : False := by sorry'))
    def test_reject_snippet_injection(self): self.reject(self.altered('Lean code', VALUES['Lean code'].replace('rfl', '$2')))
    def test_reject_malformed_tactics(self): self.reject(self.altered('Tactics and roles', 'rfl'))
    def test_reject_non_https_reference(self): self.reject(self.altered('References', 'javascript:alert(1)'))
    def test_reject_issue_path_traversal(self): self.reject(event(number='../../outside'))
    def test_reject_wrong_issue_url(self):
        e = event(); e['issue']['html_url'] = 'https://attacker.example/issues/123'; self.reject(e)
    def test_reject_oversized_body(self):
        e = event(); e['issue']['body'] = 'x' * 50001; self.reject(e)
    def test_crlf_accepted(self):
        e = event(); e['issue']['body'] = e['issue']['body'].replace('\n', '\r\n'); module.convert(e, self.root)
    def test_explicit_references(self):
        module.convert(self.altered('References', 'https://leanprover-community.github.io/'), self.root)
        g = json.loads((self.root / 'data/guides/community-issue-123.json').read_text())[0]
        self.assertEqual(len(g['references']), 2)
    def test_shell_payload_is_only_data(self):
        module.convert(self.altered('Recipe title', '$(touch /tmp/DO_NOT_EXECUTE) ; <script>'), self.root)
        g = json.loads((self.root / 'data/guides/community-issue-123.json').read_text())[0]
        self.assertIn('$(touch', g['title'])
    def test_metadata_consistent(self):
        p = json.loads((ROOT / 'package.json').read_text())
        z = json.loads((ROOT / '.zenodo.json').read_text())
        c = (ROOT / 'CITATION.cff').read_text()
        self.assertEqual(p['version'], z['version'])
        self.assertEqual(p['version'], json.loads((ROOT / 'package-lock.json').read_text())['packages']['']['version'])
        self.assertIn('version: ' + p['version'], c)
        self.assertIn('https://orcid.org/0009-0007-4590-9874', c)
        self.assertEqual(z['creators'][0]['orcid'], '0009-0007-4590-9874')
        self.assertIn('repository-code: "https://github.com/judicaelbrindel/leanrecipes"', c)
        self.assertEqual(z['license'], 'mit')


if __name__ == '__main__': unittest.main(verbosity=2)
