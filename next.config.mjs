/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        // The resume moved to /Elton_Sakyi_CV.pdf with the v3 redesign. The old
        // path was live for months and is linked from applications already sent,
        // so it has to keep resolving. Permanent, because the new path is the
        // canonical one from here on.
        source: "/Elton_Sakyi_Resume.pdf",
        destination: "/Elton_Sakyi_CV.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
