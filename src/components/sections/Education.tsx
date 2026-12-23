import type { Content } from "@/content/types";
import SectionHeading from "../ui/SectionHeading";

export default function Education({ education }: { education: Content["education"] }) {
  return (
    <section id="formacion" className="border-t border-line bg-surface py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading title={education.title} />
        <div className="mt-12 grid gap-14 lg:grid-cols-2">
          <ul className="space-y-8">
            {education.studies.map((s) => (
              <li key={s.title}>
                <p className="font-medium text-accent">{s.period}</p>
                <h3 className="mt-1 text-xl font-semibold">{s.title}</h3>
                <p className="text-muted">{s.place}</p>
                {s.link && (
                  <a href={s.link.href} target="_blank" rel="noopener noreferrer" className="link mt-1 inline-block py-1">
                    {s.link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div>
            <h3 className="text-xl font-semibold">{education.certTitle}</h3>
            <ul className="mt-4">
              {education.certs.map((c) => (
                <li key={c.title} className="grid grid-cols-[3.5rem_1fr] border-t border-line py-4">
                  <span className="text-muted">{c.year}</span>
                  <span>
                    <span className="font-medium">{c.title}</span>
                    <br />
                    <span className="text-muted">{c.place}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
