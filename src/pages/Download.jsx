import { ArrowRight } from "lucide-react";
import "./SimplePage.css";

export default function Download() {
  return (
    <section className="simple-page">
      <div className="simple-page-hero">
        <span className="section-kicker">SEEDANCE STUDIO</span>
        <h1>Your creative studio, ready when you are.</h1>
        <p>Get started in your browser today. Desktop and mobile experiences can be added as your workflow grows.</p>
      </div>
      <div className="simple-cards"><article><span>IN YOUR BROWSER</span><h2>Start creating online</h2><p>Open the studio from your browser and explore the AI video workflow without installing anything.</p><a href="/" className="button button-primary">Open studio</a></article><article><span>COMING NEXT</span><h2>Desktop experience</h2><p>A dedicated desktop workflow can be introduced as the product expands.</p><a href="/contact" className="button button-dark">Get updates</a></article></div>
    </section>
  );
}
