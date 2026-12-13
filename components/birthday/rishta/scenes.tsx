"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import type { RishtaBirthday, RishtaCard, RishtaImage } from "@/content/birthdays/sohail-riaz"
import { playBoing, playReel, playShehnai, playStamp, playTick, unlockAudio } from "./audio"
import { useBirthday, useInView, vibrate } from "./context"
import { GOLD } from "./particles"
import s from "./rishta.module.css"

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function SectionTitle({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <div className="text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ff8ac6]">{eyebrow}</p>
      <h2 id={id} className="mt-2 font-[family-name:var(--bd-display)] text-[clamp(2.2rem,10vw,4rem)] uppercase leading-none">
        <span className={s.gold}>{title}</span>
      </h2>
    </div>
  )
}

function AuntySays({ data, text, className = "" }: { data: RishtaBirthday; text: string; className?: string }) {
  return (
    <div className={`flex items-end gap-2 ${s.bubble} ${className}`} role="status" aria-live="polite">
      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#ffd86b] bg-[#fff3c4]">
        <Image src={data.media.auntyAvatar.src} alt="" fill sizes="48px" className="object-cover" />
      </span>
      <p className="rounded-2xl rounded-bl-sm bg-white px-4 py-3 text-left text-base font-bold text-[#2b1a10] shadow-xl">{text}</p>
    </div>
  )
}

function Poster({ img, priority = false }: { img: RishtaImage; priority?: boolean }) {
  return (
    <Image
      src={img.src}
      alt={img.alt}
      width={img.width}
      height={img.height}
      priority={priority}
      sizes="(max-width: 640px) 92vw, 420px"
      className="h-auto w-full rounded-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
    />
  )
}

/* ------------------------------------------------------------------ */
/* Reveal                                                              */
/* ------------------------------------------------------------------ */

