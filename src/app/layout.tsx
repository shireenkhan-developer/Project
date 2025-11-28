import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Sahira Gul - Consultant Dermatologist | Islamabad",
  description: "Dr. Sahira Gul, Consultant Dermatologist & Aesthetic Medicine Expert in Islamabad. Specializing in acne treatment, anti-aging, laser therapy, and comprehensive skin care solutions. M.B.B.S | F.C.P.S (Dermatology)",
  keywords: "dermatologist Islamabad, skin care specialist, Dr. Sahira Gul, acne treatment, anti-aging, laser therapy, aesthetic medicine, FCPS dermatology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
