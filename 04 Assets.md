# Public Assets

Source files from `~/Documents/packrs-site`. Auto-copied into Obsidian for reading — the runnable project lives on disk outside the vault.

## `public/og.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#07090d"/>
      <stop offset="100%" stop-color="#0d1117"/>
    </linearGradient>
    <radialGradient id="glow1" cx="20%" cy="30%" r="40%">
      <stop offset="0%" stop-color="#14dbad" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#14dbad" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="85%" cy="75%" r="35%">
      <stop offset="0%" stop-color="#dbd814" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#dbd814" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="logo" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#dbd814"/>
      <stop offset="100%" stop-color="#14dbad"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow1)"/>
  <rect width="1200" height="630" fill="url(#glow2)"/>
  <g transform="translate(80, 80)">
    <rect width="72" height="72" rx="16" fill="url(#logo)"/>
    <text x="36" y="52" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="48" font-weight="900" fill="#07090d">P</text>
  </g>
  <text x="180" y="136" font-family="system-ui, -apple-system, sans-serif" font-size="32" font-weight="700" fill="#f5f7fa">Packrs Courier</text>
  <text x="80" y="320" font-family="system-ui, -apple-system, sans-serif" font-size="88" font-weight="800" fill="#f5f7fa">Your parcels,</text>
  <text x="80" y="420" font-family="system-ui, -apple-system, sans-serif" font-size="88" font-weight="800" fill="#f5f7fa">delivered <tspan fill="#dbd814">today</tspan>.</text>
  <text x="80" y="510" font-family="system-ui, -apple-system, sans-serif" font-size="28" fill="#9aa4b2">Same-day delivery · Kathmandu · Lalitpur · Bhaktapur</text>
  <rect x="80" y="550" width="200" height="4" fill="#14dbad" rx="2"/>
</svg>

```

## `public/logo.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" width="240" height="64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#dbd814"/>
      <stop offset="100%" stop-color="#14dbad"/>
    </linearGradient>
  </defs>
  <rect x="8" y="12" width="40" height="40" rx="10" fill="url(#g)"/>
  <text x="28" y="42" text-anchor="middle" font-family="system-ui, sans-serif" font-size="26" font-weight="900" fill="#07090d">P</text>
  <text x="60" y="42" font-family="system-ui, sans-serif" font-size="26" font-weight="800" fill="#f5f7fa">Packrs</text>
</svg>

```

