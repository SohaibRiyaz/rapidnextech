"use client"

import dynamic from "next/dynamic"
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from "react"
import type { RishtaBirthday } from "@/content/birthdays/sohail-riaz"
import { playBoom, playConnect, playCrackle, playDhol, playPop, setAutoSoundsEnabled, setSoundEnabled, unlockAudio } from "./audio"
import { CountdownGate, IncomingCall } from "./call"
import { BirthdayContext, useReducedMotion, vibrate, type BirthdayCtx } from "./context"
import type { ParticleEngine } from "./particles"
import { Reveal } from "./scenes"
import { displayFont, handFont } from "../fonts"
import s from "./rishta.module.css"

/**
 * Theme "rishta-aunty" (/birthday/sohail-riaz). Self-contained: every piece is a copy in this folder,
 * so Hammad's incoming-call theme (components/birthday/*) is untouched.
 */

const RishtaList = dynamic(() => import("./scenes").then((m) => m.RishtaList))
const Cake = dynamic(() => import("./cake").then((m) => m.Cake))
const SwipeDeck = dynamic(() => import("./scenes").then((m) => m.SwipeDeck))
const ExcuseMachine = dynamic(() => import("./scenes").then((m) => m.ExcuseMachine))
const WarningNotice = dynamic(() => import("./scenes").then((m) => m.WarningNotice))
const Biodata = dynamic(() => import("./scenes").then((m) => m.Biodata))
const Polaroids = dynamic(() => import("./scenes").then((m) => m.Polaroids))
const Agreement = dynamic(() => import("./scenes").then((m) => m.Agreement))
const Gallery = dynamic(() => import("./scenes").then((m) => m.Gallery))

type Stage = "loading" | "gate" | "call" | "show"

export function RishtaExperience({ data }: { data: RishtaBirthday }) {
  const reduced = useReducedMotion()
  const [stage, setStage] = useState<Stage>("loading")
  const [soundOn, setSoundOn] = useState(true)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const [flashKey, setFlashKey] = useState(0)
  const fxRef = useRef<ParticleEngine | null>(null)
  const fxLoading = useRef<Promise<ParticleEngine | null> | null>(null)
  const lastBurst = useRef(0)
  const toastTimer = useRef<ReturnType<typeof setTimeout>>()

  // Gate: before unlockAt show the countdown, unless ?preview=1.
  useEffect(() => {
    const preview = new URLSearchParams(window.location.search).get("preview") === "1"
    const locked = Date.now() < new Date(data.unlockAt).getTime()
    setStage(locked && !preview ? "gate" : "call")
  }, [data.unlockAt])

  useEffect(() => {
    setAutoSoundsEnabled(!reduced)
  }, [reduced])

  useEffect(() => () => fxRef.current?.destroy(), [])

  const getFx = useCallback(async () => {
    if (fxRef.current) return fxRef.current
    if (!fxLoading.current) {
      fxLoading.current = import("./particles")
        .then((m) => {
          fxRef.current = m.createParticleEngine(reduced, { onCrackle: playCrackle })
          return fxRef.current
        })
        .catch(() => null)
    }
    return fxLoading.current
  }, [reduced])

  const toast = useCallback((message: string) => {
    setToastMsg(message)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToastMsg(null), 2600)
  }, [])

  const ctx = useMemo<BirthdayCtx>(() => ({ getFx, reduced, soundOn, toast }), [getFx, reduced, soundOn, toast])

  const unlock = useCallback(() => setStage("call"), [])

  function accept() {
    setStage("show")
    window.scrollTo(0, 0)
    setFlashKey((k) => k + 1)
    playConnect()
    setTimeout(playBoom, 120)
    setTimeout(playDhol, 400)
    vibrate([40, 30, 120], reduced)
    void getFx().then((fx) => {
      if (!fx) return
      setTimeout(() => {
        fx.cannon("left")
        fx.cannon("right")
      }, 250)
      setTimeout(() => {
        fx.cannon("left", 60)
        fx.cannon("right", 60)
      }, 1300)
    })
  }

  function toggleSound() {
    unlockAudio()
    const next = !soundOn
    setSoundOn(next)
    setSoundEnabled(next)
  }

  // Tap anywhere that isn't a control: emoji + confetti burst (rate-limited).
  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (stage !== "show") return
    const target = e.target as HTMLElement
    if (target.closest("button, a, input, canvas, [role=dialog], [data-no-burst]")) return
    const now = performance.now()
    if (now - lastBurst.current < 220) return
    lastBurst.current = now
    const { clientX, clientY } = e
    playPop()
    void getFx().then((fx) => fx?.emojiBurst(clientX, clientY))
  }

  return (
    <BirthdayContext.Provider value={ctx}>
      <div className={`${s.root} ${displayFont.variable} ${handFont.variable} font-sans`} onPointerDown={onPointerDown}>
        <div className={s.sky} aria-hidden="true" />
        <div className={s.stars} aria-hidden="true" />
        <div className={s.grain} aria-hidden="true" />

        {stage === "show" ? (
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
            className="fixed right-[max(0.75rem,env(safe-area-inset-right))] top-[max(0.75rem,env(safe-area-inset-top))] z-[90] flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/40 text-xl backdrop-blur active:scale-95"
          >
            <span aria-hidden="true">{soundOn ? "🔊" : "🔇"}</span>
          </button>
        ) : null}

        {stage === "loading" ? <div className="min-h-[100svh]" aria-busy="true" /> : null}
        {stage === "gate" ? <CountdownGate data={data} onUnlock={unlock} /> : null}
        {stage === "call" ? <IncomingCall data={data} reduced={reduced} onAccept={accept} toast={toast} /> : null}

        {stage === "show" ? (
          <main className="relative">
            {flashKey && !reduced ? <div key={flashKey} className={s.flash} aria-hidden="true" /> : null}
            <Reveal data={data} />
            <RishtaList data={data} />
            <Cake data={data} />
            <SwipeDeck data={data} />
            <ExcuseMachine data={data} />
            <WarningNotice data={data} />
            <Biodata data={data} />
            <Polaroids data={data} />
            <Agreement data={data} />
            <Gallery data={data} />
          </main>
        ) : null}

        <div
          className={`pointer-events-none fixed inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-[95] flex justify-center px-4 transition-all duration-300 ${
            toastMsg ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
          role="status"
          aria-live="polite"
        >
          {toastMsg ? (
            <span className="max-w-full break-words rounded-full bg-white px-5 py-3 text-center text-base font-semibold text-[#1d1a2e] shadow-2xl">{toastMsg}</span>
          ) : null}
        </div>
      </div>
    </BirthdayContext.Provider>
  )
}
