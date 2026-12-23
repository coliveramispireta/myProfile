import type { Content } from "@/content/types";
import AccordionItem from "../ui/AccordionItem";
import FlowDiagram from "../ui/FlowDiagram";
import { ChevronIcon } from "../ui/Icons";
import SectionHeading from "../ui/SectionHeading";

/** Tarjetas desplegables: al abrir una se cierran las demás. */
export default function Projects({ projects }: { projects: Content["projects"] }) {
  return (
    <section id="proyectos" className="wrap py-20 lg:py-28">
      <SectionHeading title={projects.title} intro={projects.intro} />
      <div className="mt-12 grid gap-4">
        {projects.items.map((p) => (
          <AccordionItem key={p.id} group="proyectos" id={p.id} className="group rounded-2xl border border-line bg-surface">
            <summary className="flex items-start gap-4 rounded-2xl p-5 sm:p-8">
              <div className="min-w-0 flex-1">
                <h3 className="display text-xl sm:text-2xl">{p.title}</h3>
                <p className="mt-2">{p.tagline}</p>
                <p className="mt-1 text-sm text-muted">{p.status}</p>
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-accent group-hover:border-accent">
                <ChevronIcon className="size-5 transition-transform duration-200 group-open:rotate-180" />
              </span>
            </summary>
            <div className="border-t border-line px-5 pt-7 pb-8 sm:px-8 lg:pb-10">
              <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1.25fr_1fr]">
                <div className="max-w-[40rem]">
                  <h4 className="font-semibold text-accent">{projects.problemLabel}</h4>
                  <p className="mt-1">{p.problem}</p>
                  <h4 className="mt-6 font-semibold text-accent">{projects.roleLabel}</h4>
                  <p className="mt-1">{p.role}</p>
                  <h4 className="mt-6 font-semibold text-accent">{projects.processLabel}</h4>
                  <ol className="mt-2 list-decimal space-y-2.5 pl-6 marker:font-semibold marker:text-accent">
                    {p.process.map((s) => (
                      <li key={s.title} className="pl-1">
                        <strong className="font-semibold">{s.title}.</strong> {s.text}
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="self-center">
                  <FlowDiagram diagram={p.diagram} />
                </div>
              </div>
              <h4 className="mt-10 font-semibold text-accent">{projects.technicalLabel}</h4>
              <dl className="mt-3 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                {p.technical.map((t) => (
                  <div key={t.title}>
                    <dt className="font-semibold">{t.title}</dt>
                    <dd className="mt-0.5 text-muted">{t.text}</dd>
                  </div>
                ))}
              </dl>
              <ul aria-label={projects.stackLabel} className="mt-8 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-md bg-bg px-2.5 py-1 text-sm font-medium text-muted">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </AccordionItem>
        ))}
      </div>
    </section>
  );
}
