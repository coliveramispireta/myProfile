import type { Content } from "@/content/types";
import AccordionItem from "../ui/AccordionItem";
import SectionHeading from "../ui/SectionHeading";

/** Línea de tiempo desplegable: un punto por puesto y el detalle al abrirlo. */
export default function Experience({ experience }: { experience: Content["experience"] }) {
  return (
    <section id="experiencia" className="border-y border-line bg-surface py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading title={experience.title} intro={experience.intro} />
        <ol className="mt-10">
          {experience.jobs.map((job) => (
            <li key={job.period} className="relative pl-8 not-last:before:absolute not-last:before:top-9 not-last:before:-bottom-9 not-last:before:left-[7px] not-last:before:w-0.5 not-last:before:bg-line sm:pl-12">
              <AccordionItem group="experiencia" className="group">
                <summary className="flex items-start gap-4 py-6">
                  <span className="absolute top-7 left-0 size-4 rounded-full border-2 border-accent bg-surface group-open:bg-accent" />
                  <div className="grid min-w-0 flex-1 gap-x-10 gap-y-1 lg:grid-cols-[12rem_1fr]">
                    <p className="font-medium text-accent">{job.period}</p>
                    <div>
                      <h3 className="text-xl font-semibold underline-offset-4 group-hover:underline">{job.role}</h3>
                      <p className="mt-1 text-muted">{job.company}</p>
                    </div>
                  </div>
                  <span aria-hidden="true" className="relative mt-0.5 size-6 shrink-0 text-accent">
                    <span className="absolute top-[11px] left-1 h-0.5 w-4 bg-current" />
                    <span className="absolute top-[11px] left-1 h-0.5 w-4 rotate-90 bg-current transition-transform duration-200 group-open:rotate-0" />
                  </span>
                </summary>
                <div className="max-w-[46rem] pb-8 lg:ml-[14.5rem]">
                  {job.groups.map((g, i) => (
                    <div key={g.title ?? i} className="not-first:mt-6">
                      {g.title && <h4 className="font-semibold">{g.title}</h4>}
                      {g.title ? (
                        g.items.map((t) => (
                          <p key={t} className="mt-2">
                            {t}
                          </p>
                        ))
                      ) : (
                        <ul className="list-disc space-y-1.5 pl-5 marker:text-accent">
                          {g.items.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      )}
                      {g.stack && <p className="mt-3 text-sm text-muted">{g.stack}</p>}
                    </div>
                  ))}
                </div>
              </AccordionItem>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
