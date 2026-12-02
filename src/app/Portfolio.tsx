import Image from "next/image";
import Interactions from "./Interactions";
import Works from "./Works";
import SectionHeading from "./SectionHeading";
import "./works.css";
import "./expertise.css";
import "./home-hero.css";

function ExpertiseTitle({ children, secondLine }: { children: string; secondLine: string }) {
  return (
    <span className="expertise-title">
      <span className="sr-only">{children} {secondLine}</span>
      <span aria-hidden="true">
        {[children, secondLine].map(line => (
          <span className="expertise-title-line" key={line}>
            {Array.from(line, (letter, index) => (
              <span className="expertise-title-letter" key={index}>
                <span>{letter}</span>
                <span>{letter}</span>
              </span>
            ))}
          </span>
        ))}
      </span>
    </span>
  );
}

function ExpertiseArrow() {
  return (
    <span className="expertise-arrow" aria-hidden="true">
      <span className="expertise-arrow-glyph" />
      <span className="expertise-arrow-glyph" />
    </span>
  );
}

export default function Portfolio({ forUae = false }: { forUae?: boolean }) {
  return (<>

<a className="skip" href="#works">Skip to content</a>
<main>
<div className="page-width">
<section className={forUae ? "hero" : "home-hero"} aria-label="Introduction" data-node-id="2014:152">
<nav aria-label="Main navigation"><a href="#about">About</a><a className="active" href="#works">Works</a><a href="#contact">Contact</a></nav>
{forUae ? (
  <>
    <h1>DESIGNER</h1>
    <img className="hero-portrait" src="/assets/hero.png" alt="Rishana wearing a light hijab and dark blazer" />
    <p className="hero-statement"><span>Creative <strong>Web designer</strong> </span><span>in UAE, Bringing</span><span><b>Ideas To Life.</b></span></p>
  </>
) : (
  <>
    <div className="home-hero-copy">
      <p className="home-hero-role"><span aria-hidden="true" />UI / UX Designer &amp; Developer</p>
      <h1>
        <strong>Designing</strong> beautiful,<br />
        simple, and user-<br />
        friendly <b>digital<br />experiences.</b>
      </h1>
    </div>
    <Image
      className="home-hero-portrait"
      src="/assets/hero.png"
      alt="Rishana wearing a light hijab and dark blazer"
      width={1326}
      height={1187}
      sizes="(max-width: 700px) clamp(279px, 88vw, 469px), min(40.4vw, 581px)"
      fetchPriority="high"
    />
  </>
)}
</section>
<div className="tools-strip" aria-label="Design and development tools"><div className="tools-marquee"><div className="tools-track">
<span><span className="figma-icon"><img src="/assets/11dfe.svg" alt="" /><img src="/assets/1fc1e.svg" alt="" /></span>Figma</span><span><img src="/assets/35f0e.svg" alt="" />Photoshop</span><span><img src="/assets/6e614.svg" alt="" />Illustrator</span><span><img src="/assets/9571d.svg" alt="" />InDesign</span><span><img src="/assets/9d9f2.svg" alt="" />Codex</span><span><img src="/assets/0dba7.svg" alt="" />Claude</span><span><img src="/assets/e510d.svg" alt="" />Next js</span><span><img src="/assets/1ad8e.svg" alt="" />Git</span>
</div><div className="tools-track" aria-hidden="true">
<span><span className="figma-icon"><img src="/assets/11dfe.svg" alt="" /><img src="/assets/1fc1e.svg" alt="" /></span>Figma</span><span><img src="/assets/35f0e.svg" alt="" />Photoshop</span><span><img src="/assets/6e614.svg" alt="" />Illustrator</span><span><img src="/assets/9571d.svg" alt="" />InDesign</span><span><img src="/assets/9d9f2.svg" alt="" />Codex</span><span><img src="/assets/0dba7.svg" alt="" />Claude</span><span><img src="/assets/e510d.svg" alt="" />Next js</span><span><img src="/assets/1ad8e.svg" alt="" />Git</span>
</div></div></div>
</div>
<Works showCaseStudies={forUae} />
<section className="expertise" id="expertise" data-node-id="2041:2"><SectionHeading><em>Expertise.</em></SectionHeading>
<details>
  <summary>
    <span className="number" aria-hidden="true">01</span>
    <ExpertiseTitle secondLine="Design">UI/UX</ExpertiseTitle>
    <span className="expertise-description">{forUae ? "I design responsive websites, e-commerce storefronts, and mobile app interfaces for UAE teams." : "I turn complex ideas into intuitive interfaces through research, wireframing, prototyping, and thoughtful visual design."}</span>
    <ExpertiseArrow />
    <span className="expertise-preview" aria-hidden="true" style={{ backgroundImage: "url(/assets/expertise-ui-ux.png)" }} />
  </summary>
  <div className="expertise-panel">
    <ul className="expertise-copy">
      <li>User research & analysis</li>
      <li>Wireframing & Prototyping</li>
      <li>User interface design</li>
      <li>User experience testing</li>
      <li>Responsive design solutions</li>
    </ul>
  </div>
</details>
<details>
  <summary>
    <span className="number" aria-hidden="true">02</span>
    <ExpertiseTitle secondLine="Development">Web</ExpertiseTitle>
    <span className="expertise-description">{forUae ? "I build responsive frontends or prepare Figma files for your development team. For English and Arabic sites, we can plan for both reading directions from the start." : "I bring designs to life as functional, responsive websites, connecting user experience with frontend development."}</span>
    <ExpertiseArrow />
    <span className="expertise-preview" aria-hidden="true" style={{ backgroundImage: "url(/assets/expertise-web-development.png)" }} />
  </summary>
  <div className="expertise-panel">
    <ul className="expertise-copy">
      <li>Web development</li>
      <li>Next.js development</li>
      <li>Shopify store development & customization</li>
      <li>E-commerce solutions</li>
      <li>Responsive website design</li>
      <li>AI-assisted development</li>
    </ul>
  </div>
</details>
<details>
  <summary>
    <span className="number" aria-hidden="true">03</span>
    <ExpertiseTitle secondLine="Design">Graphic</ExpertiseTitle>
    <span className="expertise-description">I create compelling visuals that bring brands to life, from logos and social media graphics to marketing materials and print layouts, using Photoshop, Illustrator, and InDesign.</span>
    <ExpertiseArrow />
    <span className="expertise-preview" aria-hidden="true" style={{ backgroundImage: "url(/assets/expertise-graphic-design.png)" }} />
  </summary>
  <div className="expertise-panel">
    <ul className="expertise-copy">
      <li>Graphic design</li>
      <li>Brand identity & logo design</li>
      <li>Social media creatives</li>
      <li>Marketing & advertising design</li>
      <li>Print & publication design</li>
      <li>Photo editing & retouching</li>
    </ul>
  </div>
</details>
</section>
<div className="page-width">
<section className="about" id="about" data-node-id="2064:175"><SectionHeading className="mobile-heading">About <em>Me.</em></SectionHeading><div className="about-picture"><img src="/assets/0daa2.png" alt="Portrait of Rishana in an embroidered top" /></div><div className="about-copy"><p className="intro">I’m Rishana, UI/UX Designer</p><h3>I don't just design how things look<br />I understand how they work.</h3><p>{forUae ? "I am Rishana A M, a UI/UX designer and frontend developer working remotely with businesses and product teams across the UAE." : "With a background in frontend development, I bring together design thinking and technical knowledge to create intuitive, user-friendly digital experiences."}</p><p>{forUae ? "We start with your audience, goals, and brand materials. I sketch the site structure and review the key screens with you in Figma before we agree on the build and handoff." : "My skills extend to Adobe Photoshop and Illustrator, complementing my UI/UX design expertise with visual creativity."}</p><p>{forUae ? "If your site needs English and Arabic content, share both in the brief so we can review how each version reads and lays out on mobile and desktop." : "By leveraging AI tools like Claude and Codex, I streamline the entire website creation process — from UX ideation and UI design to functional development."}</p><div className="socials"><a href="https://www.linkedin.com/in/rishana-a-m-40b607248" aria-label="LinkedIn" target="_blank" rel="noreferrer"><img src="/assets/148aa.svg" alt="" /></a><a href="https://www.behance.net/rishanaam" className="behance" aria-label="Behance" target="_blank" rel="noreferrer"><img src="/assets/a5de7.svg" alt="" /></a><a href="mailto:rishanaihthi@gmail.com" aria-label="Email Rishana"><img src="/assets/7ed09.svg" alt="" /></a></div></div></section>
</div>
<section className="skills" id="skills" data-node-id="2047:171"><div className="skills-info"><SectionHeading><span className="skills-heading-first-line">Skills &amp;</span>{" "}<em>Tools</em></SectionHeading><p>A blend of UI/UX design skills and tools for turning ideas into intuitive, visually engaging digital experiences.</p><div className="skill-tabs" role="tablist" aria-label="Skill categories"><button role="tab" aria-selected="true" aria-controls="skill-design" id="tab-design" data-skill="0">Design &<br />Collaboration<img src="/assets/27d2a.svg" alt="" /></button><button role="tab" aria-selected="false" aria-controls="skill-prototype" id="tab-prototype" data-skill="1">Prototyping &<br />Interaction<img src="/assets/90039.svg" alt="" /></button><button role="tab" aria-selected="false" aria-controls="skill-web" id="tab-web" data-skill="2">Web &<br />Development<img src="/assets/90039.svg" alt="" /></button></div></div><div className="skills-cards"><article id="skill-design" role="tabpanel" aria-labelledby="tab-design" className="skill-card design-card"><p>Figma AI Tools<br />Photoshop<br />Codex & Claude<br />Illustrator</p><img src="/assets/7edf0.svg" alt="Design pen and idea illustration" /></article><article id="skill-prototype" role="tabpanel" aria-labelledby="tab-prototype" className="skill-card prototype-card"><p>Wireframing<br />Typography & layouts<br />Spacing & grid systems<br />User-centric design<br />Mobile & web UI design</p><img src="/assets/7a657.svg" alt="Touch gesture illustration" /></article><article id="skill-web" role="tabpanel" aria-labelledby="tab-web" className="skill-card web-card"><p>Next js<br />Shopify<br />HTML & CSS<br />Git</p><img src="/assets/70e43.svg" alt="Website browser illustration" /></article></div></section>
<div className="page-width">
<section className="contact" id="contact" data-node-id="2064:231"><SectionHeading><em>Contact.</em></SectionHeading><div className="contact-grid"><form id="contact-form"><label className="sr-only" htmlFor="name">Name</label><input id="name" name="name" placeholder="Name" autoComplete="name" required /><label className="sr-only" htmlFor="email">Email address</label><input type="email" id="email" name="email" placeholder="Email address" autoComplete="email" required /><label className="sr-only" htmlFor="message">Message</label><textarea id="message" name="message" placeholder="Message" required></textarea><button className="submit" type="submit">Submit</button><p id="form-status" role="status"></p></form><address><dl><dt>Email :</dt><dd><a href="mailto:rishanaihthi@gmail.com">rishanaihthi@gmail.com</a></dd><dt>Phone :</dt><dd><a href="tel:+917902744128">+91 7902744128</a></dd><dt>Address :</dt><dd>Pappinippara PO, Malappuram, Kerala</dd></dl><div className="socials"><a href="https://www.linkedin.com/in/rishana-a-m-40b607248" aria-label="LinkedIn" target="_blank" rel="noreferrer"><img src="/assets/cb0b5.svg" alt="" /></a><a className="behance" href="https://www.behance.net/rishanaam" aria-label="Behance" target="_blank" rel="noreferrer"><img src="/assets/4c5ec.svg" alt="" /></a><a href="mailto:rishanaihthi@gmail.com" aria-label="Email Rishana"><img src="/assets/4558a.svg" alt="" /></a></div></address></div></section>
</div>
</main><footer><nav aria-label="Footer navigation"><a href="#about">About</a><a className="active" href="#works">Works</a><a href="#contact">Contact</a></nav></footer>


<Interactions />
  </>);
}









