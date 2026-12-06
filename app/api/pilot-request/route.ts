import { NextResponse } from "next/server"
import { Resend } from "resend"
import {
  hvacPilotSubmissionSchema,
  pilotSubmissionSchema,
  windowsPilotSubmissionSchema,
  type HvacPilotSubmission,
  type PilotSubmission,
  type WindowsPilotSubmission,
} from "@/lib/pilot-request"
import { siteConfig } from "@/lib/site-config"

// Same sender as the existing /api/contact and /api/stripe-intent routes (verified domain).
const FROM = "RapidNexTech <notifications@rapidnextech.com>"
const DEFAULT_CONFIRMATION_REPLY_TO = "contact@rapidnextech.com"
const MIN_FILL_MS = 3000

/* ------------------------------------------------------------------ */
/* Best-effort per-IP rate limit (in-memory, per server instance)      */
/* ------------------------------------------------------------------ */
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 10 * 60 * 1000
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key)
    }
  }
  return recent.length > RATE_LIMIT
}

function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown"
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function formatIn(date: Date, timeZone: string) {
  // Explicit parts: dateStyle/timeStyle can't be combined with timeZoneName (throws a TypeError).
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date)
}

const fallbackError = "We couldn't send your request right now."

function logError(stage: string, error: unknown) {
  // Never log submission contents (names, emails, phones, messages).
  const e = error as { name?: string; statusCode?: number } | undefined
  console.error(`[pilot-request] ${stage}`, { name: e?.name ?? "unknown", statusCode: e?.statusCode })
}

function buildNotification(data: PilotSubmission, submittedAt: Date) {
  const rows: [string, string][] = [
    ["Vertical", "Dental"],
    ["Practice name", data.practiceName],
    ["Owner / decision-maker", data.ownerName],
    ["Email", data.email],
    ["Phone", data.phone],
    ["City / state", data.cityState],
    ["After-hours calls per week", data.callsPerWeek ?? "—"],
    ["Phone system", data.phoneSystem ?? "—"],
    ["Practice management software", data.practiceSoftware ?? "—"],
    ["When should the AI answer?", data.answerWhen ?? "—"],
    ["Plan interest", data.planInterest ?? "—"],
    ["Message", data.message || "—"],
    ["Consent", data.consent ? "Yes" : "No"],
    ["Submitted (US Eastern)", formatIn(submittedAt, "America/New_York")],
    ["Submitted (Pakistan)", formatIn(submittedAt, "Asia/Karachi")],
    ["Page URL", data.pageUrl || "—"],
  ]
  for (const [key, value] of Object.entries(data.utm || {})) {
    if (value) rows.push([key, value])
  }

  const subject = `New dental pilot request: ${data.practiceName} (${data.cityState})`
  return renderNotification(subject, "New dental pilot request", "practice", rows)
}

function buildHvacNotification(data: HvacPilotSubmission, submittedAt: Date) {
  // The form sends name, company, phone, email (+ the plan when picked on a pricing card). Optional
  // fields only appear in the email when a value was sent.
  const optional: [string, string | undefined][] = [
    ["Service area city / state", data.cityState],
    ["Trucks / techs", data.trucks],
    ["Missed calls per week", data.callsPerWeek],
    ["Phone system", data.phoneSystem],
    ["Field service software", data.fieldSoftware],
    ["When should the AI answer?", data.answerWhen],
    ["Message", data.message || undefined],
  ]
  const rows: [string, string][] = [
    ["Vertical", "HVAC"],
    ["Name", data.ownerName],
    ["Company", data.companyName],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Plan interest", data.planInterest ?? "—"],
    ...optional.filter((r): r is [string, string] => Boolean(r[1])),
    ["Consent", data.consent ? "Yes" : "No"],
    ["Submitted (US Eastern)", formatIn(submittedAt, "America/New_York")],
    ["Submitted (Pakistan)", formatIn(submittedAt, "Asia/Karachi")],
    ["Page URL", data.pageUrl || "—"],
  ]
  for (const [key, value] of Object.entries(data.utm || {})) {
    if (value) rows.push([key, value])
  }
  const subject = `[HVAC pilot] ${data.companyName}${data.cityState ? ` (${data.cityState})` : ""}`
  return renderNotification(subject, "New HVAC pilot request", "company", rows)
}

