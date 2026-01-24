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
  title: "喵喵ap~!",
  description: "欢迎来到喵喵ap~! MC服务器官方网站！",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "喵喵ap~!",
    description: "欢迎来到喵喵ap~! MC服务器官方网站！",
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
    title: "喵喵ap~!",
    description: "欢迎来到喵喵ap~! MC服务器官方网站！",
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
