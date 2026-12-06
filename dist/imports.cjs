"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// ../../../tmp/leanrecipes-v030/src/imports.ts
var imports_exports = {};
__export(imports_exports, {
  planImports: () => planImports
});
module.exports = __toCommonJS(imports_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  planImports
});
