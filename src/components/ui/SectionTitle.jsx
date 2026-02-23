function SectionTitle({ eyebrow, title, description }) {
  return (
    <header className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-3xl font-bold text-secondary md:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-slate-600">{description}</p>}
    </header>
  )
}

export default SectionTitle
