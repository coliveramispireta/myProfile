import Link from "next/link";
import { es } from "@/content/es";
import { en } from "@/content/en";

export default function NotFound() {
  return (
    <main className="wrap grid min-h-dvh content-center gap-12 py-16">
      <div>
        <h1 className="display text-4xl sm:text-5xl">{es.notFound.title}</h1>
        <p className="mt-4 text-muted">{es.notFound.text}</p>
        <Link href="/" className="btn btn-primary mt-8">
          {es.notFound.back}
        </Link>
      </div>
      <p lang="en" className="text-muted">
        {en.notFound.title}.{" "}
        <Link href="/en" className="link">
          {en.notFound.back}
        </Link>
      </p>
    </main>
  );
}
