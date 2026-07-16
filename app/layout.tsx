import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const incoming = await headers();
  const host = incoming.get("host") ?? "localhost:3000";
  const protocol = incoming.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    metadataBase: new URL(origin),
    title: "《1984》｜一本书，一次警报",
    description: "一场写给未读者的《1984》沉浸式分享：用十分钟看懂大洋国、人物关系与奥威尔留下的警报。",
    icons: { icon: "/favicon.png", shortcut: "/favicon.png" },
    openGraph: {
      title: "一本书，一次警报｜《1984》阅读分享",
      description: "如果有人能决定你该如何思考，你还拥有真正的自由吗？",
      type: "website",
      locale: "zh_CN",
      images: [{ url: `${origin}/og.png`, width: 1792, height: 945, alt: "《1984》阅读分享：一本书，一次警报" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "一本书，一次警报｜《1984》阅读分享",
      description: "如果有人能决定你该如何思考，你还拥有真正的自由吗？",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
