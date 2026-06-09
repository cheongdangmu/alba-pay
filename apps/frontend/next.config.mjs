/** @type {import('next').NextConfig} */
const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:4000';

const nextConfig = {
  // 모노레포 공용 패키지(@albapay/shared)를 Next 빌드에서 트랜스파일
  transpilePackages: ['@albapay/shared'],
  async rewrites() {
    return [
      // /api 요청을 백엔드(Express, 기본 4000)로 프록시
      { source: '/api/:path*', destination: `${backendUrl}/api/:path*` },
    ];
  },
};

export default nextConfig;
