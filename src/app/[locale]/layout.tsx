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
