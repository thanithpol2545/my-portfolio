import type { Metadata } from "next";
import { Noto_Sans_Thai, Noto_Sans } from "next/font/google";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-thai",
  display: "swap",
});

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thanithpol Thiramongkolchai — AI / Data / Full Stack",
  description:
    "Portfolio of Thanithpol Thiramongkolchai, AI Business Architect & AI/ML Engineer building intelligent products from data to deployment.",
  metadataBase: new URL("https://thanithpol-portfolio.vercel.app"),
  openGraph: {
    title: "Thanithpol Thiramongkolchai — AI / Data / Full Stack",
    description: "AI/ML, LLM, Data Engineering and product-building portfolio.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${notoSansThai.variable} ${notoSans.variable} bg-white`}>
      <body className="min-h-screen bg-white text-[#09090b] antialiased selection:bg-[#18181b] selection:text-white">
        {children}
      </body>
    </html>
  );
}
