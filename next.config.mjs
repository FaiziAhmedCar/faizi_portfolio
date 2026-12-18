const rawCloudifyUrl = (
  process.env.URL ||
  process.env.NEXT_PUBLIC_CLOUDIFY_URL ||
  "http://hp9kznowoq9d56d62na5hqje.72.62.197.236.sslip.io"
).replace(/\/+$/, "");

// sslip.io upstream uses an untrusted cert on HTTPS; proxy over HTTP server-side
const cloudifyOrigin = rawCloudifyUrl.replace(
  /^https:\/\/([^/]*\.sslip\.io)/i,
  "http://$1"
);

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  images: {
    unoptimized: true,
  },
  transpilePackages: ['three'],
  async rewrites() {
    return [
      {
        source: '/cdn/:path*',
        destination: `${cloudifyOrigin}/cdn/:path*`,
      },
    ];
  },
};

export default nextConfig;