export function Reveal({ data }: { data: RishtaBirthday }) {
  const lines = [data.copy.reveal.line1, data.displayName.toUpperCase()]
  let letterIndex = 0
  const totalLetters = lines.join("").replace(/\s/g, "").length
  const afterSlam = 0.35 + totalLetters * 0.06 + 0.4
  const ticker = data.copy.reveal.ticker.map((t) => `${t} ✦ `).join("")
  const hero = data.media.hero

  return (
    <section aria-labelledby="bd-name" className="relative z-10 flex min-h-[100svh] flex-col items-center pb-10 pt-[max(4.5rem,calc(env(safe-area-inset-top)+3.5rem))] text-center">
      <h1 id="bd-name" className="px-4 font-[family-name:var(--bd-display)] uppercase leading-[0.95]" aria-label={`${lines[0]} ${data.displayName}`}>
        {lines.map((line, li) => (
          <span key={li} className={`block ${li === 0 ? "text-[clamp(2.6rem,13vw,6.5rem)]" : "text-[clamp(3.4rem,17vw,8.5rem)]"}`} aria-hidden="true">
            {line.split(" ").map((word, wi) => (
              <span key={wi} className="inline-block whitespace-nowrap px-[0.12em]">
                {word.split("").map((ch) => {
                  const delay = 0.35 + letterIndex++ * 0.06
                  return (
                    <span key={letterIndex} className={s.slamLetter} style={{ animationDelay: `${delay}s` }}>
                      <span className={s.gold}>{ch}</span>
                    </span>
                  )
                })}
              </span>
            ))}
          </span>
        ))}
      </h1>

      <div className={`mt-6 w-full overflow-hidden border-y border-[#ffd86b]/40 bg-[#ff2e93] py-2 ${s.fadeUp}`} style={{ animationDelay: `${afterSlam}s` }} aria-label={data.copy.reveal.ticker.join(", ")}>
        <div className={`${s.marquee} font-[family-name:var(--bd-display)] text-2xl uppercase tracking-wide text-white`} aria-hidden="true">
          {ticker.repeat(4)}
          {ticker.repeat(4)}
        </div>
      </div>

      {hero ? (
        <div className={`relative mt-8 w-full max-w-[20rem] px-5 ${s.fadeUp}`} style={{ animationDelay: `${afterSlam + 0.2}s` }}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_30px_80px_-20px_rgba(255,46,147,0.55)]">
            <Image src={hero.src} alt={hero.alt} fill sizes="(max-width: 640px) 80vw, 320px" className="object-cover" style={{ objectPosition: hero.objectPosition }} />
            <div className={s.spotlight} aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#1a0612] to-transparent" aria-hidden="true" />
          </div>
        </div>
      ) : null}

      <p className={`mt-8 text-sm uppercase tracking-[0.3em] text-white/50 ${s.fadeUp}`} style={{ animationDelay: `${afterSlam + 0.6}s` }}>
        Scroll down ↓
      </p>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Scene: Rishta List (poster 1 + unrolling scroll)                    */
/* ------------------------------------------------------------------ */

export function RishtaList({ data }: { data: RishtaBirthday }) {
  const { rishtaList } = data.copy
  const [ref, inView] = useInView<HTMLDivElement>(0.4)
  const [shown, setShown] = useState(0)
  const { reduced } = useBirthday()
  const total = rishtaList.items.length + 1

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setShown(total)
      return
    }
    let i = 0
    const id = setInterval(() => {
      i++
      setShown(i)
      if (i < total) playTick()
      else {
        playBoing()
        clearInterval(id)
      }
    }, 550)
    return () => clearInterval(id)
  }, [inView, reduced, total])

  return (
    <section aria-labelledby="list-title" className="relative z-10 px-5 py-16">
      <SectionTitle eyebrow={rishtaList.eyebrow} title={rishtaList.title} id="list-title" />
      <div className="mx-auto mt-8 grid max-w-4xl items-start gap-8 md:grid-cols-2">
        <Poster img={data.media.posters[0]} />
        <div ref={ref} className="relative">
          <div className="h-5 rounded-full bg-gradient-to-b from-[#d9b98a] to-[#a8824f] shadow-md" aria-hidden="true" />
          <div
            className={`${s.paper} -mt-2 overflow-hidden rounded-b-xl px-6 pb-6 pt-6 shadow-2xl transition-[clip-path] duration-500 ease-out`}
            style={{ clipPath: `inset(0 0 ${reduced ? 0 : 100 - Math.max(12, (shown / total) * 100)}% 0)` }}
          >
            <p className="font-[family-name:var(--bd-hand)] text-3xl font-bold">Rishta List – Ek Se Ek!</p>
            <ul className="mt-4 space-y-3">
              {rishtaList.items.map((item, i) => (
                <li key={item} className={`text-lg font-semibold ${i < shown ? s.lineIn : "opacity-0"}`}>
                  {item}
                </li>
              ))}
            </ul>
            <p
              className={`mt-6 inline-block rounded-xl bg-[#c8102e] px-4 py-2 font-[family-name:var(--bd-display)] text-2xl uppercase text-white ${shown >= total ? s.bounceIn : "opacity-0"}`}
            >
              {rishtaList.more}
            </p>
          </div>
          <div className="-mt-1 h-5 rounded-full bg-gradient-to-b from-[#d9b98a] to-[#a8824f] shadow-md" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Scene: Rishta Swipe                                                 */
/* ------------------------------------------------------------------ */

const SWIPE_AT = 100

export function SwipeDeck({ data }: { data: RishtaBirthday }) {
  const { swipe } = data.copy
  const [deck, setDeck] = useState<RishtaCard[]>(swipe.cards)
  const [lefts, setLefts] = useState(0)
  const [refilled, setRefilled] = useState(false)
  const [reaction, setReaction] = useState<string | null>(null)
  const [match, setMatch] = useState<string | null>(null)
  const [drag, setDrag] = useState({ x: 0, active: false })
  const [leaving, setLeaving] = useState<"left" | "right" | null>(null)
  const start = useRef<{ x: number; id: number } | null>(null)
  const { getFx, reduced } = useBirthday()
  const wrapRef = useRef<HTMLDivElement>(null)
  const top = deck[0]

  const finish = useCallback(
    (dir: "left" | "right") => {
      if (!deck.length || leaving) return
      unlockAudio()
      setLeaving(dir)
      vibrate(dir === "right" ? [40, 40, 120] : 60, reduced)
      setTimeout(
        () => {
          const rest = deck.slice(1)
          if (dir === "left") {
            const n = lefts + 1
            setLefts(n)
            const lastLine = swipe.leftReactions.length - 1
            const line = Math.min(n - 1, lastLine)
            setMatch(null)
            if (rest.length === 0 && !refilled) {
              setReaction(swipe.leftReactions[lastLine])
              setRefilled(true)
              setDeck(swipe.cards)
            } else {
              setReaction(rest.length === 0 ? swipe.emptyNote : swipe.leftReactions[line === lastLine ? (n - 1) % lastLine : line])
              setDeck(rest)
            }
            playBoing()
          } else {
            setReaction(null)
            setMatch(`${swipe.rightMatch} (${deck[0].name})`)
            setDeck(rest)
            playShehnai()
            void getFx().then((fx) => {
              if (!fx) return
              const r = wrapRef.current?.getBoundingClientRect()
              const cx = r ? r.left + r.width / 2 : window.innerWidth / 2
              const cy = r ? r.top + r.height / 3 : window.innerHeight / 2
              fx.confettiBurst(cx, cy, 80, 560, GOLD)
              fx.cannon("left", 50, GOLD)
              fx.cannon("right", 50, GOLD)
            })
          }
          setLeaving(null)
          setDrag({ x: 0, active: false })
        },
        reduced ? 0 : 260,
      )
    },
    [deck, leaving, lefts, refilled, swipe, reduced, getFx],
  )

  function onDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (leaving) return
    start.current = { x: e.clientX, id: e.pointerId }
    e.currentTarget.setPointerCapture(e.pointerId)
    setDrag({ x: 0, active: true })
  }
  function onMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (!start.current || start.current.id !== e.pointerId) return
    setDrag({ x: e.clientX - start.current.x, active: true })
  }
  function onUp(e: ReactPointerEvent<HTMLDivElement>) {
    if (!start.current || start.current.id !== e.pointerId) return
    const dx = e.clientX - start.current.x
    start.current = null
    if (dx <= -SWIPE_AT) finish("left")
    else if (dx >= SWIPE_AT) finish("right")
    else setDrag({ x: 0, active: false })
  }

  function restart() {
    setDeck(swipe.cards)
    setLefts(0)
    setRefilled(false)
    setReaction(null)
    setMatch(null)
  }

  const dx = leaving === "left" ? -window.innerWidth : leaving === "right" ? window.innerWidth : drag.x
  const tilt = Math.max(-18, Math.min(18, dx / 14))

  return (
    <section aria-labelledby="swipe-title" className="relative z-10 px-5 py-16">
      <SectionTitle eyebrow={swipe.eyebrow} title={swipe.title} id="swipe-title" />
      <p className="mt-3 text-center text-white/70">{swipe.hint}</p>

      <div ref={wrapRef} className="relative mx-auto mt-8 h-[22rem] w-full max-w-[20rem]" data-no-burst>
        {deck.length ? (
          deck
            .slice(0, 3)
            .reverse()
            .map((card, ri, arr) => {
              const depth = arr.length - 1 - ri
              const isTop = depth === 0
              return (
                <div
                  key={`${card.name}-${deck.length}-${refilled ? 1 : 0}`}
                  className={`${s.card} absolute inset-0 flex flex-col items-center justify-center rounded-[2rem] border-4 border-[#ffd86b] bg-gradient-to-b from-[#fff8e7] to-[#ffe3ef] p-6 text-center text-[#2b1a10] shadow-2xl`}
                  style={{
                    transform: isTop
                      ? `translate3d(${dx}px, 0, 0) rotate(${tilt}deg)`
                      : `translate3d(0, ${depth * 12}px, 0) scale(${1 - depth * 0.05})`,
                    transition: isTop && drag.active && !leaving ? "none" : "transform 0.26s ease-out",
                    zIndex: 10 - depth,
                    cursor: isTop ? "grab" : "default",
                  }}
                  onPointerDown={isTop ? onDown : undefined}
                  onPointerMove={isTop ? onMove : undefined}
                  onPointerUp={isTop ? onUp : undefined}
                  onPointerCancel={isTop ? onUp : undefined}
                  aria-hidden={!isTop}
                >
                  <span className="text-7xl" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <p className="mt-4 font-[family-name:var(--bd-display)] text-3xl uppercase">{card.name}</p>
                  <p className="mt-3 text-base font-medium">{card.bio[0]}</p>
                  <p className="mt-1 text-base font-medium">{card.bio[1]}</p>
                  {isTop && dx < -30 ? <span className="absolute right-5 top-5 rotate-12 rounded-lg border-4 border-[#c8102e] px-2 text-2xl font-black text-[#c8102e]">NAH</span> : null}
                  {isTop && dx > 30 ? <span className="absolute left-5 top-5 -rotate-12 rounded-lg border-4 border-[#1f9d55] px-2 text-2xl font-black text-[#1f9d55]">HAAN</span> : null}
                </div>
              )
            })
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-[2rem] border-2 border-dashed border-white/30 p-6 text-center">
            <span className="text-6xl" aria-hidden="true">
              📋
            </span>
            <button type="button" onClick={restart} className="min-h-[52px] rounded-full bg-white px-6 font-bold text-[#2b1a10] active:scale-95">
              {swipe.restart}
            </button>
          </div>
        )}
      </div>

      {top ? (
        <div className="mx-auto mt-6 flex max-w-[20rem] justify-center gap-8">
          <button
            type="button"
            onClick={() => finish("left")}
            aria-label={`Reject ${top.name}`}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow-lg active:scale-95"
          >
            ❌
          </button>
          <button
            type="button"
            onClick={() => finish("right")}
            aria-label={`Accept ${top.name}`}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow-lg active:scale-95"
          >
            💚
          </button>
        </div>
      ) : null}

      <div className="mx-auto mt-6 min-h-[4.5rem] max-w-sm">
        {reaction ? <AuntySays key={reaction + lefts} data={data} text={reaction} /> : null}
        {match ? (
          <p key={match} className={`text-center font-[family-name:var(--bd-display)] text-3xl uppercase ${s.mubarak}`} role="status">
            <span className={s.gold}>{match}</span>
          </p>
        ) : null}
        {refilled && deck.length === swipe.cards.length && lefts === swipe.leftReactions.length ? (
          <p className="mt-2 text-center text-sm text-white/60">{swipe.refillNote}</p>
        ) : null}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Scene: "Shadi kyun nahi?" excuse machine                            */
/* ------------------------------------------------------------------ */

export function ExcuseMachine({ data }: { data: RishtaBirthday }) {
  const { excuses } = data.copy
  const pairs = excuses.pairs
  const [shown, setShown] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [result, setResult] = useState<number | null>(null)
  const last = useRef<number | null>(null)
  const { reduced } = useBirthday()

  function spin() {
    if (spinning) return
    unlockAudio()
    let target = Math.floor(Math.random() * pairs.length)
    if (target === last.current) target = (target + 1) % pairs.length
    last.current = target
    setResult(null)
    if (reduced) {
      setShown(target)
      setResult(target)
      return
    }
    setSpinning(true)
    playReel(1.8)
    let i = shown
    let gap = 60
    let elapsed = 0
    const step = () => {
      i = (i + 1) % pairs.length
      setShown(i)
      elapsed += gap
      gap *= 1.12
      if (elapsed < 1700 || i !== target) setTimeout(step, gap)
      else {
        setSpinning(false)
        setResult(target)
        playBoing()
      }
    }
    setTimeout(step, gap)
  }

  return (
    <section aria-labelledby="excuse-title" className="relative z-10 px-5 py-16">
      <SectionTitle eyebrow={excuses.eyebrow} title={excuses.title} id="excuse-title" />
      <div className="mx-auto mt-8 max-w-sm rounded-[2rem] border-4 border-[#ffd86b] bg-gradient-to-b from-[#7a0f3a] to-[#3d0620] p-5 shadow-[0_0_60px_rgba(255,216,107,0.25)]">
        <div className="flex h-24 items-center justify-center overflow-hidden rounded-2xl bg-white px-4 text-center shadow-inner" aria-live="off">
          <p key={shown} className={`text-xl font-bold text-[#2b1a10] ${spinning ? s.lineIn : ""}`}>
            “{pairs[shown].excuse}”
          </p>
        </div>
        <button
          type="button"
          onClick={spin}
          disabled={spinning}
          className="mt-5 min-h-[56px] w-full rounded-full bg-gradient-to-r from-[#ff2e93] to-[#ff9933] text-lg font-bold text-white shadow-lg active:scale-[0.98] disabled:opacity-70"
        >
          {spinning ? "🎰 …" : excuses.button}
        </button>
      </div>
      <div className="mx-auto mt-6 min-h-[5rem] max-w-sm">
        {result !== null ? <AuntySays key={result + String(last.current)} data={data} text={pairs[result].comeback} /> : null}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Scene: Aakhri Warning Notice (poster 2 + stamp)                     */
/* ------------------------------------------------------------------ */

export function WarningNotice({ data }: { data: RishtaBirthday }) {
  const { notice } = data.copy
  const [ref, inView] = useInView<HTMLDivElement>(0.55)
  const [stamped, setStamped] = useState(false)
  const [shake, setShake] = useState(false)
  const { reduced } = useBirthday()

  useEffect(() => {
    if (!inView || stamped) return
    const t = setTimeout(() => {
      setStamped(true)
      playStamp()
      vibrate(150, reduced)
      if (!reduced) setTimeout(() => setShake(true), 380)
    }, 500)
    return () => clearTimeout(t)
  }, [inView, stamped, reduced])

  return (
    <section aria-labelledby="notice-title" className="relative z-10 px-5 py-16">
      <SectionTitle eyebrow={notice.eyebrow} title={notice.title} id="notice-title" />
      <div
        ref={ref}
        className={`relative mx-auto mt-8 max-w-[26rem] rounded-xl bg-[#f6ead2] p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ${shake ? s.shakeNo : ""}`}
        onAnimationEnd={() => setShake(false)}
      >
        <Poster img={data.media.posters[1]} />
        {stamped ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <span
              className={`rounded-xl border-[6px] border-[#c8102e] bg-[#fff]/10 px-4 py-2 text-center font-[family-name:var(--bd-display)] text-[clamp(1.6rem,8vw,2.6rem)] uppercase leading-tight text-[#c8102e] mix-blend-multiply ${s.bigStamp}`}
            >
              {notice.stamp}
            </span>
          </div>
        ) : null}
        <p className="sr-only" role="status">
          {stamped ? `Stamped: ${notice.stamp}` : ""}
        </p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Scene: Rishta Biodata (poster 3 + typed card)                       */
/* ------------------------------------------------------------------ */

export function Biodata({ data }: { data: RishtaBirthday }) {
  const { biodata } = data.copy
  const [ref, inView] = useInView<HTMLDivElement>(0.4)
  const totalChars = biodata.fields.reduce((n, f) => n + f.value.length, 0)
  const [typed, setTyped] = useState(0)
  const [locked, setLocked] = useState(false)
  const { reduced, toast } = useBirthday()

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setTyped(totalChars)
      return
    }
    const id = setInterval(() => {
      setTyped((t) => {
        if (t >= totalChars) {
          clearInterval(id)
          return t
        }
        return t + 1
      })
    }, 32)
    return () => clearInterval(id)
  }, [inView, reduced, totalChars])

  let remaining = typed
  return (
    <section aria-labelledby="bio-title" className="relative z-10 px-5 py-16">
      <SectionTitle eyebrow={biodata.eyebrow} title={biodata.title} id="bio-title" />
      <div className="mx-auto mt-8 grid max-w-4xl items-start gap-8 md:grid-cols-2">
        <Poster img={data.media.posters[2]} />
        <div ref={ref} className={`${s.paper} rounded-2xl border-4 border-[#d9a441] p-6 shadow-2xl`}>
          <p className="text-center font-[family-name:var(--bd-display)] text-2xl uppercase tracking-wide text-[#9a6b12]">Biodata</p>
          <dl className="mt-4 space-y-3">
            {biodata.fields.map((f) => {
              const n = Math.max(0, Math.min(f.value.length, remaining))
              remaining -= f.value.length
              const typing = n > 0 && n < f.value.length
              return (
                <div key={f.label} className="flex gap-2 border-b border-[#2b1a10]/10 pb-2">
                  <dt className="w-20 shrink-0 font-bold">{f.label}:</dt>
                  <dd className="min-h-[1.5rem] font-medium" aria-label={f.value}>
                    <span aria-hidden="true">{f.value.slice(0, n)}</span>
                    {typing ? <span className={s.caret} aria-hidden="true">|</span> : null}
                  </dd>
                </div>
              )
            })}
          </dl>
          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                unlockAudio()
                playBoing()
                setLocked(true)
                toast(biodata.locked)
              }}
              className="min-h-[48px] rounded-full bg-[#2b1a10] px-5 font-bold text-white active:scale-95"
            >
              {biodata.edit}
            </button>
            {locked ? <span className={`font-bold text-[#c8102e] ${s.bubble}`}>{biodata.locked}</span> : null}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Finale: Shadi Agreement (signature pad) + polaroids                 */
/* ------------------------------------------------------------------ */

function SignaturePad({ onInk, clearKey }: { onInk: (has: boolean) => void; clearKey: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const lastPt = useRef<{ x: number; y: number } | null>(null)

  const setup = useCallback(() => {
    const c = canvasRef.current
    if (!c) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const r = c.getBoundingClientRect()
    c.width = Math.floor(r.width * dpr)
    c.height = Math.floor(r.height * dpr)
    const ctx = c.getContext("2d")
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.lineWidth = 3
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    ctx.strokeStyle = "#1b2a6b"
    onInk(false)
  }, [onInk])

  useEffect(() => {
    setup()
  }, [setup, clearKey])

  function pt(e: ReactPointerEvent<HTMLCanvasElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  return (
    <canvas
      ref={canvasRef}
      className="h-40 w-full touch-none rounded-xl border-2 border-dashed border-[#2b1a10]/30 bg-white/70"
      aria-label="Signature pad"
      data-no-burst
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        drawing.current = true
        lastPt.current = pt(e)
        const ctx = e.currentTarget.getContext("2d")
        const p = lastPt.current
        if (ctx && p) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, 1.4, 0, Math.PI * 2)
          ctx.fillStyle = "#1b2a6b"
          ctx.fill()
        }
        onInk(true)
      }}
      onPointerMove={(e) => {
        if (!drawing.current || !lastPt.current) return
        const ctx = e.currentTarget.getContext("2d")
        const p = pt(e)
        if (ctx) {
          ctx.beginPath()
          ctx.moveTo(lastPt.current.x, lastPt.current.y)
          ctx.lineTo(p.x, p.y)
          ctx.stroke()
        }
        lastPt.current = p
      }}
      onPointerUp={() => {
        drawing.current = false
        lastPt.current = null
      }}
      onPointerCancel={() => {
        drawing.current = false
        lastPt.current = null
      }}
    />
  )
}

