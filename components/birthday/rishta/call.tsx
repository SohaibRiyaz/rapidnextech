"use client"

import Image from "next/image"
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import { Phone, PhoneOff } from "lucide-react"
import type { RishtaBirthday } from "@/content/birthdays/sohail-riaz"
import { playBoing, setRingBoost, startRingtone, unlockAudio } from "./audio"
import { vibrate } from "./context"
import s from "./rishta.module.css"

/* Copy of components/birthday/call.tsx, adapted for the rishta-aunty theme. */

/* ------------------------------------------------------------------ */
/* Countdown gate                                                      */
/* ------------------------------------------------------------------ */

export function CountdownGate({ data, onUnlock }: { data: RishtaBirthday; onUnlock: () => void }) {
  const target = new Date(data.unlockAt).getTime()
  const [left, setLeft] = useState(() => Math.max(0, target - Date.now()))

  useEffect(() => {
    const id = setInterval(() => {
      const ms = Math.max(0, target - Date.now())
      setLeft(ms)
      if (ms === 0) {
        clearInterval(id)
        onUnlock()
      }
    }, 250)
    return () => clearInterval(id)
  }, [target, onUnlock])

  const total = Math.floor(left / 1000)
  const parts = [
    { label: "Hours", value: Math.floor(total / 3600) },
    { label: "Mins", value: Math.floor((total % 3600) / 60) },
    { label: "Secs", value: total % 60 },
  ]

  return (
    <section className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(2rem,env(safe-area-inset-top))] text-center">
      <span className={`text-6xl ${s.auntyBob}`} aria-hidden="true">
        👵
      </span>
      <h1 className="mt-6 font-[family-name:var(--bd-display)] text-[clamp(2.2rem,11vw,4.5rem)] uppercase leading-[1.02]">
        <span className={s.gold}>{data.copy.gate.title}</span>
      </h1>
      <div className="mt-10 flex gap-3" role="timer" aria-live="off">
        {parts.map((p) => (
          <div
            key={p.label}
            className="flex w-[5.2rem] flex-col items-center rounded-2xl border border-white/15 bg-white/[0.06] py-3 shadow-[0_0_30px_rgba(255,46,147,0.18)] backdrop-blur"
          >
            <span className="font-[family-name:var(--bd-display)] text-4xl tabular-nums text-white">
              {String(p.value).padStart(2, "0")}
            </span>
            <span className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-white/60">{p.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-10 max-w-xs font-[family-name:var(--bd-hand)] text-2xl text-white/80">{data.copy.gate.note}</p>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Incoming call: Decline twice, then the Decline button runs away     */
/* ------------------------------------------------------------------ */

/** Places the runaway Decline button can jump to (% of the screen), away from Accept (bottom right). */
const SPOTS = [
  { x: 14, y: 18 },
  { x: 78, y: 16 },
  { x: 12, y: 48 },
  { x: 50, y: 36 },
  { x: 80, y: 46 },
  { x: 16, y: 74 },
  { x: 48, y: 62 },
]

export function IncomingCall({
  data,
  reduced,
  onAccept,
  toast,
}: {
  data: RishtaBirthday
  reduced: boolean
  onAccept: () => void
  toast: (m: string) => void
}) {
  const [shaking, setShaking] = useState(false)
  const [declines, setDeclines] = useState(0)
  const [spot, setSpot] = useState<number | null>(null)
  const stopRing = useRef<(() => void) | null>(null)
  const accepted = useRef(false)
  const vibeTimer = useRef<ReturnType<typeof setInterval> | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const avatar = data.media.auntyAvatar
  const { call } = data.copy

  useEffect(() => {
    const id = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    setRingBoost(1)
  }, [])

  // First tap anywhere (not Accept) unlocks audio and starts the ringtone + vibration.
  // onClick, not onPointerDown: iOS only allows audio to start from a completed tap.
  function wake() {
    if (accepted.current) return
    unlockAudio()
    if (!stopRing.current && !reduced) {
      stopRing.current = startRingtone()
      vibrate([400, 200, 400], reduced)
      vibeTimer.current = setInterval(() => vibrate([400, 200, 400], reduced), 2200)
    }
  }

  function stopAll() {
    stopRing.current?.()
    stopRing.current = null
    if (vibeTimer.current) clearInterval(vibeTimer.current)
    try {
      navigator.vibrate?.(0)
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    vibrate([300, 150, 300], reduced)
    return stopAll
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function shake() {
    if (reduced) return
    setShaking(false)
    requestAnimationFrame(() => setShaking(true))
  }

  function runAway() {
    setSpot((cur) => {
      let next = Math.floor(Math.random() * SPOTS.length)
      if (next === cur) next = (next + 1) % SPOTS.length
      return next
    })
  }

  function decline() {
    wake()
    const n = declines + 1
    setDeclines(n)
    vibrate(120, reduced)
    shake()
    playBoing()
    if (n === 1) {
      setRingBoost(1.8)
      toast(call.decline1)
    } else if (n === 2) {
      setRingBoost(2.6)
      toast(call.decline2)
      runAway()
    } else {
      toast(call.declineMore[(n - 3) % call.declineMore.length])
      runAway()
    }
  }

  // After two declines the button dodges the finger (touch) or the cursor (hover).
  function dodge(e: ReactPointerEvent<HTMLButtonElement>) {
    if (declines < 2) return
    e.preventDefault()
    runAway()
    toast(call.declineMore[Math.floor(Math.random() * call.declineMore.length)])
  }

  function accept() {
    accepted.current = true
    unlockAudio()
    stopAll()
    setRingBoost(1)
    onAccept()
  }

  const mm = String(Math.floor(elapsed / 60)).padStart(1, "0")
  const ss = String(elapsed % 60).padStart(2, "0")
  const running = declines >= 2 && spot !== null

  const declineButton = (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        decline()
      }}
      onPointerDown={dodge}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") dodge(e)
      }}
      aria-label="Decline"
      className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[#ff3b30] text-white shadow-lg active:scale-95"
    >
      <PhoneOff className="h-8 w-8" aria-hidden="true" />
    </button>
  )

  return (
    <div
      className={`fixed inset-0 z-40 flex flex-col items-center overflow-hidden ${shaking ? s.screenShake : ""}`}
      onClick={wake}
      onAnimationEnd={() => setShaking(false)}
      role="dialog"
      aria-label={`Incoming call from ${call.caller}`}
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src={avatar.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover blur-2xl brightness-[0.45] saturate-150"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/70" />
      </div>

      <div
        className={`flex h-full w-full max-w-md flex-col items-center px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[max(3.5rem,calc(env(safe-area-inset-top)+2rem))] ${reduced ? "" : s.phoneShake}`}
      >
        <p className="text-sm font-medium tracking-wide text-white/75">
          {call.subtitle} {mm}:{ss}
        </p>
        <h1 className="mt-3 text-center text-[clamp(2rem,9vw,2.6rem)] font-semibold leading-tight text-white">{call.caller}</h1>

        <div className="relative mt-10 h-44 w-44 sm:h-52 sm:w-52">
          <span className={s.ring} aria-hidden="true" />
          <span className={`${s.ring} ${s.ringDelay}`} aria-hidden="true" />
          <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-[#ffd86b]/80 bg-[#fff3c4] shadow-[0_0_60px_rgba(255,216,107,0.35)]">
            <Image src={avatar.src} alt={avatar.alt} fill priority sizes="208px" className="object-cover" />
          </div>
        </div>

        <p className="mt-8 text-center text-base text-white/70">📋 50+ rishtay ready hain</p>
        <p className="mt-3 text-center text-sm text-white/55">{call.hint}</p>

        <div className="mt-auto flex w-full items-end justify-between px-4">
          <div className="flex flex-col items-center gap-2">
            {running ? <div className="h-[76px] w-[76px]" aria-hidden="true" /> : declineButton}
            <span className="text-sm text-white/85">Decline</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={accept}
              aria-label="Accept"
              className={`flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[#34c759] text-white shadow-lg active:scale-95 ${reduced ? "" : s.acceptPulse}`}
            >
              <Phone className="h-8 w-8" aria-hidden="true" />
            </button>
            <span className="text-sm text-white/85">Accept</span>
          </div>
        </div>
      </div>

      {running ? (
        <div
          className={`fixed z-50 -translate-x-1/2 -translate-y-1/2 ${s.dodge}`}
          style={{ left: `${SPOTS[spot].x}%`, top: `${SPOTS[spot].y}%` }}
        >
          {declineButton}
        </div>
      ) : null}
    </div>
  )
}
