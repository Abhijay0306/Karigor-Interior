"use client";

import { useState } from "react";
import { submitContact } from "@/app/actions";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    
    const formData = new FormData(e.target);
    const result = await submitContact(formData);
    
    if (result.success) {
      setStatus("success");
      setMessage(result.message);
      e.target.reset();
    } else {
      setStatus("error");
      setMessage("Failed to send enquiry. Please try again.");
    }
  };

  if (status === "success") {
    return <p style={{ fontSize: "16px", color: "var(--crimson)", marginTop: "20px" }}>{message}</p>;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Name *</label>
        <input className="form-input" name="name" type="text" placeholder="Your full name" required />
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Email Address *</label>
          <input className="form-input" name="email" type="email" placeholder="your@email.com" required />
        </div>
        <div className="form-group">
          <label className="form-label">Phone Number *</label>
          <input className="form-input" name="phone" type="tel" placeholder="+1 234 567 890" required />
        </div>
      </div>
      
      <div className="form-group">
        <label className="form-label">Type of Service (Optional)</label>
        <select className="form-input" name="service" style={{ appearance: "none", backgroundColor: "transparent", cursor: "pointer" }}>
          <option value="">Select a service</option>
          <option value="Residential Interior Design">Residential Interior Design</option>
          <option value="Commercial Interior Design">Commercial Interior Design</option>
          <option value="Renovation & Remodeling">Renovation & Remodeling</option>
          <option value="Vastu">Vastu</option>
          <option value="2D Layout Planning">2D Layout Planning</option>
          <option value="3D Visualization & Renders">3D Visualization & Renders</option>
          <option value="Home Styling / Decor Setup">Home Styling / Decor Setup</option>
          <option value="Modular Kitchen & Wardrobe Design">Modular Kitchen & Wardrobe Design</option>
        </select>
      </div>
      
      <div className="form-group">
        <label className="form-label">Description (Optional)</label>
        <textarea className="form-input" name="description" placeholder="Tell us about your vision, timeline, etc." rows="3" style={{ resize: "none" }} />
      </div>
      
      <button className="btn-submit" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}
