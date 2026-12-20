import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import Toaster from "@/components/Toaster";
import { BASE, SITE_URL } from "@/lib/site";

const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "vietnamese"],
  weight: ["700", "800"],
  display: "swap",
});
const sans = Be_Vietnam_Pro({
  variable: "--font-vn",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "CASB Keyboard — Gõ phím, đúng chất", template: "%s | CASB Keyboard" },
  description:
    "CASB Keyboard — bàn phím cơ custom, switch, keycap. Xem sản phẩm và liên hệ nhanh qua điện thoại, Zalo, Facebook, Instagram.",
  icons: { icon: `${BASE}/logo.jpg` },
  openGraph: {
    title: "CASB Keyboard — Gõ phím, đúng chất",
    description: "Bàn phím cơ custom cho dân gõ, dân game và dân sáng tạo.",
    images: [`${BASE}/logo.jpg`],
    locale: "vi_VN",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0E0E10" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-dvh bg-bg font-sans text-tx antialiased">
        <Providers>
          <Navbar />
          <main className="overflow-x-clip">{children}</main>
          <Footer />
          <FloatingContact />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
