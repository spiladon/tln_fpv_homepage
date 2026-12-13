"use client";

import { useEffect } from "react";

export default function ContactPage() {
  useEffect(() => {
    window.location.replace("/#price-list");
  }, []);

  return (
    <section className="section">
      <div className="container">
        <p className="hero-text">
          <a className="text-link" href="/#price-list">
            TLN FPV — kontakt / contact →
          </a>
        </p>
      </div>
    </section>
  );
}
