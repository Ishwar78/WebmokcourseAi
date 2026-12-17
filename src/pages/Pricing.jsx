import { ArrowRight } from "lucide-react";
import "./SimplePage.css";

export default function Pricing() {
  return (
    <section className="simple-page">
      <div className="simple-page-hero">
        <span className="section-kicker">SEEDANCE STUDIO</span>
        <h1>Simple plans for ambitious creators.</h1>
        <p>Choose the right starting point for your personal projects, creative team or growing business.</p>
      </div>
      <div className="simple-cards"><article><span>STARTER</span><h2>Explore</h2><p>For trying out your first creative concepts.</p><a href="/contact" className="button button-dark">Get started</a></article><article className="highlight-plan"><span>CREATOR</span><h2>Create more</h2><p>For creators building a regular video workflow.</p><a href="/contact" className="button button-primary">Talk to us</a></article><article><span>TEAMS</span><h2>Collaborate</h2><p>For teams bringing bigger ideas to life.</p><a href="/contact" className="button button-dark">Book a demo</a></article></div>
    </section>
  );
}
