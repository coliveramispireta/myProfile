import type { Content } from "@/content/types";
import SectionHeading from "../ui/SectionHeading";

export default function Value({ value, stack }: { value: Content["value"]; stack: Content["stack"] }) {
  return (
    <section id="aporte" className="wrap py-20 lg:py-28">
      <SectionHeading title={value.title} intro={value.intro} />
      <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {value.items.map((v) => (
          <li key={v.title}>
            <h3 className="text-xl font-semibold">{v.title}</h3>
            <p className="mt-2 text-muted">{v.text}</p>
          </li>
        ))}
      </ul>
      <h3 id="tecnologias" className="display mt-20 text-2xl">
        {stack.title}
      </h3>
      <dl className="mt-6">
        {stack.groups.map((g) => (
          <div key={g.title} className="grid gap-x-10 gap-y-1 border-t border-line py-4 lg:grid-cols-[13rem_1fr]">
            <dt className="font-semibold">{g.title}</dt>
            <dd className="text-muted">{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
