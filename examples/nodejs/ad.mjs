// Inmuebles24 Ad API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node ad.mjs

const params = new URLSearchParams({
  "query": "https://www.inmuebles24.com/propiedades/clasificado/veclapin-pent-house-venta-col.-polanco-iv-seccion-148665811.html",
});

const response = await fetch(`https://api.piloterr.com/v2/inmuebles24/ad?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
