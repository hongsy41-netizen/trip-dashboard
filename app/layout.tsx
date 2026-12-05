import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Trip Dashboard",
  description: "여행·출장 일정·예약·비용을 한 곳에서 관리하는 개인 대시보드",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Vercel Web Analytics: Vercel 빌드에서만 삽입한다.
  // GitHub Pages(정적 배포, BASE_PATH 하위 경로)에서는 스크립트 요청이 404가 되므로 넣지 않는다.
  const showAnalytics = process.env.VERCEL === "1";

  return (
    <html lang="ko">
      <body className="min-h-screen antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
        {showAnalytics ? <Analytics /> : null}
      </body>
    </html>
  );
}
