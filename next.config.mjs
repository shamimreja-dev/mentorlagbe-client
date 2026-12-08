const API = process.env.NEXT_PUBLIC_API_URL;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Auth requests go through the Next.js domain, so the session cookie is
  // first-party in production. This keeps users logged in after reload
  // and avoids cross-site cookie problems on Vercel.
  async rewrites() {
    return [{ source: "/api/auth/:path*", destination: `${API}/api/auth/:path*` }];
  },
};

export default nextConfig;