function buildWindowsNotification(data: WindowsPilotSubmission, submittedAt: Date) {
  const rows: [string, string][] = [
    ["Vertical", "Windows & doors"],
    ["Company name", data.companyName],
    ["Owner / decision-maker", data.ownerName],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Service area city / state", data.cityState],
    ["Install crews", data.crews ?? "—"],
    ["Main type of work", data.projectFocus ?? "—"],
    ["Missed calls per week", data.callsPerWeek ?? "—"],
    ["Phone system", data.phoneSystem ?? "—"],
    ["When should the AI answer?", data.answerWhen ?? "—"],
    ["Message", data.message || "—"],
    ["Consent", data.consent ? "Yes" : "No"],
    ["Submitted (US Eastern)", formatIn(submittedAt, "America/New_York")],
    ["Submitted (Pakistan)", formatIn(submittedAt, "Asia/Karachi")],
    ["Page URL", data.pageUrl || "—"],
  ]
  for (const [key, value] of Object.entries(data.utm || {})) {
    if (value) rows.push([key, value])
  }
  const subject = `[Windows pilot] ${data.companyName} (${data.cityState})`
  return renderNotification(subject, "New window & door company pilot request", "company", rows)
}

function renderNotification(subject: string, heading: string, who: string, rows: [string, string][]) {
  const html = `<!doctype html><html><body style="font-family:Arial,Helvetica,sans-serif;color:#111827">
<h2 style="margin:0 0 12px">${heading}</h2>
<table cellpadding="8" cellspacing="0" border="0" style="border-collapse:collapse;max-width:640px;width:100%">
${rows
  .map(
    ([k, v], i) =>
      `<tr style="background:${i % 2 ? "#ffffff" : "#f3f4f6"}"><td style="font-weight:bold;vertical-align:top;width:40%">${escapeHtml(
        k,
      )}</td><td style="vertical-align:top;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="color:#6b7280;font-size:12px">Reply to this email to respond directly to the ${who}.</p>
</body></html>`

  const text = [heading, "", ...rows.map(([k, v]) => `${k}: ${v}`), "", `Reply to this email to respond directly to the ${who}.`].join("\n")

  return { subject, html, text }
}

function buildConfirmation(data: { ownerName: string; name: string; offer: string }) {
  const phone = siteConfig.publicPhone.display
  const subject = `We received your pilot request for ${data.name}`
  const text = [
    `Thanks, ${data.ownerName}.`,
    "",
    `We received your pilot request for ${data.name}. We'll email you ${siteConfig.copy.pilotResponseTime} to schedule your 30-min onboarding call.`,
    "",
    `Questions? Reply to this email or call ${phone}.`,
    "",
    `RapidNexTech · ${data.offer}`,
  ].join("\n")
  const html = `<!doctype html><html><body style="font-family:Arial,Helvetica,sans-serif;color:#111827;line-height:1.6">
<div style="max-width:560px">
<p style="font-size:18px;font-weight:bold;color:#1d4ed8;margin:0 0 16px">RapidNexTech</p>
<p>Thanks, ${escapeHtml(data.ownerName)}.</p>
<p>We received your pilot request for <strong>${escapeHtml(data.name)}</strong>. We'll email you ${escapeHtml(
    siteConfig.copy.pilotResponseTime,
  )} to schedule your 30-min onboarding call.</p>
<p>Questions? Reply to this email or call <a href="tel:${siteConfig.publicPhone.e164}">${escapeHtml(phone)}</a>.</p>
<p style="color:#6b7280;font-size:13px;margin-top:24px">RapidNexTech · ${escapeHtml(data.offer)}</p>
</div></body></html>`
  return { subject, html, text }
}

