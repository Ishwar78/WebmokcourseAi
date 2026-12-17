import { ArrowRight } from "lucide-react";
import "./SimplePage.css";

export default function Login() {
  return (
    <section className="simple-page">
      <div className="simple-page-hero">
        <span className="section-kicker">SEEDANCE STUDIO</span>
        <h1>Welcome back to your studio.</h1>
        <p>Sign in to continue creating and exploring your next visual idea.</p>
      </div>
      <div className="simple-form-card"><form onSubmit={(e) => { e.preventDefault(); alert("Demo login form submitted."); }}><label>Email address<input required type="email" placeholder="you@example.com" /></label><label>Password<input required type="password" placeholder="Enter your password" /></label><button className="button button-primary">Sign in <ArrowRight size={17} /></button><p className="form-helper">New to the studio? <a href="/contact">Get in touch</a></p></form></div>
    </section>
  );
}
