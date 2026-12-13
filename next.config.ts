import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin( './src/lib/i18n/request.ts');
const backendUrl = process.env.BACKEND_URL || 'http://localhost:1337';

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async rewrites() {
    return [
      {
        source: '/uploads/:path*',
        destination: `${backendUrl}/uploads/:path*`,
      },
      {
        source: '/api/:path*',
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
  sassOptions: {
    additionalData: `@use "@/styles/mixin.scss" as *;`,
    // 如果你的 mixin 文件路径不同，请相应地修改 "@/styles/mixin.scss"
  },
   typescript: {
    // ⚠️ 构建时完全跳过 TS 类型检查
    ignoreBuildErrors: true,
  },
  
};

export default withNextIntl(nextConfig);
