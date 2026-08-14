import { FadeIn } from "../components/ui/FadeIn"
import { Magnetic } from "../components/ui/Magnetic"
import { navigate } from "../lib/router"
import { ArrowUpRight } from "../components/ui/Icons"

export const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-32 text-center">
      <FadeIn>
        <div className="font-display text-sm font-bold tracking-widest text-accent uppercase mb-4">
          404
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-4">
          PAGE NOT FOUND
        </h1>
        <p className="text-lg text-muted mb-10">
          Looks like this page went offline.
        </p>
        <Magnetic>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              navigate("/")
            }}
            className="inline-flex items-center gap-2 rounded-full bg-foreground text-white px-6 py-3 font-medium transition-transform hover:scale-105"
          >
            Back Home <ArrowUpRight />
          </a>
        </Magnetic>
      </FadeIn>
    </div>
  )
}
