import Portfolio from "../Portfolio";
import { pageMetadata, siteName, siteUrl } from "../site";

const title = "Web design for UAE businesses";
const description = "Rishana A M offers remote website design, UI/UX design, and frontend development for businesses and product teams across the United Arab Emirates.";

export const metadata = pageMetadata("/web-design-uae", `${title} | ${siteName}`, description);

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: title,
  description,
  url: `${siteUrl}/web-design-uae`,
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
  provider: { "@type": "Person", name: siteName, url: `${siteUrl}/`, jobTitle: "UI/UX Designer and Frontend Developer" },
};

export default function UaeWebDesignPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, "\\u003c") }} />
      <Portfolio forUae />
    </>
  );
}
