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

// ../../../tmp/leanrecipes-governance/src/core.ts
var core_exports = {};
__export(core_exports, {
  distance: () => distance,
  expandTemplate: () => expandTemplate,
  normalize: () => normalize,
  search: () => search,
  terms: () => terms,
  validateCatalog: () => validateCatalog
});
module.exports = __toCommonJS(core_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  distance,
  expandTemplate,
  normalize,
  search,
  terms,
  validateCatalog
});
