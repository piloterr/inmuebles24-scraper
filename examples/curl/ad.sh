#!/usr/bin/env bash
# Inmuebles24 Ad API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./ad.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/inmuebles24/ad" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://www.inmuebles24.com/propiedades/clasificado/veclapin-pent-house-venta-col.-polanco-iv-seccion-148665811.html
