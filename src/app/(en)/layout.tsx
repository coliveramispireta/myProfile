import RootDocument, { buildMetadata, viewport } from "@/components/RootDocument";
import { en } from "@/content/en";

export { viewport };
export const metadata = buildMetadata(en);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
