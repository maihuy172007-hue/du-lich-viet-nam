import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Việt Nam 3 Miền – Cẩm nang Du lịch Bắc · Trung · Nam",
  description:
    "Khám phá vẻ đẹp du lịch 3 miền Việt Nam: Hà Nội, Vịnh Hạ Long, Sa Pa, Ninh Bình, Hội An, Đà Nẵng, Đà Lạt, Cần Thơ và Phú Quốc với lịch trình, ẩm thực, video và âm thanh bản địa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen font-sans bg-[#faf8f5] text-stone-900">
        {children}
      </body>
    </html>
  );
}
