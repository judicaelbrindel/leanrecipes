"""Create a root-layout source ZIP, file manifest and release SHA-256 sums."""
from pathlib import Path
import hashlib
import json
import os
import sys
import zipfile

root = Path(__file__).resolve().parent.parent
out = Path(sys.argv[1] if len(sys.argv) > 1 else 'artifacts').resolve()
out.mkdir(parents=True, exist_ok=True)
version = json.loads((root / 'package.json').read_text())['version']
manifest_path = root / 'verification/source-file-manifest.json'
files = []
for directory, dirs, names in os.walk(root, followlinks=False):
    dirs[:] = [d for d in dirs if d not in {'.git', 'node_modules', '.lake', '.vscode-test-web', 'artifacts', '__pycache__'} and not (Path(directory) / d).is_symlink() and (Path(directory) / d).resolve() != out]
    for name in names:
        p = Path(directory) / name
        if p == manifest_path or p.is_symlink() or p.suffix in {'.zip', '.vsix', '.pyc'}:
            continue
        files.append(p)
files.sort()
records = [{'path': p.relative_to(root).as_posix(), 'bytes': p.stat().st_size, 'sha256': hashlib.sha256(p.read_bytes()).hexdigest()} for p in files]
manifest_path.write_text(json.dumps({'note': 'All source archive files except this manifest itself. Archive paths start directly at the project root.', 'files': records}, indent=2) + '\n')
files.append(manifest_path)
archive = out / f'leanrecipes-{version}-source.zip'
with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for p in sorted(files):
        z.write(p, p.relative_to(root).as_posix())
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
    assert len(z.namelist()) == len(set(z.namelist()))
    for r in records:
        assert hashlib.sha256(z.read(r['path'])).hexdigest() == r['sha256']
    for p in ['src/extension.ts', '.github/workflows/ci.yml', 'package-lock.json', 'dist/web-extension.js']:
        assert p in z.namelist()
paths = [out / f'leanrecipes-{version}.vsix', archive]
checks = [hashlib.sha256(p.read_bytes()).hexdigest() + '  ' + p.name for p in paths if p.is_file()]
(out / f'SHA256SUMS-{version}.txt').write_text('\n'.join(checks) + '\n')
print(f'Created {archive.name}: {len(files)} files, root-level project structure, integrity checked.')
