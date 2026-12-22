import { roles } from "../components/roles";
import { Skills } from "../components/skills";
import { Portfolio, Projects, CopyEmail } from "../components/portfolio";
import { pageMetadata, origin } from "./site";
import { projects } from "../components/projects";

export const metadata = pageMetadata(
  "/",
  "Ayush Devani — AI/ML Engineer",
  "Explore Ayush Devani’s AI engineering work in Ahmedabad, including multimodal search, industrial maintenance agents, meeting automation and pharmaceutical research.",
);

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: origin + "/",
  mainEntity: {
    "@type": "Person",
    name: "Ayush Devani",
    jobTitle: "AI/ML Engineer",
    url: origin + "/",
    sameAs: [
      "https://github.com/AYUSHDEVANI",
      "https://www.linkedin.com/in/devani18/",
    ],
    knowsAbout: [
      "Machine learning",
      "Multimodal search",
      "AI agents",
      "Retrieval-augmented generation",
    ],
    subjectOf: {
      "@type": "DigitalDocument",
      name: "Ayush Devani résumé",
      url: origin + "/Ayush-Devani.pdf",
    },
  },
  mentions: projects.map(([name, description, , repo]) => ({
    "@type": "SoftwareSourceCode",
    name,
    description,
    codeRepository: "https://github.com/AYUSHDEVANI/" + repo,
  })),
};
export default function Home() {
  return (
    <Portfolio>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
        }}
      />
      <main>
        <section id="home">
          <div className="copy">
            <div className="kicker">AI &amp; Machine Learning Engineer</div>
            <h1>
              <span>Ayush</span> <em>Devani.</em>
            </h1>
            <p>
              I build AI agents that search technical manuals, analyze fault
              photos and turn meetings into action items.
            </p>
            <div className="actions">
              <a className="cta" href="#projects">
                View projects <span>↗</span>
              </a>
              <a className="textlink" href="/Ayush-Devani.pdf" download>
                Résumé <span>↓</span>
              </a>
            </div>
            <div className="hero-links">
              <a href="#contact" className="availability">
                Open to inquiries
              </a>
              <a
                href="https://github.com/AYUSHDEVANI"
                target="_blank"
                rel="noopener"
                aria-label="GitHub profile"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.67-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.19 3.2.91.1-.71.38-1.19.7-1.46-2.44-.28-5-1.22-5-5.44 0-1.2.42-2.19 1.13-2.96-.11-.28-.49-1.4.11-2.92 0 0 .93-.3 3.03 1.13a10.45 10.45 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.61 1.52.23 2.64.12 2.92.71.77 1.13 1.76 1.13 2.96 0 4.23-2.57 5.16-5.02 5.43.4.34.75 1.01.75 2.04v3.02c0 .29.2.64.76.53A11 11 0 0 0 12 1Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/devani18/"
                target="_blank"
                rel="noopener"
                aria-label="LinkedIn profile"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm1.2 7.5V19h3V9.5Zm1.5-4.7a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM10 9.5V19h3v-5.1c0-2.75 3.2-2.96 3.2 0V19h3v-5.9c0-4.72-4.7-4.66-6.3-2.45V9.5Z"
                    fillRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </div>
        </section>
        <section id="about">
          <div className="copy">
            <div className="kicker">01 &nbsp; About me</div>
            <h2>
              Behind the <em>work.</em>
            </h2>
            <p>
              I’m based in Ahmedabad, India. I’m interested in what happens
              before a model answers. Which manual did it find? What does it
              remember from the last conversation?
            </p>
            <p>
              At <strong>Maaya.ai</strong> and <strong>Code and Core</strong>, I
              work on those questions through agent workflows, session memory
              and search.
            </p>
            <div className="note">
              B.Tech in Computer Science and Engineering
              <br />
              GSFC University, Vadodara · 2026
            </div>
          </div>
        </section>
        <section id="skills">
          <div className="copy">
            <div className="kicker">02 &nbsp; Skills</div>
            <h2>
              My <em>toolkit.</em>
            </h2>
            <Skills />
          </div>
        </section>
        <Projects />
        <section id="experience">
          <div className="copy">
            <div className="kicker">04 &nbsp; Experience</div>
            <h2>
              Where I’ve <em>worked.</em>
            </h2>
            {roles.map(({ company, mark, role, dates, detail }, i) => (
              <details name="roles" key={company} open={i === 0}>
                <summary>
                  <span className="milestone" aria-hidden="true">
                    {mark}
                  </span>
                  <span className="role-head">
                    {company}
                    <span className="role-title">{role}</span>
                  </span>
                  <small>{dates}</small>
                </summary>
                <p>
                  {detail.map((part, k) =>
                    k % 2 ? <strong key={k}>{part}</strong> : part,
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>
        <section id="contact">
          <div className="copy">
            <div className="kicker">05 &nbsp; Contact</div>
            <h2>
              Let’s build
              <br />
              <em>something.</em>
            </h2>
            <p>
              Have a project in mind or a role on your team? Tell me what you’re
              working on.
            </p>
            <a className="email" href="mailto:ayushdevani0018@gmail.com">
              ayushdevani0018@gmail.com ↗
            </a>
            <div className="actions">
              <CopyEmail email="ayushdevani0018@gmail.com" />
              <a
                className="textlink"
                href="https://github.com/AYUSHDEVANI"
                target="_blank"
                rel="noopener"
              >
                GitHub ↗
              </a>
              <a
                className="textlink"
                href="https://www.linkedin.com/in/devani18/"
                target="_blank"
                rel="noopener"
              >
                LinkedIn ↗
              </a>
              <a className="textlink" href="#home">
                Back to top ↑
              </a>
            </div>
          </div>
        </section>
      </main>
    </Portfolio>
  );
}
