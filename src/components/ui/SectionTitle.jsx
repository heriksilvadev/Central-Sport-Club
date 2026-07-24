function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-2xl space-y-2">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 sm:text-sm sm:tracking-[0.25em]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">{title}</h2>
      {description ? (
        <p className="text-sm text-slate-300 sm:text-base">{description}</p>
      ) : null}
    </div>
  )
}

export default SectionTitle