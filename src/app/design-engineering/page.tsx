import Link from "next/link";
import EditorialPage from "../EditorialPage";
import { pageMetadata } from "../site";

export const metadata = pageMetadata("/design-engineering", "Design Engineering & Figma to Next.js | Rishana A M", "See how Rishana A M turns Figma designs into responsive Next.js websites and uses Claude and Codex during frontend development.");

export default function DesignEngineeringPage() {
  return (
    <EditorialPage title="Design engineering">
      <h2>How do I turn a Figma design into a live Next.js website?</h2>
      <p>I start with the page structure, typography, and components in Figma. In Next.js, I translate those decisions into reusable components and responsive layouts, then check the result in the browser at narrow and wide widths.</p>
      <h2>Where do Claude and Codex fit?</h2>
      <p>I use AI-assisted coding, sometimes called vibe coding, to draft code and iterate on implementation. I review the changes against the design and check navigation, legibility, and interaction states as part of the frontend work.</p>
      <h2>See the designs and live sites</h2>
      <p>The <Link href="/work/purelypea">PurelyPea</Link> and <Link href="/work/raftude">Raftude</Link> case studies link to Figma and live websites so you can compare the design with the result.</p>
    </EditorialPage>
  );
}
