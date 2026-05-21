/**
 * Section band: label + optional title + optional right-hand meta.
 * Numbers removed — the label alone is enough context.
 */
export function SectionHeader({
  label,
  title,
  meta,
}: {
  label: string;
  title?: string;
  meta?: string;
}) {
  return (
    <div className="section-band">
      <div className="left">
        <span className="name">{label}</span>
        {title && (
          <span className="hidden font-sans text-[14px] text-fg-muted lg:inline">
            · {title}
          </span>
        )}
      </div>
      {meta && <span className="mono-meta">{meta}</span>}
    </div>
  );
}
