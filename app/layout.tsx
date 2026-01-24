import type { Metadata } from "next";
import { Fredoka, Nunito, Geist_Mono } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mc.esaps.net"),
  title: {
    default: "喵喵ap~! | Minecraft 服务器",
    template: "%s | 喵喵ap~!",
  },
  description:
    "欢迎来到喵喵ap~! Minecraft 服务器官方网站！一个温馨友好的 MC 社区，支持 Java 版和基岩版，快来加入我们一起冒险吧！",
  keywords: [
    "Minecraft",
    "MC服务器",
    "我的世界",
    "喵喵ap",
    "Minecraft服务器",
    "MC社区",
    "多人联机",
    "Java版",
    "基岩版",
  ],
  authors: [{ name: "喵喵ap~!", url: "https://mc.esaps.net" }],
  creator: "喵喵ap~!",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
  alternates: {
    canonical: "https://mc.esaps.net",
  },
  openGraph: {
    title: "喵喵ap~! | Minecraft 服务器",
    description:
      "欢迎来到喵喵ap~! Minecraft 服务器官方网站！一个温馨友好的 MC 社区，快来加入我们一起冒险吧！",
    url: "https://mc.esaps.net",
    siteName: "喵喵ap~!",
    locale: "zh_CN",
    type: "website",
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "喵喵ap~! Minecraft 服务器",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "喵喵ap~! | Minecraft 服务器",
    description:
      "欢迎来到喵喵ap~! Minecraft 服务器官方网站！一个温馨友好的 MC 社区，快来加入我们一起冒险吧！",
    images: ["/og-image.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "喵喵ap~!",
              description:
                "欢迎来到喵喵ap~! Minecraft 服务器官方网站！一个温馨友好的 MC 社区。",
              url: "https://mc.esaps.net",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://mc.esaps.net/?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
                function updateTheme() {
                  document.documentElement.classList.toggle('dark', darkQuery.matches);
                }
                updateTheme();
                darkQuery.addEventListener('change', updateTheme);
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${fredoka.variable} ${nunito.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
