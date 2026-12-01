import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import EditorialPage from "../../EditorialPage";
import { recentProjects } from "../../projects";
import { pageMetadata } from "../../site";

const studies = {
  purelypea: {
    imageSize: { width: 3600, height: 2400 },
    title: "PurelyPea baby food website",
    intro: "I designed the PurelyPea website for parents exploring natural baby food. The site gives families a place to learn about the range and browse products.",
    decisions: ["The homepage introduces the brand and product range before inviting parents to browse.", "Product photography and packaging make different options recognizable while browsing."],
    result: "The live website and Figma file show the design as a working site and as editable screens.",
  },
  raftude: {
    imageSize: { width: 1254, height: 1254 },
    title: "Raftude B2B e-commerce website",
    intro: "I designed Raftude’s wholesale bag storefront for businesses sourcing bags in bulk. The project focuses on helping buyers narrow down a catalogue and compare products.",
    decisions: ["The homepage introduces multiple bag collections so buyers can start with the type of product they need.", "The shop view places filters alongside the catalogue, where buyers can refine what they see while viewing products."],
    result: "The live storefront and Figma file show the catalogue, product cards, and browsing interface.",
  },
  freshfold: {
    imageSize: { width: 1448, height: 1086 },
    title: "Freshfold laundry app UI/UX design",
    intro: "I designed Freshfold, a mobile app concept for people who need laundry pickup and doorstep delivery, including residents of hostels, shared housing, and flats.",
    decisions: ["The service is structured around pickup and delivery, two steps that people need to coordinate around their day.", "I used Figma to present the service as a mobile interface so the screens can be reviewed together."],
    result: "The Figma design shows the proposed mobile experience.",
  },
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return recentProjects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = recentProjects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return { project, study: studies[project.slug] };
}

export async function generateMetadata({ params }: Props) {
  const { project, study } = await getProject(params);
  return pageMetadata(`/work/${project.slug}`, `${study.title} | Rishana A M`, study.intro, project.background);
}

export default async function CaseStudy({ params }: Props) {
  const { project, study } = await getProject(params);
  return (
    <EditorialPage title={study.title}>
      <p>{study.intro}</p>
      <figure>
        <Image src={project.background} {...study.imageSize} sizes="(max-width: 1000px) calc(100vw - 40px), 960px" alt={`${project.name} interface design preview`} />
        <figcaption>{project.name} interface preview</figcaption>
      </figure>
      <h2>Design decisions</h2>
      <ul>{study.decisions.map((decision) => <li key={decision}>{decision}</li>)}</ul>
      <h2>Project outcome</h2>
      <p>{study.result}</p>
      <ul>
        <li><a href={project.figma} target="_blank" rel="noreferrer">Explore the Figma design</a></li>
        {"live" in project && <li><a href={project.live} target="_blank" rel="noreferrer">Visit the live website</a></li>}
      </ul>
      <p><Link href="/work">Browse more case studies</Link></p>
    </EditorialPage>
  );
}