const TILTS = [-4, 3, -2, 4]

export function Polaroids({ data }: { data: RishtaBirthday }) {
  const photos = data.media.polaroids
  if (!photos.length) return null
  return (
    <section aria-labelledby="polaroids-title" className="relative z-10 px-5 py-12">
      <h2 id="polaroids-title" className="text-center font-[family-name:var(--bd-hand)] text-4xl font-bold text-white">
        {data.copy.polaroidsTitle}
      </h2>
      <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-5 md:grid-cols-4">
        {photos.map((p, i) => (
          <figure key={p.src} className="rounded-sm bg-white p-2 pb-3 shadow-2xl" style={{ transform: `rotate(${TILTS[i % TILTS.length]}deg)` }}>
            <div className="relative aspect-square overflow-hidden bg-neutral-200">
              <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 45vw, 180px" className="object-cover" style={{ objectPosition: p.objectPosition }} />
            </div>
            {p.caption ? <figcaption className="mt-2 text-center font-[family-name:var(--bd-hand)] text-lg leading-tight text-[#2b1a10]">{p.caption}</figcaption> : null}
          </figure>
        ))}
      </div>
    </section>
  )
}

export function Agreement({ data }: { data: RishtaBirthday }) {
  const { agreement } = data.copy
  const [hasInk, setHasInk] = useState(false)
  const [clearKey, setClearKey] = useState(0)
  const [signed, setSigned] = useState(false)
  const [shareUrl, setShareUrl] = useState("")
  const docRef = useRef<HTMLDivElement>(null)
  const { getFx, reduced } = useBirthday()
  const onInk = useCallback((has: boolean) => setHasInk(has), [])

  useEffect(() => {
    const pageUrl = `${window.location.origin}${window.location.pathname}`
    setShareUrl(`https://wa.me/?text=${encodeURIComponent(`${data.share.whatsappText} ${pageUrl}`)}`)
  }, [data.share.whatsappText])

  function sign() {
    if (!hasInk || signed) return
    unlockAudio()
    setSigned(true)
    playStamp()
    vibrate([60, 40, 160], reduced)
    setTimeout(playShehnai, 500)
    void getFx().then((fx) => {
      if (!fx) return
      const r = docRef.current?.getBoundingClientRect()
      const cx = r ? r.left + r.width / 2 : window.innerWidth / 2
      const cy = r ? r.top + r.height / 2 : window.innerHeight / 2
      fx.confettiBurst(cx, cy, 80, 560, GOLD)
      fx.cannon("left", 70)
      fx.cannon("right", 70)
      for (let i = 0; i < 6; i++) setTimeout(() => fx.firework(), 300 + i * 380)
    })
  }

  return (
    <section aria-labelledby="agreement-title" className="relative z-10 px-5 py-16">
      <SectionTitle eyebrow={agreement.eyebrow} title={agreement.title} id="agreement-title" />
      <div ref={docRef} className={`${s.paper} relative mx-auto mt-8 max-w-md rounded-2xl border-4 border-[#d9a441] p-6 shadow-2xl`}>
        <p className="text-center font-[family-name:var(--bd-display)] text-xl uppercase tracking-widest text-[#9a6b12]">Iqrarnama</p>
        <p className="mt-4 text-lg font-semibold leading-relaxed">{agreement.text}</p>
        <p className="mt-6 text-sm font-semibold text-[#2b1a10]/70">{agreement.signHint}</p>
        <div className="mt-2">
          <SignaturePad onInk={onInk} clearKey={clearKey} />
        </div>
        {!signed ? (
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => setClearKey((k) => k + 1)} className="min-h-[48px] rounded-full border-2 border-[#2b1a10]/30 px-5 font-semibold active:scale-95">
              {agreement.clear}
            </button>
            <button
              type="button"
              onClick={sign}
              disabled={!hasInk}
              className="min-h-[48px] flex-1 rounded-full bg-[#1f9d55] px-5 font-bold text-white shadow-lg active:scale-95 disabled:opacity-40"
            >
              {agreement.sign}
            </button>
          </div>
        ) : null}
        {signed ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <span className={`rounded-xl border-[5px] border-[#1f9d55] px-3 py-2 text-center font-[family-name:var(--bd-display)] text-[clamp(1.3rem,6vw,1.9rem)] uppercase leading-tight text-[#1f9d55] ${s.bigStamp}`}>
              {agreement.approved}
            </span>
          </div>
        ) : null}
      </div>

      {signed ? (
        <div className={`mx-auto mt-10 flex max-w-md flex-col items-center gap-6 text-center ${s.fadeUp}`} role="status">
          <a
            href={shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 text-lg font-bold text-white shadow-[0_10px_30px_rgba(37,211,102,0.4)] active:scale-[0.98]"
          >
            <span aria-hidden="true">💬</span> {agreement.share}
          </a>
          <p className="font-[family-name:var(--bd-display)] text-[clamp(1.8rem,8vw,3rem)] uppercase leading-tight">
            <span className={s.gold}>{agreement.final}</span>
          </p>
        </div>
      ) : null}
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Poster gallery + lightbox + download                                */
/* ------------------------------------------------------------------ */

export function Gallery({ data }: { data: RishtaBirthday }) {
  const { gallery } = data.copy
  const posters = data.media.posters
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null)
    }
    window.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <section aria-labelledby="gallery-title" className="relative z-10 px-5 pb-24 pt-16">
      <SectionTitle eyebrow={gallery.eyebrow} title={gallery.title} id="gallery-title" />
      <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
        {posters.map((p, i) => (
          <div key={p.src} className="rounded-2xl border border-white/15 bg-white/[0.06] p-3 backdrop-blur">
            <button type="button" onClick={() => setOpen(i)} className="block w-full overflow-hidden rounded-xl" aria-label={`Open ${p.title} full screen`}>
              <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 640px) 90vw, 300px" className="h-auto w-full" />
            </button>
            <div className="mt-3 flex items-center justify-between gap-2">
              <p className="font-semibold">{p.title}</p>
              <a href={p.download} download={p.downloadName} className="flex min-h-[44px] items-center rounded-full bg-white px-4 text-sm font-bold text-[#2b1a10] active:scale-95">
                ⬇ {gallery.download}
              </a>
            </div>
          </div>
        ))}
      </div>

      {open !== null ? (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={posters[open].title}
          onClick={() => setOpen(null)}
          data-no-burst
        >
          <div className="relative h-[80svh] w-full max-w-xl">
            <Image src={posters[open].src} alt={posters[open].alt} fill sizes="100vw" className="object-contain" />
          </div>
          <div className="mt-4 flex gap-3" onClick={(e) => e.stopPropagation()}>
            <a href={posters[open].download} download={posters[open].downloadName} className="flex min-h-[48px] items-center rounded-full bg-white px-5 font-bold text-[#2b1a10]">
              ⬇ {gallery.download}
            </a>
            <button type="button" onClick={() => setOpen(null)} className="min-h-[48px] rounded-full border border-white/40 px-5 font-semibold text-white">
              Close ✕
            </button>
          </div>
        </div>
      ) : null}
    </section>
  )
}
