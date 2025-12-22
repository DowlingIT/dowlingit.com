import "../app/globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Enterprise Software Development & Consulting | Dowling IT | Scientific Applications Expert",
  description: "Professional software development and consulting services specializing in enterprise applications, cloud architecture, and scientific software. Expert in C#/.NET, AWS, LIMS development, Security and regulated industries.",
  keywords: ["enterprise software development", "software consulting", "scientific software", "LIMS development", "cloud architecture", "C# .NET", "NodeJS", "AWS", "technical architecture", "laboratory software", "regulatory compliance"],
  authors: [{ name: "Jeremy Dowling" }],
  openGraph: {
    title: "Enterprise Software Development & Consulting | Dowling IT",
    description: "Expert software development and consulting for enterprise applications, scientific software, and cloud architecture. 15+ years experience in regulated industries.",
    type: "website",
    url: "https://dowlingit.com",
  },
  alternates: {
    canonical: "https://dowlingit.com",
  },
  icons: {
    icon: "/favicon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Dowling IT, Inc.",
  description: "Professional software development and consulting services specializing in enterprise applications, cloud architecture, and scientific software",
  founder: {
    "@type": "Person",
    name: "Jeremy Dowling",
    jobTitle: "Founder & Principal Consultant",
    alumniOf: "Binghamton University",
    knowsAbout: ["Enterprise Software Development", "Cloud Architecture", "Scientific Software", "LIMS Development", "Technical Leadership"]
  },
  foundingDate: "2008",
  areaServed: "United States",
  serviceType: ["Software Development", "Technical Consulting", "Cloud Architecture", "Scientific Software Development"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software Development Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Enterprise Software Development",
          description: "Full-stack web applications using modern technologies"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Technical Architecture",
          description: "System design, legacy modernization, API development"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Scientific & Laboratory Software",
          description: "LIMS development, laboratory automation, analytical data management"
        }
      }
    ]
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
