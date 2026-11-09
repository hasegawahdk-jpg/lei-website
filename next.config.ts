import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // www 付きで来たアクセスは lei-inc.jp に転送する（同じページが2つのURLで出ないように）
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.lei-inc.jp' }],
        destination: 'https://lei-inc.jp/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
