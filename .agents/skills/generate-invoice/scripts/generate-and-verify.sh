#!/bin/sh
set -eu

if [ "$#" -lt 1 ] || [ "$#" -gt 2 ]; then
  echo "Usage: $0 CONFIG_JSON [OUTPUT_PDF]" >&2
  exit 2
fi

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
REPO_ROOT=$(CDPATH= cd -- "$SCRIPT_DIR/../../../.." && pwd)
CONFIG_PATH=$1

case "$CONFIG_PATH" in
  /*) ;;
  *) CONFIG_PATH="$REPO_ROOT/$CONFIG_PATH" ;;
esac

if [ ! -f "$CONFIG_PATH" ]; then
  echo "Config not found: $CONFIG_PATH" >&2
  exit 2
fi

if [ "$#" -eq 2 ]; then
  OUTPUT_PATH=$2
else
  INVOICE_NUMBER=$(node -e "const c=require(process.argv[1]); process.stdout.write(c.invoice.invoiceNumber)" "$CONFIG_PATH")
  OUTPUT_PATH="Invoice_${INVOICE_NUMBER}.pdf"
fi

case "$OUTPUT_PATH" in
  /*) ;;
  *) OUTPUT_PATH="$REPO_ROOT/$OUTPUT_PATH" ;;
esac

cd "$REPO_ROOT"
INVOICE_CONFIG_FILE="$CONFIG_PATH" ./invoice-pdf "$OUTPUT_PATH"

if [ ! -s "$OUTPUT_PATH" ]; then
  echo "PDF was not created: $OUTPUT_PATH" >&2
  exit 1
fi

QA_DIR="$REPO_ROOT/.tmp/invoice-skill-qa"
mkdir -p "$QA_DIR"
QA_TEXT="$QA_DIR/$(basename "$OUTPUT_PATH" .pdf).txt"

if command -v gs >/dev/null 2>&1; then
  gs -q -sDEVICE=txtwrite -o "$QA_TEXT" "$OUTPUT_PATH"
  PAGE_COUNT=$(gs -q -o - -sDEVICE=bbox "$OUTPUT_PATH" 2>&1 | grep -c "HiResBoundingBox" || true)
  if [ "$PAGE_COUNT" -lt 1 ]; then
    echo "PDF page verification failed" >&2
    exit 1
  fi
fi

echo "$OUTPUT_PATH"
