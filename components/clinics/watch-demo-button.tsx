"use client"

import type { MouseEvent, ReactNode } from "react"
import { playDemoVideo } from "@/components/DemoVideo"
import { trackEvent } from "@/lib/analytics"

/**
 * Hero "Watch the 90-second demo". Desktop (lg, video beside the text): starts the video with sound.
 * Smaller screens (video further down): scrolls to the video and moves focus to its play button, so
 * one more tap plays it. Without JavaScript it's a plain #anchor to the video.
 */
export function WatchDemoButton({ videoId, className, children }: { videoId: string; className?: string; children: ReactNode }) {
  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    const figure = document.getElementById(videoId)
    if (!figure) return
    e.preventDefault()
    const desktop = window.matchMedia("(min-width: 1024px)").matches
    trackEvent("clinics_hero_video_click", { action: desktop ? "play" : "scroll" })
    if (desktop) {
      playDemoVideo(videoId)
      return
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    figure.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" })
    // The play button if it's still there (one more tap plays), otherwise the video itself.
    ;(figure.querySelector<HTMLElement>("button") ?? figure.querySelector<HTMLElement>("video"))?.focus({ preventScroll: true })
  }

  return (
    <a href={`#${videoId}`} onClick={onClick} className={className}>
      {children}
    </a>
  )
}
