import "../app/globals.css";
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Enterprise Software Development &amp; Consulting | Dowling IT | Scientific Applications Expert</title>
        <meta name="description" content="Professional software development and consulting services specializing in enterprise applications, cloud architecture, and scientific software. Expert in C#/.NET, AWS, LIMS development, Security and regulated industries." />
        <meta name="keywords" content="enterprise software development, software consulting, scientific software, LIMS development, cloud architecture, C# .NET, NodeJS, AWS, technical architecture, laboratory software, regulatory compliance" />
        <meta name="author" content="Jeremy Dowling" />
        <meta property="og:title" content="Enterprise Software Development &amp; Consulting | Dowling IT" />
        <meta property="og:description" content="Expert software development and consulting for enterprise applications, scientific software, and cloud architecture. 15+ years experience in regulated industries." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://dowlingit.com" />
        <link rel="canonical" href="https://dowlingit.com" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{
          \"@context\": \"https://schema.org\",
          \"@type\": \"ProfessionalService\",
          \"name\": \"Dowling IT, Inc.\",
          \"description\": \"Professional software development and consulting services specializing in enterprise applications, cloud architecture, and scientific software\",
          \"founder\": {\n            \"@type\": \"Person\",\n            \"name\": \"Jeremy Dowling\",\n            \"jobTitle\": \"Founder & Principal Consultant\",\n            \"alumniOf\": \"Binghamton University\",\n            \"knowsAbout\": [\"Enterprise Software Development\", \"Cloud Architecture\", \"Scientific Software\", \"LIMS Development\", \"Technical Leadership\"]\n          },\n          \"foundingDate\": \"2008\",\n          \"areaServed\": \"United States\",\n          \"serviceType\": [\"Software Development\", \"Technical Consulting\", \"Cloud Architecture\", \"Scientific Software Development\"],\n          \"hasOfferCatalog\": {\n            \"@type\": \"OfferCatalog\",\n            \"name\": \"Software Development Services\",\n            \"itemListElement\": [\n              {\n                \"@type\": \"Offer\",\n                \"itemOffered\": {\n                  \"@type\": \"Service\",\n                  \"name\": \"Enterprise Software Development\",\n                  \"description\": \"Full-stack web applications using modern technologies\"\n                }\n              },\n              {\n                \"@type\": \"Offer\",\n                \"itemOffered\": {\n                  \"@type\": \"Service\",\n                  \"name\": \"Technical Architecture\",\n                  \"description\": \"System design, legacy modernization, API development\"\n                }\n              },\n              {\n                \"@type\": \"Offer\",\n                \"itemOffered\": {\n                  \"@type\": \"Service\",\n                  \"name\": \"Scientific & Laboratory Software\",\n                  \"description\": \"LIMS development, laboratory automation, analytical data management\"\n                }\n              }\n            ]\n          }\n        }` }} />        
      </head>
      <body>{children}</body>
    </html>
  );
}
