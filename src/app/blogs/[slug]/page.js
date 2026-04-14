import { getBlogBySlug, blogs } from "@/lib/blogs";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const blog = getBlogBySlug(resolvedParams.slug);
  if (!blog) return { title: "Not Found" };
  return {
    title: `${blog.title} | Karigor Interior`,
    description: blog.excerpt,
  };
}

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;
  const blog = getBlogBySlug(resolvedParams.slug);

  if (!blog) {
    notFound();
  }

  return (
    <main style={{ paddingTop: "140px", background: "var(--white)", minHeight: "100vh" }}>
      <article style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px 120px" }}>
        
        <div className="reveal">
          <Link href="/blogs" style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--taupe)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "40px" }}>
            ← Back to Journal
          </Link>
          <p className="journal-cat" style={{ marginBottom: "16px" }}>{blog.category}</p>
          <h1 className="section-title" style={{ fontSize: "clamp(32px, 4vw, 48px)", marginBottom: "32px", lineHeight: "1.2" }}>
            {blog.title}
          </h1>
          <div className="journal-meta" style={{ marginBottom: "60px", paddingBottom: "32px", borderBottom: "1px solid var(--silver)" }}>
            <span>{blog.date}</span>
            <span className="journal-meta-divider">·</span>
            <span>{blog.readTime}</span>
          </div>
        </div>

        <div className="hero-bg" style={{ position: "relative", height: "400px", marginBottom: "60px" }}>
             {/* We use a colored block to mimic the CSS gradient setup from the blog grid */}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #8a7060 0%, #5a4538 60%, #3a2820 100%)" }}></div>
        </div>

        <div 
          className="reveal reveal-delay-1"
          style={{ fontSize: "17px", lineHeight: "2.2", color: "rgba(50,45,41,0.85)" }}
          dangerouslySetInnerHTML={{ __html: blog.content }} 
        />
        
        <div style={{ marginTop: "100px", paddingTop: "40px", borderTop: "1px solid var(--silver)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--taupe)", marginBottom: "8px" }}>Share</p>
            <div style={{ display: "flex", gap: "16px" }}>
              <Link href="#" style={{ fontSize: "13px", color: "var(--black)", textDecoration: "none" }}>Twitter</Link>
              <Link href="#" style={{ fontSize: "13px", color: "var(--black)", textDecoration: "none" }}>LinkedIn</Link>
            </div>
          </div>
        </div>

      </article>
      
      {/* Global CSS adjustments specific to blog articles avoiding css modules for parity */}
      <style dangerouslySetInnerHTML={{__html: `
        article h2 { font-family: 'Cormorant Garamond', serif; font-size: 32px; font-weight: 300; margin: 48px 0 24px; color: var(--black); }
        article p { margin-bottom: 24px; }
      `}} />
    </main>
  );
}
