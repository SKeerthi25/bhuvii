import { SITE_CONFIG } from "@/lib/site-config";

export function JsonLd() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LandscapingService",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phoneIntl,
    email: SITE_CONFIG.email,
    image: `${SITE_CONFIG.url}/images/hero-1.jpg`,
    description: SITE_CONFIG.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.town,
      postalCode: SITE_CONFIG.address.postcode,
      addressCountry: "GB",
    },
    areaServed: [
      "Bilston",
      "Wolverhampton",
      "Dudley",
      "Walsall",
      "West Bromwich",
      "Sedgley",
      "Tipton",
      "West Midlands",
    ],
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.director.name,
      jobTitle: SITE_CONFIG.director.role,
    },
    priceRange: "££",
  };

  const directorSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.director.name,
    jobTitle: SITE_CONFIG.director.role,
    worksFor: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    image: `${SITE_CONFIG.url}${SITE_CONFIG.director.portrait}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(directorSchema) }}
      />
    </>
  );
}
