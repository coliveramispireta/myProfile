import RootDocument, { buildMetadata, viewport } from "@/components/RootDocument";
import { es } from "@/content/es";

export { viewport };
export const metadata = buildMetadata(es);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="es">{children}</RootDocument>;
}
