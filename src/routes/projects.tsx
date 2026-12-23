import { ArrowUpRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { PageIntro, ProjectCard, SectionHeading } from "@/components/site-ui";
import { PROJECTS } from "@/lib/site-content";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/projects")({
  head: () =>
    createPageHead(
      "Jovarax Projects | Digital Products & Technology",
      "Explore Jovarax Tools, the upcoming MindAtlas platform, Jovarax Space Intelligence, and the OlympicGuru e-commerce platform.",
      "/projects",
    ),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="PROJECTS"
        title="Ideas taking digital form."
        description="Explore products and technology projects from Jovarax. Each project is presented for what it is—without borrowed client work or made-up results."
      />

      <section className="section section-projects projects-page-section">
        <div className="site-container">
          <div className="project-grid">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
          <p className="portfolio-note">
            Additional website and creative work can be added here as finished examples become
            available.
          </p>
        </div>
      </section>

      <section className="section section-soft portfolio-services">
        <div className="site-container portfolio-services-inner">
          <SectionHeading
            eyebrow="HAVE SOMETHING IN MIND?"
            title="Your project could be next."
            description="Business websites, web applications, posters, graphic design, video editing, and promotional content are all welcome inquiries."
          />
          <Link to="/contact" className="button button--dark">
            Talk about a project <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
