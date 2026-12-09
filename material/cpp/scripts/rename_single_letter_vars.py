#!/usr/bin/env python3
"""Rename single-letter identifiers in material/cpp classroom sources.

Skips strings, char literals, // and /* */ comments, and raw #include lines.
Skips any path under a ``libs`` directory (vendored SDL, etc.).
Does not touch identifiers that are not exactly one lowercase a-z letter.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

RENAME = {
    "a": "valorA",
    "b": "valorB",
    "c": "valorC",
    "d": "valorD",
    "e": "codigoError",
    "f": "valorF",
    "g": "valorG",
    "h": "valorH",
    "i": "indice",
    "j": "indiceCol",
    "k": "indiceCapa",
    "l": "valorL",
    "m": "cantidadM",
    "n": "cantidad",
    "o": "valorO",
    "p": "puntero",
    "q": "punteroAux",
    "r": "valorR",
    "s": "valorS",
    "t": "temporal",
    "u": "valorU",
    "v": "valorV",
    "w": "valorW",
    "x": "coordX",
    "y": "coordY",
    "z": "coordZ",
}


def transform(source: str) -> str:
    out: list[str] = []
    i = 0
    length = len(source)
    in_line_comment = False
    in_block_comment = False
    in_string = False
    in_char = False
    string_escape = False

    while i < length:
        ch = source[i]
        nxt = source[i + 1] if i + 1 < length else ""

        if in_line_comment:
            out.append(ch)
            if ch == "\n":
                in_line_comment = False
            i += 1
            continue

        if in_block_comment:
            out.append(ch)
            if ch == "*" and nxt == "/":
                out.append(nxt)
                i += 2
                in_block_comment = False
                continue
            i += 1
            continue

        if in_string:
            out.append(ch)
            if string_escape:
                string_escape = False
            elif ch == "\\":
                string_escape = True
            elif ch == '"':
                in_string = False
            i += 1
            continue

        if in_char:
            out.append(ch)
            if string_escape:
                string_escape = False
            elif ch == "\\":
                string_escape = True
            elif ch == "'":
                in_char = False
            i += 1
            continue

        if ch == "/" and nxt == "/":
            out.append(ch)
            out.append(nxt)
            i += 2
            in_line_comment = True
            continue

        if ch == "/" and nxt == "*":
            out.append(ch)
            out.append(nxt)
            i += 2
            in_block_comment = True
            continue

        if ch == '"':
            out.append(ch)
            in_string = True
            string_escape = False
            i += 1
            continue

        if ch == "'":
            out.append(ch)
            in_char = True
            string_escape = False
            i += 1
            continue

        # Whole-line #include: copy until newline without renaming
        if ch == "#":
            line_end = source.find("\n", i)
            if line_end == -1:
                line_end = length
            line = source[i:line_end]
            if re.match(r"#\s*include\b", line):
                out.append(line)
                i = line_end
                continue

        if ch.isalpha() or ch == "_":
            start = i
            i += 1
            while i < length and (source[i].isalnum() or source[i] == "_"):
                i += 1
            ident = source[start:i]
            if len(ident) == 1 and ident in RENAME:
                out.append(RENAME[ident])
            else:
                out.append(ident)
            continue

        out.append(ch)
        i += 1

    return "".join(out)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "root",
        nargs="?",
        default=str(
            Path(__file__).resolve().parents[1] / "src",
        ),
    )
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    root = Path(args.root)
    changed = 0
    paths: list[Path] = []
    for pattern in ("*.cpp", "*.c", "*.h", "*.hpp"):
        paths.extend(root.rglob(pattern))
    for path in sorted(set(paths)):
        # Nunca tocar terceros (SDL, etc.)
        if "libs" in path.parts:
            continue
        original = path.read_text(encoding="utf-8")
        updated = transform(original)
        if updated != original:
            changed += 1
            if not args.dry_run:
                path.write_text(updated, encoding="utf-8", newline="\n")
            print(path.relative_to(root))
    print(f"files_changed={changed}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
