import type { Content } from "@/content/types";
import { site } from "@/content/site";
import { GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from "../ui/Icons";
import SectionHeading from "../ui/SectionHeading";
import ContactForm from "./ContactForm";

const channels = [
  { href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp", value: site.phone, Icon: WhatsAppIcon },
  { href: `mailto:${site.email}`, label: "Email", value: site.email, Icon: MailIcon },
  { href: site.linkedin, label: "LinkedIn", value: "in/coliveramispireta", Icon: LinkedInIcon },
  { href: site.github, label: "GitHub", value: "coliveramispireta", Icon: GitHubIcon },
];

export default function Contact({ contact }: { contact: Content["contact"] }) {
  return (
    <section id="contacto" className="border-t border-line py-20 lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <SectionHeading title={contact.title} intro={contact.intro} />
          <h3 className="mt-10 font-semibold">{contact.direct}</h3>
          <ul className="mt-3">
            {channels.map(({ href, label, value, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex min-h-13 items-center gap-4 border-t border-line py-2"
                >
                  <Icon className="size-5 shrink-0 text-accent" />
                  <span className="sr-only">{label}: </span>
                  <span className="min-w-0 font-medium break-words underline-offset-4 group-hover:underline">{value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm form={contact.form} />
      </div>
    </section>
  );
}