/* ------------------------------------------------------------------ */
/* Handler                                                             */
/* ------------------------------------------------------------------ */
export async function POST(req: Request) {
  try {
    if (rateLimited(clientIp(req))) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again in a few minutes." },
        { status: 429 },
      )
    }

    let body: unknown
    try {
      body = await req.json()
    } catch {
      return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 })
    }

    // HVAC sends vertical: "hvac", window & door companies vertical: "windows"; anything else is a dental
    // submission, as before.
    const sentVertical = typeof body === "object" && body !== null ? (body as { vertical?: unknown }).vertical : undefined
    const isHvac = sentVertical === "hvac"
    const isWindows = sentVertical === "windows"
    const parsed = isHvac
      ? hvacPilotSubmissionSchema.safeParse(body)
      : isWindows
        ? windowsPilotSubmissionSchema.safeParse(body)
        : pilotSubmissionSchema.safeParse(body)
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as string
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message
      }
      return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, { status: 400 })
    }
    const data = parsed.data

    // Spam checks: honeypot filled, or submitted faster than a human could. Pretend success.
    const tooFast = typeof data.startedAt === "number" && Date.now() - data.startedAt < MIN_FILL_MS
    if (data.website || tooFast) {
      return NextResponse.json({ ok: true })
    }

    /* -------------------------------------------------------------- */
    /* EXTENSION POINT: persist the request to Supabase here.          */
    /* e.g. insert `data` (minus honeypot/startedAt) into a            */
    /* `pilot_requests` table before sending emails. Not implemented   */
    /* yet: submissions are delivered by email only.                   */
    /* -------------------------------------------------------------- */

    const apiKey = process.env.RESEND_API_KEY
    const notifyTo = process.env.LEAD_NOTIFY_EMAIL
    if (!apiKey || !notifyTo) {
      logError("email not configured", { name: !apiKey ? "MissingResendApiKey" : "MissingLeadNotifyEmail" })
      return NextResponse.json({ ok: false, error: fallbackError }, { status: 503 })
    }

    const resend = new Resend(apiKey)
    const submittedAt = new Date()

    const notification = isHvac
      ? buildHvacNotification(data as HvacPilotSubmission, submittedAt)
      : isWindows
        ? buildWindowsNotification(data as WindowsPilotSubmission, submittedAt)
        : buildNotification(data as PilotSubmission, submittedAt)
    const sent = await resend.emails.send({
      from: FROM,
      to: [notifyTo],
      replyTo: data.email,
      subject: notification.subject,
      html: notification.html,
      text: notification.text,
    })
    if (sent.error) {
      logError("notification send failed", sent.error)
      return NextResponse.json({ ok: false, error: fallbackError }, { status: 502 })
    }

    // Confirmation to the practice: only after the notification succeeded. A failure here
    // doesn't fail the request, because the lead has already been delivered.
    try {
      const confirmation = isHvac
        ? buildConfirmation({
            ownerName: data.ownerName,
            name: (data as HvacPilotSubmission).companyName,
            offer: "AI receptionist for HVAC companies",
          })
        : isWindows
          ? buildConfirmation({
              ownerName: data.ownerName,
              name: (data as WindowsPilotSubmission).companyName,
              offer: "AI receptionist for window & door companies",
            })
          : buildConfirmation({
            ownerName: data.ownerName,
            name: (data as PilotSubmission).practiceName,
            offer: "AI receptionist for dental practices",
          })
      const confirmed = await resend.emails.send({
        from: FROM,
        to: [data.email],
        replyTo: process.env.CONFIRMATION_REPLY_TO || DEFAULT_CONFIRMATION_REPLY_TO,
        subject: confirmation.subject,
        html: confirmation.html,
        text: confirmation.text,
      })
      if (confirmed.error) logError("confirmation send failed", confirmed.error)
    } catch (error) {
      logError("confirmation send threw", error)
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    logError("unexpected error", error)
    return NextResponse.json({ ok: false, error: fallbackError }, { status: 500 })
  }
}
