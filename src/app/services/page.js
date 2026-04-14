import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Our Services | Karigor Interior",
  description: "Comprehensive interior design, architecture, and project management services.",
};

const servicesList = [
  {
    num: "01",
    title: "Residential Interior Design",
    desc: "Full-home or room-specific design (living room, bedroom, kitchen, etc.) tailored to your lifestyle, ensuring a harmonious balance between aesthetics and functionality."
  },
  {
    num: "02",
    title: "Commercial Interior Design",
    desc: "Elevate your brand with meticulously designed offices, retail stores, cafes, clinics, and dynamic co-working spaces that inspire productivity and leave a lasting impression."
  },
  {
    num: "03",
    title: "Renovation & Remodeling",
    desc: "Complete space transformation for existing interiors, breathing new life into tired structures while respecting their original architectural integrity."
  },
  {
    num: "04",
    title: "Vastu Consulting",
    desc: "Align your architecture and interior layout with ancient Vastu principles to promote harmony, positive energy flow, and balance within your space."
  },
  {
    num: "05",
    title: "2D Layout Planning",
    desc: "Comprehensive floor plans with highly accurate zoning, spatial flow analysis, and strategic furniture mapping to optimize every square foot."
  },
  {
    num: "06",
    title: "3D Visualization & Renders",
    desc: "Experience your space before construction begins through our high-fidelity, photorealistic visual previews and immersive 3D walkthroughs."
  },
  {
    num: "07",
    title: "Home Styling / Decor Setup",
    desc: "The final curated touch: sourcing and staging bespoke cushions, fine art, vibrant plants, and unique accessories to personalize your environment."
  },
  {
    num: "08",
    title: "Modular Kitchen & Wardrobe Design",
    desc: "Highly functional, aesthetically seamless modular kitchen systems and customized wardrobe solutions crafted for modern living and optimal storage."
  }
];

export default function ServicesPage() {
  return (
    <main style={{ paddingTop: "140px", background: "var(--cream)", color: "var(--black)", minHeight: "100vh" }}>
      
      <section className="reveal" style={{ paddingBottom: "60px" }}>
        <p className="section-label" style={{ color: "var(--taupe)" }}>What We Do</p>
        <h1 className="section-title" style={{ color: "var(--black)" }}>
          A fully <em>integrated</em> studio
        </h1>
        <p style={{ marginTop: "24px", fontSize: "18px", color: "rgba(50,45,41,0.7)", maxWidth: "600px", lineHeight: "1.8" }}>
          We provide a comprehensive suite of design services, seamlessly taking your project from conceptualization to the final curated details.
        </p>
      </section>

      <section style={{ padding: "0 60px 120px" }}>
        <div className="services-grid" style={{ marginTop: "0" }}>
          {servicesList.map((service, index) => (
            <div key={index} className="service-card service-card-light reveal" style={{ transitionDelay: `${(index % 3) * 0.1}s` }}>
              <div style={{ width: "100%", height: "180px", background: "rgba(172,156,141,0.1)", marginBottom: "24px", display: "flex", alignItems: "center", justifyContent: "center", border: "1px dashed rgba(172,156,141,0.3)" }}>
                <span style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--taupe)" }}>Image Placeholder</span>
              </div>
              <div className="service-num" style={{ position: "relative", top: 0, right: 0, marginBottom: "16px" }}>{service.num}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
              <Link href={`/contact?service=${encodeURIComponent(service.title)}`} className="service-link">
                Inquire Now
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CONTACT / CTA ─── */}
      <div className="cta-section" style={{ background: "var(--cream)", color: "var(--black)" }}>
        <div className="cta-left" style={{ background: "var(--crimson)", color: "var(--white)" }}>
          <div>
            <p className="cta-tag" style={{ color: "rgba(250,248,245,0.5)" }}>Begin a Conversation</p>
            <h2 className="cta-title" style={{ color: "var(--white)" }}>Discuss your next project.</h2>
          </div>
        </div>
        <div className="cta-right">
          <h3 className="cta-right-title">Ready to start?</h3>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
