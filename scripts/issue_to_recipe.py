"""Convert a GitHub Issue Form into data only; never execute submitted Lean.

Usage: python3 scripts/issue_to_recipe.py < event.json
The trusted checkout receives three deterministic files. Existing recipes are never overwritten.
"""
import json
from pathlib import Path
import re
import sys

HEADINGS = ['Recipe title', 'Mathematical domain', 'Objective path', 'Summary and goal',
            'Prerequisites', 'Proof strategy', 'Proof steps', 'Lean code',
            'Adaptation instructions', 'Limitations', 'Tactics and roles',
            'References', 'License and provenance']
ACKS = ['I have the right to contribute this content under the MIT license.',
        'I understand that compilation does not replace mathematical and editorial review.']


def fields(body):
    if not isinstance(body, str) or len(body) > 50000:
        raise ValueError('Submission must be text, at most 50,000 characters.')
    result, current, lines, fence = {}, None, [], None
    for line in body.replace('\r\n', '\n').split('\n'):
        marker = re.match(r'^\s*(`{3,}|~{3,})', line)
        if marker:
            token = marker.group(1)
            if fence is None:
                fence = token[0], len(token)
            elif token[0] == fence[0] and len(token) >= fence[1] and not line.strip().lstrip(token[0]).strip():
                fence = None
        heading = re.fullmatch(r'### (.+)', line) if fence is None else None
        if heading:
            if current is not None:
                result[current] = '\n'.join(lines).strip()
            current = heading.group(1)
            if current not in HEADINGS or current in result:
                raise ValueError('Unknown or duplicate form heading.')
            lines = []
        elif current is not None:
            lines.append(line)
        elif line.strip():
            raise ValueError('Use the structured recipe form, without a preamble.')
    if fence is not None:
        raise ValueError('Unclosed Markdown code fence.')
    if current is not None:
        result[current] = '\n'.join(lines).strip()
    if set(result) != set(HEADINGS):
        raise ValueError('Missing form fields; use the current recipe form.')
    for k, v in result.items():
        if k != 'References' and (not v or v == '_No response_'):
            raise ValueError('Missing required field: ' + k)
    return result


def lines(value):
    return [re.sub(r'^(?:[-*]|\d+[.)])\s+', '', s.strip()) for s in value.splitlines() if s.strip()]


def convert(event, root):
    issue = event['issue']
    n = issue['number']
    if type(n) is not int or n <= 0:
        raise ValueError('Invalid issue number.')
    url = issue['html_url']
    if not re.fullmatch(r'https://github\.com/[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+/issues/' + str(n), url):
        raise ValueError('Invalid issue URL.')
    f = fields(issue['body'])
    for ack in ACKS:
        if not re.search(r'(?im)^\s*-\s*\[x\]\s*' + re.escape(ack) + r'\s*$', f['License and provenance']):
            raise ValueError('Both license/review acknowledgments must be checked.')
    code = f['Lean code']
    if code.startswith('```lean\n') and code.endswith('\n```'):
        code = code[8:-4]
    imports, body, header = [], [], True
    for line in code.splitlines():
        if header and not line.strip():
            continue
        match = re.fullmatch(r'import (Mathlib(?:\.[A-Za-z0-9_]+)*)', line)
        if header and match:
            imports.append(match.group(1))
        else:
            header = False
            body.append(line)
    example = '\n'.join(body).rstrip() + '\n'
    names = list(re.finditer(r'^theorem ([A-Za-z_][A-Za-z_0-9]*)(?=\s|[:(])', example, re.M))
    if not imports or len(names) != 1:
        raise ValueError('Use Mathlib import lines first and exactly one unqualified, column-zero named theorem. Other layouts require a maintainer PR.')
    if re.search(r'\b(?:sorry|admit|axiom|unsafe|native_decide)\b', example):
        raise ValueError('Remove disallowed proof shortcuts (including mentions in comments).')
    # This is format hygiene, NOT a sandbox or a proof/security audit.
    if '$' in example or '\\' in example:
        raise ValueError('This submission adapter cannot represent dollar signs or backslashes in native snippets.')
    pos = names[0].span(1)
    template = example[:pos[0]] + '${1:' + names[0].group(1) + '}' + example[pos[1]:]
    tactics = []
    for s in lines(f['Tactics and roles']):
        name, sep, why = s.partition(' | ')
        if not sep or not name.strip() or not why.strip():
            raise ValueError('Tactics and roles: write one name | explanation per line.')
        tactics.append({'name': name.strip(), 'why': why.strip()})
    paths = json.loads((root / 'data/paths.json').read_text())
    route = next((p for p in paths if p['id'] == f['Objective path']), None)
    if route is None:
        raise ValueError('Unknown objective path.')
    references = []
    if f['References'] not in ('', '_No response_'):
        for s in lines(f['References']):
            if not re.fullmatch(r'https://\S+', s):
                raise ValueError('References must be HTTPS URLs, one per line.')
            references.append({'label': s, 'url': s})
    references.append({'label': 'Contribution and provenance: issue #' + str(n), 'url': url})
    gid = 'community-issue-' + str(n)
    guide = dict(id=gid, title=f['Recipe title'], domain=f['Mathematical domain'],
                 level='Building block', summary=f['Summary and goal'], goals=[f['Summary and goal']],
                 keywords=list(dict.fromkeys(re.findall(r'[A-Za-z]{3,}', f['Recipe title'].lower()))) or ['community'],
                 prefixes=['lean-' + gid], prerequisites=lines(f['Prerequisites']),
                 strategy=f['Proof strategy'], steps=lines(f['Proof steps']), imports=list(dict.fromkeys(imports)),
                 tactics=tactics, example=example, template=template,
                 adaptations=[{'parameter': '1 · theorem name', 'instruction': 'Choose a fresh declaration name.'},
                              {'parameter': 'Mathematical data (manual edits)', 'instruction': f['Adaptation instructions']}],
                 limitations=lines(f['Limitations']), related=[], references=references)
    route['choices'].append({'label': 'Community proposal #' + str(n),
                             'description': f['Recipe title'], 'guideIds': [gid]})
    outputs = {
        'data/guides/' + gid + '.json': [guide],
        'data/paths.json': paths,
        'contributions/issue-' + str(n) + '.json': {
            'sourceIssue': url, 'githubAuthor': issue['user']['login'], 'license': 'MIT',
            'reviewRequired': True, 'note': 'Issue snapshot; no proof execution or approval occurs during conversion.'}
    }
    for name in outputs:
        if name != 'data/paths.json' and (root / name).exists():
            raise ValueError('Refusing to overwrite an existing submission.')
    for name, value in outputs.items():
        p = root / name
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n')
    return list(outputs)


if __name__ == '__main__':
    try:
        changed = convert(json.load(sys.stdin), Path(__file__).resolve().parent.parent)
        print(json.dumps(changed))
    except (KeyError, ValueError, TypeError) as exc:
        print('Submission rejected: ' + str(exc), file=sys.stderr)
        sys.exit(1)
