import Navbar from "./components/navbar";
import Services from "./components/services";
import Portfolio from "./components/portfolio";
import Contact from "./components/Contact";
import Footer from "./components/footer";

export default function Home() {
return (
<main>
<section className="hero">
<Navbar />

    <div className="hero-content" id="home">
      <p className="tagline">CREATIVE DIGITAL AGENCY</p>

      <h1>
        We Create Digital
        <br />
        <span>Experiences.</span>
      </h1>

      <p>
        We help brands grow through creative design,
        innovative technology and digital experiences.
      </p>

      <a href="#contact" className="button">
        {"Let's Talk ↗️"}
      </a>
    </div>

    <div className="hero-bottom">
      <span>DESIGN · DEVELOPMENT · STRATEGY</span>
      <span>SCROLL TO EXPLORE ↓</span>
    </div>
  </section>

  <Services />
  <Portfolio />
  <Contact />
  <Footer />
</main>

);
}