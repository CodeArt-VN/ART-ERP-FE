#!/usr/bin/env python3
"""Stabilize @for track-by-identity to unique keys (NG0956). Owned FE tree only."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "src"
SKIP_TOP = {
	"ACCOUNTANT",
	"ADMIN",
	"APPROVAL",
	"BI",
	"CRM",
	"FINANCIAL",
	"HRM",
	"OST",
	"PM",
	"POS",
	"PR",
	"PROD",
	"PURCHASE",
	"SALE",
	"SHIP",
	"WMS",
}

# Bare track VAR -> expression. Primitives that are already fine keep as-is (amount/id/col/line/control/bid/t for strings).
TRACK_MAP = {
	"i": "i.Id ?? i.Code ?? $index",
	"it": "it.Id ?? it.Code ?? $index",
	"item": "item.Id ?? item.Code ?? item.Name ?? $index",
	"entry": "entry.Id ?? entry.Date ?? $index",
	"row": "row.Id ?? row.field ?? row.Name ?? $index",
	"field": "field.Code ?? field.id ?? $index",
	"form": "form.get('UniqueId')?.value ?? $index",
	"fg": "fg.get('UniqueId')?.value ?? $index",
	"group": "group.Code ?? group.Name ?? $index",
	"g": "g.Id ?? g.Code ?? $index",
	"p": "p.Id ?? p.Code ?? $index",
	"f": "f.Id ?? f.Code ?? f.name ?? f.Path ?? $index",
	"b": "b.Id ?? b.Code ?? $index",
	"m": "m.Id ?? m.Code ?? m.Property ?? m.Title ?? m.name ?? $index",
	"s": "s.Id ?? s.Code ?? s.name ?? $index",
	"r": "r.Id ?? r.Code ?? r.Name ?? $index",
	"l": "l.Id ?? l.Code ?? $index",
	"u": "u.UoMName ?? u.Id ?? $index",
	"uom": "uom.UoMName ?? uom.Id ?? $index",
	"cam": "cam.Id ?? cam.Code ?? $index",
	"card": "card.Id ?? card.Code ?? $index",
	"e": "e.Id ?? e.Code ?? $index",
	"bank": "bank.Id ?? bank.Code ?? $index",
	"edcc": "edcc.Id ?? edcc.Code ?? $index",
	"addressCtrl": "$index",
	"taxInfo": "$index",
	"a": "$index",
	"c": "c.get('UniqueId')?.value ?? c.Code ?? c.id ?? c.Property ?? $index",
	# Keep primitives / string keys as identity (value equality):
	# amount, id, col, line, control, bid, t (widget type strings)
}

# Special-case: levels loops should track $index (indent markers / cloned arrays)
LEVELS_RE = re.compile(
	r"(@for\s*\(\s*([a-zA-Z_][\w]*)\s+of\s+[^;]*levels[^;]*;\s*)track\s+\2(\s*(?:;|\)|,))",
	re.I,
)

# @for (var of expr; track var  OR track var; let ...
FOR_TRACK_RE = re.compile(
	r"(@for\s*\(\s*([a-zA-Z_][\w]*)\s+of\s+([^;]+);\s*)track\s+\2(\s*(?:;|\)|,))",
)


def should_skip(path: Path) -> bool:
	parts = path.parts
	try:
		idx = parts.index("pages")
		if idx + 1 < len(parts) and parts[idx + 1] in SKIP_TOP:
			return True
	except ValueError:
		pass
	return False


def transform(content: str, path: Path) -> str:
	original = content

	def repl_levels(m: re.Match) -> str:
		return f"{m.group(1)}track $index{m.group(3)}"

	content = LEVELS_RE.sub(repl_levels, content)

	def repl_track(m: re.Match) -> str:
		prefix, var, of_part, suffix = m.group(1), m.group(2), m.group(3), m.group(4)
		expr = TRACK_MAP.get(var)
		if not expr:
			return m.group(0)
		if var == "t" and "widgetTypeOptions" in of_part:
			return m.group(0)
		if var == "t" and ("statusList" in of_part or "saleOrderStatusList" in of_part or "colorList" in of_part):
			return f"{prefix}track t.Code ?? t.Color ?? t.Id ?? $index{suffix}"
		if var == "t":
			return f"{prefix}track t.Code ?? t.Id ?? t.name ?? t{suffix}"
		if var == "c" and ("controls" in of_part or "Controls" in of_part):
			return f"{prefix}track $index{suffix}"
		if var == "f" and "frequency" in of_part:
			return f"{prefix}track f.code ?? f.name ?? f.Id ?? $index{suffix}"
		if var == "i" and ("compareTo" in of_part or "timeframe" in of_part):
			return f"{prefix}track i.name ?? $index{suffix}"
		if var == "f" and "photos" in of_part:
			return f"{prefix}track f.Id ?? f.Code ?? f.Path ?? $index{suffix}"
		if var in {"i", "l"} and ("OrderLines" in of_part or "BuGiaItems" in of_part):
			return f"{prefix}track {var}.Id ?? $index{suffix}"
		if var == "item" and "dataSourceGrouped" in of_part:
			return f"{prefix}track item.Id ?? item.Code ?? item.Name ?? $index{suffix}"
		if var == "row" and "rawData" in of_part:
			return f"{prefix}track $index{suffix}"
		if var == "s" and re.search(r"\bls\b", of_part):
			return f"{prefix}track s.name ?? s.Code ?? $index{suffix}"
		if var == "p" and "promotion" in of_part.lower():
			return f"{prefix}track p.Id ?? p.Code ?? $index{suffix}"
		if var == "p" and "paymentList" in of_part:
			return f"{prefix}track p.Id ?? p.Code ?? $index{suffix}"
		if var == "i" and re.search(r"\bof\s+item\b", m.group(0)) and "items" not in of_part:
			return f"{prefix}track i.Id ?? $index{suffix}"
		if var == "p" and ("People" in of_part or "people" in of_part or "items" in of_part):
			return f"{prefix}track p.Id ?? p.Code ?? $index{suffix}"
		if var == "r" and "searchNoAccent" in of_part:
			return f"{prefix}track r.Id ?? r.Code ?? r.Name ?? $index{suffix}"
		if var == "field":
			return f"{prefix}track field.Code ?? field.id ?? $index{suffix}"
		if var == "fg":
			return f"{prefix}track $index{suffix}"
		if var in {"control", "i"} and "getKeys" in of_part:
			return f"{prefix}track {var}{suffix}"
		# avoid invalid optional call form in templates
		if expr.startswith("c.get?."):
			expr = "c.get('UniqueId')?.value ?? c.Code ?? c.id ?? c.Property ?? $index"
		return f"{prefix}track {expr}{suffix}"

	content = FOR_TRACK_RE.sub(repl_track, content)
	return content if content != original else original


def main() -> None:
	changed = []
	for path in list(ROOT.rglob("*.html")) + list(ROOT.rglob("*.ts")):
		if should_skip(path):
			continue
		if "node_modules" in path.parts:
			continue
		text = path.read_text(encoding="utf-8")
		if "@for" not in text or "track " not in text:
			continue
		new = transform(text, path)
		if new != text:
			path.write_text(new, encoding="utf-8")
			changed.append(str(path.relative_to(ROOT.parent)))
	print(f"updated {len(changed)} files")
	for c in changed:
		print(c)


if __name__ == "__main__":
	main()
