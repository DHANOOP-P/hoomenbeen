export default function SectionHeading({ eyebrow, title, text, action, tone = 'light' }) {
  const dark = tone === 'dark'
  return (
    <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? <p className={`eyebrow ${dark ? 'text-white/55' : 'text-ash'}`}>{eyebrow}</p> : null}
        <h2 className="h-section mt-3">{title}</h2>
        {text ? (
          <p className={`mt-5 max-w-xl text-base leading-relaxed ${dark ? 'text-white/70' : 'text-smoke'}`}>{text}</p>
        ) : null}
      </div>
      {action}
    </div>
  )
}
