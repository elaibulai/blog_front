import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "@/styles/globals.scss";
import Header from "@/modules/layout/components/header";
import Footer from "@/modules/layout/components/footer";
import World from "@/modules/common/components/world";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: {
    default: "林一舟 · 个人主页",
    template: "%s · 林一舟",
  },
  description: "一个关于前端、设计与生活的个人主页。作品、照片与日常。",
  keywords: ["个人主页", "前端开发", "数字媒体", "作品集"],
  openGraph: {
    title: "林一舟 · 个人主页",
    description: "一个关于前端、设计与生活的个人主页。",
    type: "website",
  },
};

export default async function RootLayout({
  params,
  children,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html
      lang="zh-CN"
      className={`${spaceGrotesk.variable}`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider messages={messages}>
          <World />
          <Header />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
