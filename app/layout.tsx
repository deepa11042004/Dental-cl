import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aura Dental Luxury Studio | Best Dental Clinic in Delhi NCR",
  description: "Experience world-class dental care, implants, aligners, smile makeovers, and cosmetic dentistry at Delhi's premium dental clinic. Serving 50,000+ happy patients with 15+ years of clinical excellence.",
  keywords: [
    "Dental Clinic Delhi",
    "Best Dentist Delhi",
    "Dental Implants Delhi",
    "Root Canal Treatment Delhi",
    "Smile Makeover Delhi",
    "Orthodontist Delhi",
    "Cosmetic Dentist Delhi",
    "Teeth Whitening Delhi",
    "Invisalign Delhi NCR",
    "Aura Dental Studio Delhi",
    "Premium Dental Clinic India"
  ],
  authors: [{ name: "Aura Dental Clinic Team" }],
  creator: "Aura Dental Luxury Studio",
  publisher: "Aura Dental Luxury Studio",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    title: "Aura Dental Luxury Studio | Best Dental Clinic in Delhi NCR",
    description: "Experience world-class dental care, implants, aligners, smile makeovers, and cosmetic dentistry at Delhi's premium dental clinic.",
    url: "https://www.auradentaldelhi.in",
    siteName: "Aura Dental Luxury Studio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aura Dental Luxury Studio | Best Dental Clinic in Delhi NCR",
    description: "Transform your smile with advanced dentistry, digital scans, and pain-free treatments from experienced specialists.",
  },
  alternates: {
    canonical: "https://www.auradentaldelhi.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Local SEO Schema Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "name": "Aura Dental Luxury Studio",
    "image": "https://www.auradentaldelhi.in/images/clinic-exterior.jpg",
    "@id": "https://www.auradentaldelhi.in/#dentist",
    "url": "https://www.auradentaldelhi.in",
    "telephone": "+919999988888",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "M-45, Greater Kailash II, M Block Market",
      "addressLocality": "New Delhi",
      "addressRegion": "Delhi NCR",
      "postalCode": "110048",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 28.5342,
      "longitude": 77.2431
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        "opens": "09:00",
        "closes": "21:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "10:00",
        "closes": "17:00"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/auradentaldelhi",
      "https://www.instagram.com/auradentaldelhi",
      "https://www.youtube.com/auradentaldelhi"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "1840"
    }
  };

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col no-scrollbar">
        {children}
      </body>
    </html>
  );
}
