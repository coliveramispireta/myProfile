import type { Content } from "@/content/types";
import { site } from "@/content/site";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Experience from "./sections/Experience";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Value from "./sections/Value";

export default function Portfolio({ content }: { content: Content }) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    image: `${site.url}/carlos-foto.webp`,
    jobTitle: content.hero.role,
    description: content.meta.description,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" },
    sameAs: [site.linkedin, site.github],
    knowsAbout: content.stack.groups.flatMap((g) => g.items),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Header nav={content.nav} />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero hero={content.hero} facts={content.facts} />
        <Projects projects={content.projects} />
        <Experience experience={content.experience} />
        <Value value={content.value} stack={content.stack} />
        <Education education={content.education} />
        <Contact contact={content.contact} />
      </main>
      <footer className="border-t border-line py-8">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-sm text-muted">
          <p>{content.footer.text}</p>
          <a href="#inicio" className="link inline-flex min-h-11 items-center">
            {content.footer.top}
          </a>
        </div>
      </footer>
    </>
  );
}
