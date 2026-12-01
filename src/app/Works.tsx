"use client";

import Image from "next/image";
import SectionHeading, { headingOffset } from "./SectionHeading";
import { useEffect, useRef } from "react";

const projects = {
  freshfold: {
    name: "Freshfold", summary: "makes laundry easy with quick pickups and doorstep delivery",
    figma: "https://www.figma.com/design/qTwgkNNhM8G8v6IOyoNsf1/FRESHFOLD?node-id=68-17&t=fkysV0vb4KHjSTcd-1",
  },
  raftude: {
    name: "Raftude", summary: "is a b2b wholesale bag platform that makes sourcing simple",
    figma: "https://www.figma.com/design/7SJEvjJ21VZv52G9suQUTO/Raftude?node-id=0-1&t=IlbjC63HftfC0NPT-1",
    live: "https://raftude.vercel.app/",
  },
  purelypea: {
    name: "PurelyPea", summary: "makes exploring natural baby foods simple for parents",
    figma: "https://www.figma.com/design/K0WMMYGW9C7k3jnodTZb3s/PurelyPea?node-id=0-1&t=90w2AzncCSGMsIt2-1",
    live: "https://purelypea.vercel.app/"
  }
};

const recentProjects = [
  { ...projects.purelypea, category: "Baby food website", theme: "pea", background: "/assets/purelypea-website-mockup.png" },
  { ...projects.raftude, category: "B2B e-commerce", theme: "bags", background: "/assets/raftude-website-mockup.png" },
  { ...projects.freshfold, category: "Mobile app design", theme: "laundry", background: "/assets/freshfold-app-showcase.png" },
];

function ProjectCard({ project, index }: { project: (typeof recentProjects)[number]; index: number }) {
  return (
    <article className="recent-project" style={{ zIndex: index + 1 }}>
      <div className={`recent-project-art recent-project-art--${project.theme}`}>
        <Image
          src={project.background}
          alt={`${project.name} interface preview`}
          fill
          sizes="100vw"
        />
      </div>
      <div className="recent-project-copy">
        <p className="recent-project-category"><b>{String(index + 1).padStart(2, "0")}</b>{project.category}</p>
        <h3 className="recent-project-mask"><span>{project.name}</span></h3>
        <p className="recent-project-summary">{project.name} {project.summary}.</p>
        <div className="recent-project-actions">
          <a className="recent-project-open" href={project.figma} target="_blank" rel="noreferrer">
            Figma Design
          </a>
          {"live" in project && (
            <a className="recent-project-live" href={project.live} target="_blank" rel="noreferrer">
              Visit live site
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

const clampProgress = (value: number) => Math.min(1, Math.max(0, value));

export default function Works() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".recent-project"));
    const titles = cards.map((card) => card.querySelector("h3"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function update() {
      frame = 0;
      if (reduced.matches) return;

      const height = window.innerHeight;
      const bounds = cards.map((card) => card.getBoundingClientRect());
      const titleTops = titles.map((title, index) => title?.getBoundingClientRect().top ?? bounds[index].top);
      cards.forEach((card, index) => {
        const { top } = bounds[index];
        const nextTop = bounds[index + 1]?.top ?? height;
        const incoming = clampProgress(1 - top / height);
        const outgoing = clampProgress(1 - nextTop / height);
        const copyExit = clampProgress((.6 - nextTop / height) / .5);
        card.style.setProperty("--project-scale", String(1.18 - .18 * incoming));
        card.style.setProperty("--project-brightness", String(1 - .65 * outgoing));
        card.style.setProperty("--project-copy-opacity", String(1 - copyExit));
        card.style.setProperty("--project-copy-offset", `${-40 * copyExit}px`);
        const titleTop = titleTops[index];
        // The title must finish revealing by the time its card pins to the viewport.
        const pinnedTitleTop = Math.min(.94, Math.max(.5, (titleTop - top) / height));
        titles[index]?.style.setProperty("--heading-offset", headingOffset(titleTop / height, pinnedTitleTop));
        if (titleTop <= height * .9) card.classList.add("is-revealed");
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section ref={section} className="works recent-work" id="works" aria-labelledby="works-heading">
      <header className="recent-work-heading">
        <p>Selected work</p>
        <SectionHeading id="works-heading">Recent <em>projects</em></SectionHeading>
      </header>
      {recentProjects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
    </section>
  );
}
