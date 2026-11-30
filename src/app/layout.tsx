import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { SITE_URL } from "@/config";
import { CookieBanner } from "@/components/CookieBanner";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const description =
  "Automatización creada por un mecánico, para talleres. Recupera las llamadas que pierdes. Si en 30 días no te hemos traído llamadas recuperadas, no pagas.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mecavon Systems | Automatización creada por un mecánico, para talleres",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Tú reparas. Mecavon se encarga del resto.",
    description,
    siteName: "Mecavon Systems",
    locale: "es_ES",
    type: "website",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
