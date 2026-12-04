export function SectionHeading({ eyebrow, title, body, id }: { eyebrow: string; title: string; body?: string; id?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow" data-reveal>
        {eyebrow}
      </p>
      <h2 id={id} className="display mt-3 text-3xl sm:text-4xl md:text-5xl" data-reveal>
        {title}
      </h2>
      {body && (
        <p className="mt-5 text-lg text-fg-muted" data-reveal>
          {body}
        </p>
      )}
    </div>
  );
}
