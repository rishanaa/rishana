import Link from "next/link";
import EditorialPage from "../EditorialPage";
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
    <EditorialPage title={title}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, "\\u003c") }} />
      <p>{description}</p>
      <h2>What can I help you design?</h2>
      <p>I design responsive marketing websites, e-commerce storefronts, and mobile app interfaces. I can also build the frontend or prepare the Figma designs for your development team.</p>
      <h2>How do we work together remotely?</h2>
      <p>Share your audience, goals, and any existing brand or site materials. We can review the site structure and key screens in Figma, then agree on the build and handoff. For an English and Arabic website, include both languages in the brief so we can plan for right-to-left layouts and content review.</p>
      <h2>See examples of my work</h2>
      <ul>
        <li><Link href="/work/purelypea">PurelyPea responsive baby food website</Link></li>
        <li><Link href="/work/raftude">Raftude B2B e-commerce storefront</Link></li>
        <li><Link href="/work/freshfold">Freshfold mobile app design</Link></li>
      </ul>
      <p><Link href="/#contact">Get in touch about your project</Link></p>
    </EditorialPage>
  );
}
