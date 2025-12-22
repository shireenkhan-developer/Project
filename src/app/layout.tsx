import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

// Optimized font loading - eliminates render-blocking
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Dr. Sahira Gul - Consultant Dermatologist | Islamabad",
  description: "Dr. Sahira Gul, Consultant Dermatologist & Aesthetic Medicine Expert with 11+ years experience in Islamabad. MBBS, FCPS (Dermatology). Specializing in laser treatments, PRP therapy, acne, pigmentation, hair loss, and skin rejuvenation.",
  keywords: "dermatologist Islamabad, Dr. Sahira Gul, FCPS dermatologist, laser hair removal, PRP therapy, acne treatment, melasma, pigmentation, skin specialist Pakistan, cosmetic dermatology",
  icons: {
    icon: [
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "android-chrome-192x192",
        url: "/favicon/android-chrome-192x192.png",
      },
      {
        rel: "android-chrome-512x512",
        url: "/favicon/android-chrome-512x512.png",
      },
    ],
  },
  manifest: "/favicon/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className={`${poppins.className} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
