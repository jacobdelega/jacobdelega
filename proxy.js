// Temporary holding page: every request gets this page with a 503 status,
// which tells search engines the site is down for now, not gone.
// To bring the full site back, delete this file (or revert its commit) and push.

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Jacob Delega</title>
<style>
  :root { color-scheme: light; }
  html, body { height: 100%; margin: 0; }
  body {
    display: grid; place-items: center;
    background: #ffffff; color: #0e1020;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  main { padding: 24px; text-align: center; max-width: 32rem; }
  h1 { font-size: clamp(1.75rem, 5vw, 2.5rem); letter-spacing: -0.02em; margin: 0 0 12px; }
  p { color: #5c6072; font-size: 1.05rem; line-height: 1.6; margin: 0; }
</style>
</head>
<body>
<main>
  <h1>This site is being updated.</h1>
  <p>Last updated: December 17, 2026</p>
</main>
</body>
</html>`

export function proxy() {
  return new Response(html, {
    status: 503,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'retry-after': '86400',
      'cache-control': 'no-store',
    },
  })
}

export const config = {
  matcher: '/:path*',
}
