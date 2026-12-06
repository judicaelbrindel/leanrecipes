/** Conservative header-only import planning. No filesystem, VS Code or Node APIs. */
export interface ImportPlan { offset: number; text: string; added: string[] }
export function planImports(source: string, required: readonly string[]): ImportPlan {
  const wanted = [...new Set(required)];
  if (wanted.some(name => !/^[A-Za-z_][A-Za-z0-9_'.]*$/.test(name))) throw new Error('Invalid bundled import name.');
  // Mask nested Lean comments while retaining offsets and line boundaries.
  let clean = '', depth = 0, line = false;
  const insideAtEnd: boolean[] = [];
  for (let i = 0; i < source.length; i++) {
    const pair = source.slice(i, i + 2), ch = source[i];
    if (!depth && !line && pair === '--') { line = true; clean += '  '; i++; }
    else if (!line && pair === '/-') { depth++; clean += '  '; i++; }
    else if (depth && pair === '-/') { depth--; clean += '  '; i++; }
    else if (ch === '\n') { insideAtEnd.push(depth > 0); line = false; clean += ch; }
    else clean += depth || line || ch === '\uFEFF' ? ' ' : ch;
  }
  insideAtEnd.push(depth > 0);
  let offset = 0, lineNumber = 0, end = 0;
  const existing = new Set<string>();
  for (const part of clean.match(/[^\n]*\n|[^\n]+$/g) || []) {
    end += part.length;
    const trimmed = part.trim();
    if (!trimmed) { lineNumber++; continue; }
    if (/^(module|prelude)$/.test(trimmed)) {
      if (insideAtEnd[lineNumber]) throw new Error('Automatic imports cannot edit a header with a trailing multi-line comment. Copy the imports separately.');
      offset = end;
    } else if (/^(?:(?:public|meta)\s+)*import\b/.test(trimmed)) {
      const body = trimmed.replace(/^(?:(?:public|meta)\s+)*import\s+/, '');
      if (!/^[\p{L}\p{N}_'.]+(?:\s+[\p{L}\p{N}_'.]+)*$/u.test(body) || insideAtEnd[lineNumber]) {
        throw new Error('This import header needs manual review. Disable automatic imports and use Copy required imports.');
      }
      body.split(/\s+/).forEach(name => existing.add(name)); offset = end;
    } else break;
    lineNumber++;
  }
  const added = wanted.filter(name => !existing.has(name));
  if (!added.length) return { offset: 0, text: '', added };
  if (!offset) {
    // Keep a BOM, ordinary license comments and initial whitespace at the top.
    // Stop before documentation comments so their attachment is preserved.
    offset = source.startsWith('\uFEFF') ? 1 : 0;
    for (;;) {
      const whitespace = /^\s*/.exec(source.slice(offset))![0]; offset += whitespace.length;
      if (source.startsWith('--', offset)) {
        const next = source.indexOf('\n', offset); offset = next < 0 ? source.length : next + 1; continue;
      }
      if (source.startsWith('/-', offset) && !source.startsWith('/--', offset) && !source.startsWith('/-!', offset)) {
        let cursor = offset + 2, nesting = 1;
        while (cursor < source.length && nesting) {
          if (source.startsWith('/-', cursor)) { nesting++; cursor += 2; }
          else if (source.startsWith('-/', cursor)) { nesting--; cursor += 2; }
          else cursor++;
        }
        if (nesting) throw new Error('Close the initial block comment before adding imports automatically.');
        offset = cursor; continue;
      }
      break;
    }
  }
  // Do not insert halfway through an indented first declaration.
  const lastNewline = source.lastIndexOf('\n', Math.max(0, offset - 1));
  if (offset > 0 && /^\s*$/.test(source.slice(lastNewline + 1, offset)) && lastNewline >= 0) offset = lastNewline + 1;
  const eol = source.includes('\r\n') ? '\r\n' : '\n';
  const prefix = offset > 0 && source[offset - 1] !== '\n' && source[offset - 1] !== '\uFEFF' ? eol : '';
  return { offset, text: prefix + added.map(name => 'import ' + name).join(eol) + eol + eol, added };
}
