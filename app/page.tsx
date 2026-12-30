import Journey from "@/components/Journey";
import Milestones from "@/components/Milestones";
import { site } from "@/content/site";

export default function Home() {
  const { milestones, projects, skills, contact } = site;
  const links = [
    contact.email && { label: contact.email, href: `mailto:${contact.email}` },
    contact.github && { label: "GitHub", href: contact.github },
    contact.linkedin && { label: "LinkedIn", href: contact.linkedin },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <main>
      <Journey />

      <section className="band" aria-labelledby="path">
        <h2 id="path">The path so far</h2>
        <Milestones items={milestones} />
      </section>

      {projects.length > 0 && (
        <section className="band" aria-labelledby="projects">
          <h2 id="projects">Projects</h2>
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.title}>
                <h3>{p.url ? <a href={p.url}>{p.title}</a> : p.title}</h3>
                <p>{p.summary}</p>
                {p.tools && <p className="tools">{p.tools.join(", ")}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {skills.length > 0 && (
        <section className="band" aria-labelledby="skills">
          <h2 id="skills">Skills</h2>
          <p className="lead">{skills.join(", ")}</p>
        </section>
      )}

      {links.length > 0 && (
        <section className="band" aria-labelledby="contact">
          <h2 id="contact">Contact</h2>
          <ul className="links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="band foot">
        <p>{site.name}</p>
        {/* A plain link on purpose: the film starts fresh on each full page load. */}
        <a href="/credits">Photo and map credits</a>
      </footer>
    </main>
  );
}
