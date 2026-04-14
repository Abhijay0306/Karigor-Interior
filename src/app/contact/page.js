import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us | Karigor Interior",
  description: "Get in touch with our design studio located in Kolkata.",
};

export default function ContactPage() {
  return (
    <main style={{ minHeight: "100vh", background: "var(--cream)" }}>
      {/* ─── CTA / CONTACT ─── */}
      <div className="cta-section" style={{ minHeight: "100vh", gridTemplateColumns: "1fr 1fr", display: "grid", paddingTop: "100px" }}>
        
        {/* Left Side: Contact Information */}
        <div className="cta-left" style={{ padding: "120px 60px", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "var(--crimson)", color: "var(--white)" }}>
          <div className="reveal">
            <p className="cta-tag" style={{ color: "rgba(250,248,245,0.5)" }}>Contact</p>
            <h1 className="cta-title" style={{ color: "var(--white)", fontSize: "clamp(48px, 6vw, 80px)", marginTop: "16px" }}>Let's create<br />something<br />extraordinary.</h1>
            <p className="cta-sub" style={{ marginTop: "24px", fontSize: "14px" }}>Interior Design · Architecture · Project Management</p>
          </div>
          
          <div className="reveal reveal-delay-2" style={{ marginTop: "80px", display: "flex", flexDirection: "column", gap: "40px" }}>
            <div>
              <p style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--taupe)", marginBottom: "12px" }}>Visit Us</p>
              <p style={{ fontSize: "16px", color: "rgba(250,248,245,0.85)", lineHeight: "1.6" }}>
                Karigor Studio<br />
                123 Design Avenue, Suite 400<br />
                Kolkata, India 700001
              </p>
            </div>
            
            <div>
              <p style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--taupe)", marginBottom: "12px" }}>Reach Out</p>
              <p style={{ fontSize: "18px", color: "rgba(250,248,245,0.85)", marginBottom: "8px" }}>studio@karigorinterior.com</p>
              <p style={{ fontSize: "18px", color: "rgba(250,248,245,0.85)" }}>+91 22 4123 5678</p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="cta-right" style={{ padding: "120px 60px 120px 80px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div className="reveal reveal-delay-1">
            <h3 className="cta-right-title">Make an enquiry</h3>
            <p style={{ fontSize: "15px", color: "rgba(50,45,41,0.6)", marginBottom: "40px", lineHeight: "1.6" }}>
              Please fill out the form below with details about your project, and a member of our team will get back to you to schedule an initial consultation.
            </p>
            <ContactForm />
          </div>
        </div>

      </div>
    </main>
  );
}
