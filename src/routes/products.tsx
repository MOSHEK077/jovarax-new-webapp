import { ArrowUpRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { PageIntro, ProjectCard, SectionHeading } from "@/components/site-ui";
import { PROJECTS } from "@/lib/site-content";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/products")({
  head: () =>
    createPageHead(
      "Jovarax Products | Digital Tools & Ideas",
      "Discover Jovarax Tools, Jovarax MindAtlas, and future digital products from Jovarax.",
      "/products",
    ),
  component: ProductsPage,
});

function ProductsPage() {
  const products = PROJECTS.filter(
    (project) => project.name === "Jovarax Tools" || project.name === "Jovarax MindAtlas",
  );

  return (
    <>
      <PageIntro
        eyebrow="DIGITAL PRODUCTS"
        title="Useful digital ideas, made tangible."
        description="A separate home for digital products from Jovarax: practical tools to use today and new ideas that are still taking shape."
      />

      <section className="section section-products-page">
        <div className="site-container">
          <SectionHeading
            eyebrow="THE JOVARAX PRODUCT LINE"
            title="Tools and ideas for what’s next."
            description="Explore what is available and see what is currently in development."
          />
          <div className="project-grid product-grid">
            {products.map((product) => (
              <ProjectCard key={product.name} project={product} />
            ))}
          </div>
          <div className="future-product-note">
            <span className="future-product-symbol" aria-hidden="true">
              +
            </span>
            <div>
              <p className="eyebrow">
                <span className="eyebrow-mark" aria-hidden="true" />
                IN THE FUTURE
              </p>
              <h3>More useful digital products.</h3>
              <p>Future Jovarax products will be shared here as they become ready.</p>
            </div>
            <span className="future-product-index">JX / NEXT</span>
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="site-container closing-cta-inner">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-mark" aria-hidden="true" />
            HAVE A PRODUCT IDEA?
          </p>
          <h2>
            Let&apos;s create
            <br />
            <span>something useful.</span>
          </h2>
          <p>Share an idea for a digital tool or product with Jovarax.</p>
          <Link to="/contact" className="button button--light">
            Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
