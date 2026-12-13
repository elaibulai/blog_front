import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "@/styles/globals.scss";
import Header from "@/modules/layout/components/header";
import Footer from "@/modules/layout/components/footer";
import { NextIntlClientProvider } from "next-intl";


const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk"
});

export const metadata: Metadata = {
  title: "CBCF",
  description: "CBCF",
};

export default async function RootLayout({
  params,
  children,
}: LayoutProps<"/[locale]">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable}`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider messages={null}>
          <Header />
          {children}
          <Footer />

        </NextIntlClientProvider>

      </body>
    </html>
  );
}
