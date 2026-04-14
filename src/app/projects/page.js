import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Portfolio | Karigor Interior",
  description: "Browse our complete portfolio of luxury interior and architectural projects.",
};

export default function ProjectsPage() {
  return (
    <main style={{ minHeight: "100vh", background: "var(--white)", paddingTop: "140px", paddingBottom: "120px" }}>
      
      <section className="reveal" style={{ padding: "0 60px 80px" }}>
        <p className="section-label">Selected Works</p>
        <h1 className="section-title">Our <em>Portfolio</em></h1>
        <p style={{ marginTop: "24px", fontSize: "16px", color: "rgba(50,45,41,0.6)", maxWidth: "500px", lineHeight: "1.8" }}>
          A curated selection of our finest residential, commercial, and hospitality projects globally. This architecture will be connected to our upcoming CMS.
        </p>
      </section>

      <section style={{ padding: "0 60px" }}>
        {/* We use an extended version of the projects grid */}
        <div className="projects-grid" style={{ gridTemplateColumns: "1fr 1fr", gridTemplateRows: "auto", gap: "2px" }}>
          {projects.map((project, index) => (
            <div key={project.slug} className={`project-card reveal reveal-delay-${(index) % 3}`} style={{ minHeight: "450px" }}>
              <div className={`project-bg ${project.imageBg}`}></div>
              <div className="project-lines"></div>
              <div className="project-overlay"></div>
              <div className="project-info">
                <p className="project-location" style={{ letterSpacing: "0.2em" }}>
                  {project.location} <span style={{ marginLeft: "8px", opacity: 0.5 }}>//</span> <span style={{ marginLeft: "8px" }}>{project.category}</span>
                </p>
                <h3 className="project-name" style={{ fontSize: "24px" }}>{project.title}</h3>
                {/* Note: Project specific pages can be dynamic routes later e.g. href={`/projects/${project.slug}`} */}
                <Link href={`#`} className="project-link">View Project Details</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
