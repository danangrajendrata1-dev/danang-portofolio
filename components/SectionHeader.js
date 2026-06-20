export default function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-brand">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-sand md:text-5xl">{title}</h2>
      {description ? <p className="mt-5 text-base leading-8 text-muted md:text-lg">{description}</p> : null}
    </div>
  );
}
