import Link from "next/link";
import { blogs } from "@/lib/blogs";

export const metadata = {
  title: "Journal | Karigor Interior",
  description: "Insights and ideas from the Karigor Interior studio.",
};

export default function BlogsPage() {
  return (
    <main style={{ paddingTop: "140px", minHeight: "100vh", background: "var(--cream)" }}>
      <section className="journal" style={{ paddingTop: "40px" }}>
        <div className="reveal">
          <p className="section-label">Insights & Ideas</p>
          <h1 className="section-title">The <em>Journal</em></h1>
          <p style={{ marginTop: "24px", fontSize: "16px", color: "rgba(50,45,41,0.6)", maxWidth: "500px", lineHeight: "1.8" }}>
            A collection of thoughts, insights, and stories detailing our creative unertakings, material explorations, and design philosophy.
          </p>
        </div>

        <div className="journal-grid" style={{ marginTop: "80px" }}>
          {blogs.map((blog, index) => (
            <div key={blog.slug} className={`journal-card reveal reveal-delay-${index % 3}`}>
              <div className="journal-image">
                <div className={`journal-img-bg journal-img-${(index % 3) + 1}`}></div>
              </div>
              <p className="journal-cat">{blog.category}</p>
              <h3 className="journal-title" style={{ fontSize: "24px" }}>
                <Link href={`/blogs/${blog.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                  {blog.title}
                </Link>
              </h3>
              <p className="journal-excerpt">{blog.excerpt}</p>
              <div className="journal-meta">
                <span>{blog.date}</span>
                <span className="journal-meta-divider">·</span>
                <span>{blog.readTime}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
