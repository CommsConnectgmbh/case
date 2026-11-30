// Sicherheits-Header (Sicherheitswelle 5, 30.11.2026).
// CSP: Die Seiten sind statisch; Nonces gingen nur mit dynamischem Rendering je
// Anfrage, deshalb script-src 'self' 'unsafe-inline' mit fester Host-Liste.
// Fremd-Hosts nur fuer die einwilligungspflichtigen Tags aus lib/consent/tags.ts
// (laden erst nach Einwilligung). Der Stripe-Checkout ist eine Navigation
// (window.location), kein Formular, und braucht deshalb keinen Eintrag.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://*.googletagmanager.com https://connect.facebook.net https://snap.licdn.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://www.google.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com https://*.doubleclick.net https://*.google.com https://www.google.de https://www.googleadservices.com https://www.facebook.com https://*.ads.linkedin.com https://pagead2.googlesyndication.com",
  "font-src 'self' data:",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.doubleclick.net https://*.google.com https://www.google.de https://www.googleadservices.com https://pagead2.googlesyndication.com https://connect.facebook.net https://www.facebook.com https://*.ads.linkedin.com",
  "frame-src 'self' https://td.doubleclick.net https://www.googletagmanager.com https://www.facebook.com",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: '/(.*)', headers: SECURITY_HEADERS }];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },
  async redirects() {
    return [
      { source: '/partner-werden', destination: '/partner', permanent: true },
      { source: '/reseller', destination: '/partner', permanent: true },
      { source: '/vertriebspartner', destination: '/partner', permanent: true },
      { source: '/ratgeber/5g-einsatzkoffer-bos', destination: '/ratgeber', permanent: true },
      // Alter Slug legte IP67 fuer das Produkt nahe; das fertige 5G Case hat keine IP-Schutzart.
      { source: '/ratgeber/ip67-5g-koffer-outdoor', destination: '/ratgeber/outdoor-5g-koffer', permanent: true },
    ];
  },
};

export default nextConfig;
