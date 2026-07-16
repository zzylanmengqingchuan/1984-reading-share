import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://zzylanmengqingchuan.github.io/1984-reading-share";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "《1984》｜一本书，一次警报",
  description: "一场写给未读者的《1984》沉浸式分享：用十分钟看懂大洋国、人物关系与奥威尔留下的警报。",
  icons: { icon: `${siteUrl}/favicon.png`, shortcut: `${siteUrl}/favicon.png` },
  openGraph: {
    title: "一本书，一次警报｜《1984》阅读分享",
    description: "如果有人能决定你该如何思考，你还拥有真正的自由吗？",
    type: "website",
    locale: "zh_CN",
    images: [{ url: `${siteUrl}/og.png`, width: 1792, height: 945, alt: "《1984》阅读分享：一本书，一次警报" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "一本书，一次警报｜《1984》阅读分享",
    description: "如果有人能决定你该如何思考，你还拥有真正的自由吗？",
    images: [`${siteUrl}/og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
