import Image from "next/image";
import type { Content } from "@/content/types";
import { site } from "@/content/site";
import { DownloadIcon } from "../ui/Icons";

export default function Hero({ hero, facts }: { hero: Content["hero"]; facts: Content["facts"] }) {
  return (
    <section id="inicio" className="wrap pt-10 lg:pt-14">
      <div className="grid items-end gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <div className="lg:pb-14">
          <p className="font-semibold text-accent">{hero.role}</p>
          <h1 className="display mt-4 text-[clamp(2.5rem,6.2vw,4.75rem)] leading-[1.02]">{hero.headline}</h1>
          <p className="mt-6 max-w-[34rem] text-lg text-muted">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={site.cv} download className="btn btn-primary">
              <DownloadIcon />
              {hero.cv}
            </a>
            <a href="#contacto" className="btn btn-outline">
              {hero.contact}
            </a>
            {hero.cvNote && <span className="text-sm text-muted">{hero.cvNote}</span>}
          </div>
        </div>
        {/* El panel es más bajo que la foto: la cabeza sobresale. */}
        <div className="relative mx-auto w-full max-w-[27rem] overflow-hidden lg:max-w-[30rem] rounded-b-2xl">
          <div className="absolute inset-x-0 bottom-0 h-[80%] rounded-2xl bg-gold" />
          <Image
            src="/carlos-foto.webp"
            alt={hero.photoAlt}
            width={960}
            height={960}
            priority
            sizes="(min-width: 1024px) 480px, (min-width: 480px) 432px, 90vw"
            className="portrait relative h-auto w-full"
          />
        </div>
      </div>
      <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-5 border-y border-line py-7 min-[420px]:grid-cols-2 lg:mt-0 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-sm text-muted">{f.label}</dt>
            <dd className="font-semibold">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
