import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import ScrollManager from "@/components/ScrollManager";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#022653",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Excellence Education Academy | Goa's Leading Culinary & Hospitality Academy",
    template: `%s`,
  },
  description:
    "Goa's first CTH-accredited culinary and hospitality institute. Professional Diplomas & Certificates in Culinary Skills, Patisserie, Cruise Hospitality, Front Office, and Bartending with 100% placement assistance.",
  keywords: [
    "Culinary Academy Goa",
    "Hospitality Institute Goa",
    "CTH Accredited Culinary School",
    "Diploma in Culinary Skills Goa",
    "Patisserie courses Goa",
    "Cruise ship hospitality training",
    "Chef training institute Goa",
    "Excellence Education Academy",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title:
      "Excellence Education Academy | Goa's Leading Culinary & Hospitality Academy",
    description:
      "Goa's first CTH-accredited institute for culinary arts, pastry, cruise line hospitality, and hotel management with dedicated placement assistance.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: "/logo1.png",
        width: 800,
        height: 666,
        alt: "Excellence Education Academy Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Excellence Education Academy | Goa's Leading Culinary & Hospitality Academy",
    description:
      "Goa's first CTH-accredited institute for culinary arts, pastry, cruise line hospitality, and hotel management.",
    images: ["/logo1.png"],
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo1.png`,
      image: `${SITE_URL}/eea-gallary/eea-gallary1.jpg`,
      description:
        "Goa's premier CTH-UK accredited culinary arts, patisserie, bartending, and cruise hospitality training academy in Alto Porvorim, Goa.",
      telephone: ["+91-8329208271", "+91-832-2418414"],
      email: "contact@exceleduacademy.com",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "The Capital, 660/3, above Max Showroom, near O'Coqueiro Restaurant, Defence Colony, Alto Porvorim",
        addressLocality: "Porvorim",
        addressRegion: "Goa",
        postalCode: "403521",
        addressCountry: "IN",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "10:00",
          closes: "17:00",
        },
      ],
      sameAs: [
        "https://www.instagram.com/excellence_education_academy/",
        "https://www.facebook.com/excellenceeducationacademygoa/",
      ],
      hasMap:
        "https://www.google.com/maps/search/?api=1&query=Excellence+Education+Academy+The+Capital+660%2F3+Alto+Porvorim+Goa+403521",
      areaServed: [
        { "@type": "State", name: "Goa" },
        { "@type": "Country", name: "India" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9FD] text-[#1A1B1F] selection:gold-metallic selection:text-[#3E2E00]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA),
          }}
        />
        <ScrollManager />
        <Header />
        <div className="flex-1 flex flex-col">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
