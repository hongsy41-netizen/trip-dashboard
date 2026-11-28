import type { NextConfig } from "next";

/**
 * GitHub Pages 프로젝트 사이트는 /<repo-name> 하위 경로에 배포됩니다.
 * CI 워크플로에서 BASE_PATH=/<repo-name> 을 주입하고,
 * 로컬 개발/빌드에서는 비워두면 루트(/)로 동작합니다.
 */
const basePath = (process.env.BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  outputFileTracingRoot: process.cwd(),
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
};

export default nextConfig;
