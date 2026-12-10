import { experience } from "../../data"
import { CheckIcon } from "../../components/ui/Icons"

export const Experience = () => (
  <ol className="relative m-6 space-y-8 border-l border-border pl-6">
    {experience.map((e) => (
      <li key={e.title} className="relative">
        <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-accent ring-4 ring-panel" aria-hidden />
        <div className="text-xs font-bold uppercase tracking-widest text-muted">{e.when}</div>
        <h2 className="mt-1 text-xl font-bold">{e.title}</h2>
        {e.detail && <p className="mt-1 text-muted">{e.detail}</p>}
        {e.tags && <p className="mt-2 text-xs uppercase tracking-wide text-muted">{e.tags.join(" • ")}</p>}
        {e.points && (
          <ul className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-2">
            {e.points.map((p) => (
              <li key={p} className="flex items-start gap-2"><span className="mt-1 flex-shrink-0 text-accent"><CheckIcon /></span>{p}</li>
            ))}
          </ul>
        )}
      </li>
    ))}
  </ol>
)
