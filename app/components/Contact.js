"use client";

import { useState } from "react";

export default function Contact() {
const [submitted, setSubmitted] = useState(false);

function handleSubmit(event) {
event.preventDefault();
setSubmitted(true);
event.target.reset();
}

return (
<section className="contact" id="contact">
<p className="tagline">HAVE A PROJECT IN MIND?</p>

  <h2>
    {"Let's Create Something"}
    <br />
    <span>Amazing.</span>
  </h2>

  <form onSubmit={handleSubmit}>
    <input
      type="text"
      placeholder="Your Name"
      required
    />

    <input
      type="email"
      placeholder="Your Email"
      required
    />

    <textarea
      placeholder="Tell us about your project"
      required
    />

    <button type="submit">Send Message</button>
  </form>

  {submitted && (
    <p className="success-message">
      Thank you! Your message has been submitted successfully.
    </p>
  )}
</section>

);
}