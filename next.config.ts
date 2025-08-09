import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  generateBuildId: async () => {
    // This adds a unique build ID, which can help with caching issues.
    return new Date().getTime().toString();
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
