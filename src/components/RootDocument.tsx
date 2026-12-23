import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import type { Content } from "@/content/types";
import { site } from "@/content/site";
import "@/app/globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

/** Fija el tema antes de pintar, para que no parpadee. */
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t})()`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1226" },
  ],
};

export function buildMetadata(content: Content): Metadata {
  const path = content.lang === "es" ? "/" : "/en";
  const { title, description } = content.meta;
  const image = { url: "/og.png", width: 1200, height: 630, alt: content.hero.photoAlt };
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    authors: [{ name: site.name, url: site.url }],
    alternates: { canonical: path, languages: { es: "/", en: "/en", "x-default": "/" } },
    openGraph: {
      type: "profile",
      url: path,
      title,
      description,
      siteName: site.name,
      locale: content.lang === "es" ? "es_PE" : "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default function RootDocument({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html lang={lang} className={archivo.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
