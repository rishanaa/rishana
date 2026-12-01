import Link from "next/link";
import EditorialPage from "../EditorialPage";
import { recentProjects } from "../projects";
import { pageMetadata } from "../site";

export const metadata = pageMetadata("/work", "UI/UX & Web Design Case Studies | Rishana A M", "Explore Rishana A M’s work on a baby food website, a B2B wholesale storefront, and a mobile laundry app.");

export default function WorkPage() {
  return (
    <EditorialPage title="Design case studies">
      <p>I’m Rishana A M, a UI/UX designer and frontend developer. These projects show how I approach website and mobile app design.</p>
      {recentProjects.map((project) => (
        <section key={project.slug}>
          <h2><Link href={`/work/${project.slug}`}>{project.name}</Link></h2>
          <p>{project.name} {project.summary}.</p>
        </section>
      ))}
    </EditorialPage>
  );
}
