import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <main>
      {/* ─── HERO ─── */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <p className="hero-eyebrow">Interior Design · Architecture · Project Management</p>
          <h1>Spaces crafted<br />for <em>extraordinary</em><br />living.</h1>
          <p className="hero-desc">Karigor Interior was founded to redefine luxury design through a seamless integration of architecture, interiors, and project delivery within one cohesive studio.</p>
          <div className="hero-actions">
            <Link href="/services" className="btn-primary">Services</Link>
            <Link href="/contact" className="btn-ghost">Enquire</Link>
          </div>
        </div>
        <div className="hero-scroll">Scroll</div>
      </section>

      {/* ─── MARQUEE ─── */}
      <div className="marquee-bar">
        <div className="marquee-track">
          <span className="marquee-item">Luxury Residences <span className="marquee-dot"></span></span>
          <span className="marquee-item">Commercial Interiors <span className="marquee-dot"></span></span>
          <span className="marquee-item">Architecture <span className="marquee-dot"></span></span>
          <span className="marquee-item">Bespoke Craftsmanship <span className="marquee-dot"></span></span>
          <span className="marquee-item">Project Management <span className="marquee-dot"></span></span>
          <span className="marquee-item">Hospitality Design <span className="marquee-dot"></span></span>
          <span className="marquee-item">International Projects <span className="marquee-dot"></span></span>
          <span className="marquee-item">Luxury Residences <span className="marquee-dot"></span></span>
          <span className="marquee-item">Commercial Interiors <span className="marquee-dot"></span></span>
          <span className="marquee-item">Architecture <span className="marquee-dot"></span></span>
          <span className="marquee-item">Bespoke Craftsmanship <span className="marquee-dot"></span></span>
          <span className="marquee-item">Project Management <span className="marquee-dot"></span></span>
          <span className="marquee-item">Hospitality Design <span className="marquee-dot"></span></span>
          <span className="marquee-item">International Projects <span className="marquee-dot"></span></span>
        </div>
      </div>

      {/* ─── INTRO / ABOUT ─── */}
      <section className="intro" id="studio">
        <div className="intro-left">
          <div className="reveal">
            <p className="section-label">Our Ethos</p>
            <h2 className="section-title">Redefining luxury through <em>vision</em> and craft</h2>
          </div>
          <p className="intro-body reveal reveal-delay-1">
            Karigor Interior was founded on a profound appreciation for the fusion of creativity and luxury — enveloped within a service that is as personal as it is professional. Our design experience brings interior spaces to life with storied opulence and understated wonder.
          </p>
          <p className="intro-body reveal reveal-delay-2" style={{ marginTop: "20px" }}>
            Guided by refined expertise, our award-winning designers span the creative disciplines — from interior architecture and interior design to project management and bespoke craftsmanship — ensuring every project is brought to fruition with artistry, dedication, and decades of mastery.
          </p>
          <div className="intro-stats reveal reveal-delay-3">
            <div>
              <div className="stat-num">10+</div>
              <div className="stat-label">Years of Excellence</div>
            </div>
            <div>
              <div className="stat-num">180+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div>
              <div className="stat-num">100%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
          </div>
        </div>
        <div className="intro-right reveal">
          <div className="intro-image-block">
            <div className="img-card img-card-main" style={{ backgroundImage: "url('/section2.jpeg')", backgroundSize: "cover", backgroundPosition: "center" }}>

            </div>
            <div className="img-card img-card-accent">
              <p className="img-card-accent-text">Craft, vision &amp; unrivalled expertise</p>
            </div>
            <div className="intro-tag">Est. 2014</div>
          </div>
        </div>
      </section>

      {/* ─── FEATURED PROJECTS ─── */}
      <section className="projects" id="projects">
        <div className="projects-header reveal">
          <div>
            <p className="section-label">Selected Works</p>
            <h2 className="section-title">Our <em>portfolio</em></h2>
          </div>
          <Link href="/projects" className="btn-ghost" style={{ color: "var(--black)", borderColor: "rgba(50,45,41,0.3)" }}>View All Projects →</Link>
        </div>

        <div className="projects-grid">
          <div className="project-card project-card-large reveal">
            <div className="project-bg project-bg-1"></div>
            <div className="project-lines"></div>
            <div className="project-overlay"></div>
            <div className="project-info">
              <p className="project-location">Kolkata, India</p>
              <h3 className="project-name">Residence at<br />Altamount Road</h3>
              <Link href="/projects" className="project-link">View Project</Link>
            </div>
          </div>
          <div className="project-card project-card-sm reveal reveal-delay-1">
            <div className="project-bg project-bg-2"></div>
            <div className="project-lines"></div>
            <div className="project-overlay"></div>
            <div className="project-info">
              <p className="project-location">New Delhi, India</p>
              <h3 className="project-name">Golf Links Penthouse</h3>
              <Link href="/projects" className="project-link">View Project</Link>
            </div>
          </div>
          <div className="project-card project-card-sm reveal reveal-delay-2">
            <div className="project-bg project-bg-3"></div>
            <div className="project-lines"></div>
            <div className="project-overlay"></div>
            <div className="project-info">
              <p className="project-location">Dubai, UAE</p>
              <h3 className="project-name">Palm Residence</h3>
              <Link href="/projects" className="project-link">View Project</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── AWARDS ─── */}
      {/* <div className="awards">
        <div className="awards-inner">
          <p className="awards-label">Accolades &amp; Recognition</p>
          <div className="awards-list">
            <div className="award-item">Interior Designer<br />of the Year<span className="award-year">2025 Finalist</span></div>
            <div className="award-item">Spear&apos;s 500<br />Top Recommended<span className="award-year">2025</span></div>
            <div className="award-item">House &amp; Garden<br />Top 100 Designers<span className="award-year">2025</span></div>
            <div className="award-item">International Property<br />Awards Winner<span className="award-year">2025</span></div>
            <div className="award-item">SBID Awards<br />Regional Winner<span className="award-year">2025</span></div>
          </div>
        </div>
      </div> */}

      {/* ─── SERVICES ─── */}
      <section className="services" id="services">
        <div className="reveal" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <p className="section-label">What We Do</p>
            <h2 className="section-title">A fully <em>integrated</em> studio</h2>
          </div>
          <Link href="/services" className="btn-ghost" style={{ color: "var(--cream)", borderColor: "rgba(239,233,225,0.3)" }}>Explore All Services →</Link>
        </div>

        <div className="services-grid">
          <div className="service-card reveal">
            <div className="service-num">01</div>
            <h3 className="service-title" style={{ fontSize: "22px" }}>Residential Interior Design</h3>
            <p className="service-desc">Full-home or room-specific design (living room, bedroom, kitchen, etc.) tailored to your lifestyle and aesthetic preferences.</p>
            <Link href="/contact" className="service-link">Inquire Now</Link>
          </div>
          <div className="service-card reveal reveal-delay-1">
            <div className="service-num">02</div>
            <h3 className="service-title" style={{ fontSize: "22px" }}>Commercial Interior Design</h3>
            <p className="service-desc">Elevate your brand with designed offices, retail stores, cafes, clinics, and dynamic co-working spaces.</p>
            <Link href="/contact" className="service-link">Inquire Now</Link>
          </div>
          <div className="service-card reveal reveal-delay-2">
            <div className="service-num">03</div>
            <h3 className="service-title" style={{ fontSize: "22px" }}>Renovation & Remodeling</h3>
            <p className="service-desc">Complete space transformation for existing interiors, breathing new life into tired structures.</p>
            <Link href="/contact" className="service-link">Inquire Now</Link>
          </div>
          <div className="service-card reveal reveal-delay-3" style={{ "--reveal-delay": "0.3s" }}>
            <div className="service-num">04</div>
            <h3 className="service-title" style={{ fontSize: "22px" }}>Vastu Consulting</h3>
            <p className="service-desc">Align your architecture and interior design with ancient Vastu principles for harmony and energy balance.</p>
            <Link href="/contact" className="service-link">Inquire Now</Link>
          </div>
        </div>
      </section>

      {/* ─── PHILOSOPHY ─── */}
      <section className="philosophy">
        <div className="philosophy-bg"></div>
        <div className="philosophy-lines"></div>
        <div className="philosophy-content reveal">
          <blockquote className="philosophy-quote">
            &quot;We will take everyone involved on a creative journey that <em>celebrates design</em>, promotes craftsmanship and inspires innovation.&quot;
          </blockquote>
          <p className="philosophy-attr">Karigor Interior — Studio Philosophy</p>
        </div>
        <div className="philosophy-deco">&ldquo;</div>
      </section>

      {/* ─── JOURNAL ─── */}
      <section className="journal" id="journal">
        <div className="reveal" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <p className="section-label">Insights &amp; Ideas</p>
            <h2 className="section-title">From the <em>journal</em></h2>
          </div>
          <Link href="/blogs" className="btn-ghost" style={{ color: "var(--black)", borderColor: "rgba(50,45,41,0.3)" }}>All Articles →</Link>
        </div>

        <div className="journal-grid">
          <div className="journal-card journal-card-large reveal">
            <div className="journal-image">
              <div className="journal-img-bg journal-img-1" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg viewBox="0 0 300 200" width="60%" opacity="0.15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="20" y="20" width="260" height="160" stroke="white" strokeWidth="1" />
                  <rect x="60" y="40" width="80" height="120" stroke="white" strokeWidth="0.8" />
                  <rect x="160" y="60" width="80" height="80" stroke="white" strokeWidth="0.8" />
                  <line x1="20" y1="140" x2="280" y2="140" stroke="white" strokeWidth="0.6" />
                </svg>
              </div>
            </div>
            <p className="journal-cat">Design Insight</p>
            <h3 className="journal-title">A Fine Balance — creating a sense of intimacy at every turn</h3>
            <p className="journal-excerpt">Designer Charu Gandhi has transformed a raw, shell-and-core property into a warm and inviting family home in the sky — where every corner holds intention.</p>
            <div className="journal-meta">
              <span>12 March 2025</span>
              <span className="journal-meta-divider">·</span>
              <span>6 min read</span>
            </div>
          </div>
          <div className="journal-card reveal reveal-delay-1">
            <div className="journal-image">
              <div className="journal-img-bg journal-img-2"></div>
            </div>
            <p className="journal-cat">Craftsmanship</p>
            <h3 className="journal-title">Material Matters — the art of selecting timeless finishes</h3>
            <div className="journal-meta">
              <span>28 Feb 2025</span>
              <span className="journal-meta-divider">·</span>
              <span>4 min read</span>
            </div>
          </div>
          <div className="journal-card reveal reveal-delay-2">
            <div className="journal-image">
              <div className="journal-img-bg journal-img-3"></div>
            </div>
            <p className="journal-cat">Collaboration</p>
            <h3 className="journal-title">The AEQUO Console — gallery-like proportion meets striking materiality</h3>
            <div className="journal-meta">
              <span>14 Feb 2025</span>
              <span className="journal-meta-divider">·</span>
              <span>3 min read</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA / CONTACT ─── */}
      <div className="cta-section" id="contact">
        <div className="cta-left">
          <div>
            <p className="cta-tag">Begin a Conversation</p>
            <h2 className="cta-title">Let&apos;s create something extraordinary.</h2>
            <p className="cta-sub">Interior Design · Architecture · Project Management</p>
          </div>
          <div>
            <p style={{ fontSize: "12px", color: "rgba(250,248,245,0.5)", letterSpacing: "0.1em", marginBottom: "8px" }}>Studio, Kolkata</p>
            <p style={{ fontSize: "13px", color: "rgba(250,248,245,0.7)", letterSpacing: "0.05em" }}>studio@karigorinterior.com</p>
            <p style={{ fontSize: "13px", color: "rgba(250,248,245,0.7)", letterSpacing: "0.05em", marginTop: "6px" }}>+91 22 4123 5678</p>
          </div>
        </div>
        <div className="cta-right">
          <h3 className="cta-right-title">Make an enquiry</h3>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
