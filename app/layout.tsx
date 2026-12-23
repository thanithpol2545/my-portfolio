import type { Metadata } from "next";
import { Noto_Sans_Thai, Inter, Geist_Mono, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./base44.css";
import "./portfolio-theme.css";
import "./dark-theme.css";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-thai",
  display: "swap",
});

const inter = Inter({ subsets: ["latin"], variable: "--inter" });
const geist = Geist_Mono({ subsets: ["latin"], variable: "--geist" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--jetbrains" });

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
    <html lang="en" suppressHydrationWarning className={`${notoSansThai.variable} ${inter.variable} ${geist.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'try { document.documentElement.dataset.theme = localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light"; } catch {}' }} />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
