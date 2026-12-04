"use client"

import { useRef, useState } from "react"
import { Play } from "lucide-react"
import { cn } from "@/lib/utils"

type DemoVideoProps = {
  src: string
  poster: string
  caption?: string
  ariaLabel: string
  /** Width limits etc. for the outer figure. Default: full width up to 420px, centred. */
  className?: string
  /** Soft theme glow behind the video (as on the hero cards). */
  glow?: boolean
  /** Label of the play overlay button (screen readers). */
  playLabel?: string
}

/**
 * Click-to-play demo video (4:5). Nothing is downloaded until the visitor presses play (preload="none"),
 * and it never autoplays, so the page stays light and silent. The box keeps a 4:5 aspect ratio, so there
 * is no layout shift while the poster or video loads. A big play button sits on the poster; pressing it
 * starts playback with sound and hides the button, and the native controls take over from there.
 */
export function DemoVideo({
  src,
  poster,
  caption,
  ariaLabel,
  className,
  glow = false,
  playLabel = "Play the demo video",
}: DemoVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  function play() {
    const video = videoRef.current
    setStarted(true)
    if (!video) return
    // Called from the click, so the browser allows playback with sound.
    video.play().catch(() => {
      // If the browser still refuses, the native controls are there to start it.
    })
    video.focus({ preventScroll: true })
  }

  return (
    <figure className={cn("relative mx-auto w-full max-w-[420px]", className)}>
      {glow ? <div className="absolute -inset-4 bottom-6 rounded-[2rem] theme-glow opacity-60 blur-2xl" aria-hidden="true" /> : null}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full bg-black object-cover"
          src={src}
          poster={poster}
          controls
          playsInline
          preload="none"
          aria-label={ariaLabel}
          // Started from the native controls (e.g. keyboard) instead of the overlay: hide the overlay too.
          onPlay={() => setStarted(true)}
        />
        {started ? null : (
          <button
            type="button"
            onClick={play}
            aria-label={playLabel}
            className="group absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/35 via-black/5 to-transparent focus-visible:outline-none"
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/30 ring-4 ring-white/70 transition-transform group-hover:scale-105 group-focus-visible:ring-ring motion-reduce:transition-none">
              <Play className="ml-1 h-9 w-9 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      {caption ? <figcaption className="relative mt-3 text-center text-xs text-muted-foreground">{caption}</figcaption> : null}
    </figure>
  )
}
