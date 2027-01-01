import type { NextConfig } from "next";

// Public values only (same as `vars` in wrangler.jsonc). They must be known at
// build time to end up in the browser bundle; wrangler vars are runtime-only.
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://tgbrnlqzxbkdbtwttytr.supabase.co";
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_tvHuwf4a3-3Qtpt8fRkhYA_ojfeqoym";

// Next.js inlines hydration scripts, so script-src needs 'unsafe-inline'
// (a nonce-based CSP would force dynamic rendering on every page).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self' ${supabaseUrl} ${supabaseUrl.replace("https://", "wss://")}`.trim(),
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const baseHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_SUPABASE_URL: supabaseUrl,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: supabaseKey,
  },
  async headers() {
    return [
      // The TinaCMS admin (/admin) needs its own script/connect sources, so it
      // gets the base headers without the CSP.
      { source: "/:path*", headers: baseHeaders },
      {
        source: "/((?!admin).*)",
        headers: [{ key: "Content-Security-Policy", value: csp }],
      },
    ];
  },
};

export default nextConfig;
