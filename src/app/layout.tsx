import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Sahira Gul - Consultant Dermatologist | Islamabad",
  description: "Dr. Sahira Gul, Consultant Dermatologist & Aesthetic Medicine Expert with 11+ years experience in Islamabad. MBBS, FCPS (Dermatology). Specializing in laser treatments, PRP therapy, acne, pigmentation, hair loss, and skin rejuvenation.",
  keywords: "dermatologist Islamabad, Dr. Sahira Gul, FCPS dermatologist, laser hair removal, PRP therapy, acne treatment, melasma, pigmentation, skin specialist Pakistan, cosmetic dermatology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
