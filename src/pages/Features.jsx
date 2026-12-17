import { ArrowRight } from "lucide-react";
import "./SimplePage.css";

export default function Features() {
  return (
    <section className="simple-page">
      <div className="simple-page-hero">
        <span className="section-kicker">SEEDANCE STUDIO</span>
        <h1>Explore the tools behind your next big idea.</h1>
        <p>From text-to-video to image references, find a creative workflow that fits the way you think.</p>
      </div>
      <div className="simple-cards"><article><span>01 / GENERATE</span><h2>Text to video</h2><p>Describe a scene and transform your written direction into moving visuals.</p><a href="/#course-videos" className="button button-dark">Explore examples</a></article><article><span>02 / ANIMATE</span><h2>Image to video</h2><p>Bring still images to life with motion, camera direction and visual references.</p><a href="/#showcase" className="button button-primary">See workflow</a></article><article><span>03 / REFINE</span><h2>Creative control</h2><p>Shape the look and feel of each scene with thoughtful prompts and references.</p><a href="/contact" className="button button-dark">Talk to us</a></article></div>
    </section>
  );
}
