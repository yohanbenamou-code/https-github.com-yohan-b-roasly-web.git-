import type { Visual } from "@/lib/content/resourceVisuals";

const TONES = ["bg-blue", "bg-signal", "bg-amber", "bg-blue-deep"];

export default function ArticleVisual({ visual }: { visual: Visual }) {
  return (
    <figure className="my-10 rounded-xl2 border border-line bg-paper-raised p-5 sm:p-7">
      <figcaption className="mb-5 font-display text-lg font-bold">{visual.title}</figcaption>

      {visual.type === "stats" && (
        <dl className="grid gap-3 sm:grid-cols-3">
          {visual.items.map((item) => (
            <div key={item.label} className="flex flex-col rounded-card border border-line bg-paper p-4">
              <dt className="order-2 mt-2 text-sm leading-snug text-ink/60">{item.label}</dt>
              <dd className="font-display text-3xl font-extrabold text-blue">{item.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {visual.type === "timeline" && (
        <ol className="space-y-0">
          {visual.steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
              {i < visual.steps.length - 1 && <span className="absolute left-[15px] top-8 h-full w-0.5 bg-line-strong" aria-hidden />}
              <span className={`z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold text-white ${TONES[i % TONES.length]}`}>
                {i + 1}
              </span>
              <div>
                {step.when && <p className="font-mono text-[11px] uppercase tracking-kicker text-ink/45">{step.when}</p>}
                <p className="font-semibold text-ink">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/65">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      )}

      {visual.type === "flow" && (
        <ol className="space-y-2">
          {visual.steps.map((step, i) => (
            <li
              key={step.title}
              className={`mx-auto rounded-card px-4 py-3 text-center text-white ${TONES[i % TONES.length]}`}
              style={{ width: `${100 - i * (36 / visual.steps.length)}%` }}
            >
              <p className="text-sm font-bold">{step.title}</p>
              <p className="text-xs leading-snug text-white/85">{step.text}</p>
            </li>
          ))}
        </ol>
      )}

      {visual.type === "bars" && (
        <ul className="space-y-4">
          {visual.items.map((item) => (
            <li key={item.label}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-medium text-ink/80">{item.label}</span>
                <span className="whitespace-nowrap font-mono font-semibold text-ink">{item.display}</span>
              </div>
              <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-ink/[0.07]" aria-hidden>
                <div className="h-full rounded-full bg-blue" style={{ width: `${(item.value / Math.max(...visual.items.map((x) => x.value))) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}

      {visual.type === "cards" && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {visual.items.map((item, i) => (
            <li key={item.title} className="rounded-card border border-line bg-paper p-4">
              <span className={`block h-1.5 w-10 rounded-full ${TONES[i % TONES.length]}`} aria-hidden />
              <p className="mt-3 font-semibold text-ink">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink/65">{item.text}</p>
            </li>
          ))}
        </ul>
      )}

      {visual.type === "table" && (
        <>
          <ul className="space-y-3 sm:hidden">
            {visual.rows.map((row) => (
              <li key={row[0]} className="rounded-card border border-line bg-paper p-4 text-sm">
                <p className="font-semibold text-ink">{row[0]}</p>
                <dl className="mt-2 space-y-1.5">
                  {row.slice(1).map((cell, i) => (
                    <div key={i} className="flex justify-between gap-4">
                      <dt className="text-ink/50">{visual.columns[i + 1]}</dt>
                      <dd className="text-right text-ink/80">{cell}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <table className="hidden w-full border-collapse text-sm sm:table">
            <thead>
              <tr>
                {visual.columns.map((c, i) => (
                  <th key={i} className="border-b-2 border-ink px-3 py-2 text-left font-semibold">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visual.rows.map((row) => (
                <tr key={row[0]} className="border-b border-line bg-paper">
                  {row.map((cell, i) => (
                    <td key={i} className={`px-3 py-3 align-top ${i === 0 ? "font-medium text-ink" : "text-ink/70"}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {visual.note && <p className="mt-4 text-xs leading-relaxed text-ink/50">{visual.note}</p>}
    </figure>
  );
}
