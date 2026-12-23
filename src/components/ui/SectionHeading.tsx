export default function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div>
      <h2 className="display text-[clamp(2rem,4.4vw,3.25rem)]">{title}</h2>
      {intro && <p className="mt-4 max-w-[36rem] text-lg text-muted">{intro}</p>}
    </div>
  );
}
