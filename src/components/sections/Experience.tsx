import type { Content } from "@/content/types";
import SectionHeading from "../ui/SectionHeading";

export default function Experience({ experience }: { experience: Content["experience"] }) {
  return (
    <section id="experiencia" className="border-y border-line bg-surface py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading title={experience.title} intro={experience.intro} />
        <ol className="mt-12">
          {experience.jobs.map((job) => (
            <li key={job.period} className="grid gap-x-10 gap-y-2 border-t border-line py-8 last:pb-0 lg:grid-cols-[13rem_1fr]">
              <p className="font-medium text-accent">{job.period}</p>
              <div className="max-w-[46rem]">
                <h3 className="text-xl font-semibold">{job.role}</h3>
                <p className="mt-1 text-muted">{job.company}</p>
                {job.groups.map((g, i) => (
                  <div key={g.title ?? i} className={g.title ? "mt-6" : "mt-4"}>
                    {g.title && <h4 className="font-semibold">{g.title}</h4>}
                    {g.title ? (
                      g.items.map((t) => (
                        <p key={t} className="mt-2">
                          {t}
                        </p>
                      ))
                    ) : (
                      <ul className="mt-1 list-disc space-y-1.5 pl-5 marker:text-accent">
                        {g.items.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                    {g.stack && <p className="mt-2 text-sm text-muted">{g.stack}</p>}
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
