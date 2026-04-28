#!/usr/bin/env bash
#
# check-banned-patterns.sh
#
# Scans client/src/ for forbidden brand-color literals and class names that
# Task #8 manually swept out of the page files. If any match is found, the
# script exits non-zero and prints the offending file + line number, so it
# can be wired into a pre-commit hook, CI step, or run by hand.
#
# Banned patterns (keep this list in sync with replit.md):
#   #B2EBF9               -> old cyan; use #47d8ff instead
#   #FF2020               -> old red;  use #FB0000 instead
#   border-gray-200       -> use border-white/10 (or brand token) on dark UI
#   text-gray-<digit>     -> use text-white/70, text-muted-foreground, etc.
#   shadow-2xl/xl/lg      -> overpowered card shadows; use card-glow-* helpers
#
# Excludes:
#   client/src/components/ui/  -> shadcn primitives (library code, not "cards")
#   client/src/index.css       -> legitimate --shadow-* CSS variable defs
#
# Usage:
#   bash scripts/check-banned-patterns.sh
#
set -u

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET_DIR="${ROOT_DIR}/client/src"

if ! command -v rg >/dev/null 2>&1; then
  echo "check-banned-patterns: ripgrep (rg) is required but not installed." >&2
  exit 2
fi

if [ ! -d "${TARGET_DIR}" ]; then
  echo "check-banned-patterns: target directory not found: ${TARGET_DIR}" >&2
  exit 2
fi

PATTERN='#B2EBF9|#FF2020|border-gray-200|text-gray-[0-9]|shadow-(2xl|xl|lg)'

# -n line numbers, -i case-insensitive (catches #b2ebf9 lowercase too),
# --no-heading so each line is "path:line:match" for easy grepping.
MATCHES="$(
  rg -n -i --no-heading \
    --glob '!client/src/components/ui/**' \
    --glob '!client/src/index.css' \
    -e "${PATTERN}" \
    "${TARGET_DIR}" || true
)"

if [ -n "${MATCHES}" ]; then
  echo "Banned brand patterns detected in client/src/:"
  echo
  echo "${MATCHES}"
  echo
  echo "Allowed replacements:"
  echo "  #B2EBF9         -> #47d8ff (brand cyan)"
  echo "  #FF2020         -> #FB0000 (brand red)"
  echo "  border-gray-200 -> border-white/10 or a brand token"
  echo "  text-gray-<n>   -> text-white/70, text-muted-foreground, etc."
  echo "  shadow-2xl|xl|lg-> card-glow-cyan / card-glow-lilac / card-glow-red"
  exit 1
fi

echo "check-banned-patterns: clean (no banned literals in client/src/)."
exit 0
