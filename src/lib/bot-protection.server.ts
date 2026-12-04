import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import dotenv from "dotenv";

let envLoaded = false;
function ensureEnv() {
  if (!envLoaded) {
    dotenv.config();
    envLoaded = true;
  }
}

const CHALLENGE_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const MIN_SUBMIT_TIME_MS = 2000; // Block instant bot submissions (< 2 seconds)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_COOLDOWN_MS = 10 * 1000; // 10 seconds between consecutive submits

const BLOCKED_USER_AGENTS = [
  "curl/",
  "wget/",
  "python-requests",
  "python-urllib",
  "aiohttp",
  "httpx",
  "scrapy",
  "headlesschrome",
  "phantomjs",
  "puppeteer",
  "playwright",
  "selenium",
  "postmanruntime",
  "insomnia",
  "go-http-client",
  "axios/",
  "node-fetch",
  "undici",
  "libwww-perl",
  "java/",
  "okhttp",
  "zgrab",
  "masscan",
  "nikto",
  "sqlmap",
];

// In-memory rate limit and replay nonce stores (cleaned periodically)
const ipSubmissions = new Map<string, number[]>();
const usedNonces = new Map<string, number>();

function getBotSecret(): string {
  ensureEnv();
  return (
    process.env.FORM_BOT_SECRET ||
    process.env.ZOHO_SMTP_PASS ||
    "steamonwheels-default-hmac-key"
  );
}

function cleanupStores(now: number) {
  for (const [nonce, exp] of usedNonces.entries()) {
    if (exp < now) usedNonces.delete(nonce);
  }
  for (const [ip, timestamps] of ipSubmissions.entries()) {
    const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
    if (recent.length === 0) {
      ipSubmissions.delete(ip);
    } else {
      ipSubmissions.set(ip, recent);
    }
  }
}

function signPayload(payloadB64: string): string {
  return createHmac("sha256", getBotSecret())
    .update(payloadB64)
    .digest("base64url");
}

export interface BotChallenge {
  token: string;
  question: string;
}

export function createBotChallenge(): BotChallenge {
  const a = 2 + Math.floor(Math.random() * 8); // 2..9
  const b = 1 + Math.floor(Math.random() * 9); // 1..9
  const now = Date.now();
  const payload = {
    ans: a + b,
    iat: now,
    exp: now + CHALLENGE_TTL_MS,
    nonce: randomBytes(12).toString("hex"),
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = signPayload(payloadB64);

  return {
    token: `${payloadB64}.${sig}`,
    question: `What is ${a} + ${b}?`,
  };
}

export function getClientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  const host = request.headers.get("host");

  if (!origin && !referer) {
    // Allow when neither header is sent by privacy-strict browsers only if UA looks like a browser
    return true;
  }

  const checkUrl = origin || referer || "";
  try {
    const parsed = new URL(checkUrl);
    if (host && parsed.host === host) return true;
    const hostname = parsed.hostname.toLowerCase();
    return (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "steamonwheelsnc.com" ||
      hostname === "www.steamonwheelsnc.com" ||
      hostname.endsWith(".vercel.app")
    );
  } catch {
    return false;
  }
}

export interface BotCheckResult {
  ok: boolean;
  status: number;
  error?: string;
}

export function verifyBotSubmission(
  request: Request,
  body: Record<string, unknown>,
): BotCheckResult {
  const now = Date.now();
  cleanupStores(now);

  // 1. User-Agent check
  const ua = (request.headers.get("user-agent") || "").trim().toLowerCase();
  if (!ua || ua.length < 10) {
    return {
      ok: false,
      status: 403,
      error: "Automated requests are not permitted.",
    };
  }
  if (BLOCKED_USER_AGENTS.some((sig) => ua.includes(sig))) {
    return {
      ok: false,
      status: 403,
      error: "Automated bot traffic has been blocked.",
    };
  }

  // 2. Origin / Referer check
  if (!isAllowedOrigin(request)) {
    return {
      ok: false,
      status: 403,
      error: "Cross-origin form submission blocked.",
    };
  }

  // 3. Honeypot traps (bots auto-fill hidden fields like website / _gotcha / company_url)
  const honeypotValues = [body.website, body._gotcha, body.company_url];
  if (
    honeypotValues.some(
      (val) => typeof val === "string" && val.trim().length > 0,
    )
  ) {
    return {
      ok: false,
      status: 400,
      error: "Spam submission detected and blocked.",
    };
  }

  // 4. IP Rate Limiting
  const ip = getClientIp(request);
  const history = ipSubmissions.get(ip) || [];
  const recent = history.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  const lastSubmit = recent[recent.length - 1];
  if (lastSubmit && now - lastSubmit < RATE_LIMIT_COOLDOWN_MS) {
    return {
      ok: false,
      status: 429,
      error: "Please wait a few seconds before submitting another request.",
    };
  }
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      ok: false,
      status: 429,
      error: "Too many submissions from your connection. Please call (704) 516-9509 or try again later.",
    };
  }

  // 5. Signed Challenge Token + Timing + Replay Check
  const token = typeof body.botToken === "string" ? body.botToken.trim() : "";
  const answerRaw =
    typeof body.botAnswer === "string" || typeof body.botAnswer === "number"
      ? String(body.botAnswer).trim()
      : "";

  if (!token || !token.includes(".")) {
    return {
      ok: false,
      status: 400,
      error: "Security verification token is missing. Please refresh the verification check and try again.",
    };
  }

  const [payloadB64, sig] = token.split(".");
  if (!payloadB64 || !sig) {
    return {
      ok: false,
      status: 400,
      error: "Invalid security verification token.",
    };
  }

  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (
    sigBuf.length !== expectedBuf.length ||
    !timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return {
      ok: false,
      status: 403,
      error: "Security verification signature failed.",
    };
  }

  let parsedPayload: { ans: number; iat: number; exp: number; nonce: string };
  try {
    parsedPayload = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8"),
    );
  } catch {
    return {
      ok: false,
      status: 400,
      error: "Malformed security verification payload.",
    };
  }

  if (now > parsedPayload.exp) {
    return {
      ok: false,
      status: 400,
      error: "Verification challenge expired. Please refresh and submit again.",
    };
  }

  if (now - parsedPayload.iat < MIN_SUBMIT_TIME_MS) {
    return {
      ok: false,
      status: 400,
      error: "Submission rejected as automated (submitted too quickly). Please try again.",
    };
  }

  if (usedNonces.has(parsedPayload.nonce)) {
    return {
      ok: false,
      status: 400,
      error: "This verification check was already used. Please refresh the check to submit again.",
    };
  }

  const parsedAnswer = Number(answerRaw);
  if (!answerRaw || !Number.isFinite(parsedAnswer) || parsedAnswer !== parsedPayload.ans) {
    return {
      ok: false,
      status: 400,
      error: "Incorrect human verification answer. Please solve the quick math check.",
    };
  }

  // 6. Basic field & spam content validation
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const details =
    typeof body.message === "string"
      ? body.message
      : typeof body.description === "string"
        ? body.description
        : typeof body.additionalDetails === "string"
          ? body.additionalDetails
          : "";

  if (!name || name.length < 2 || name.length > 120 || /[\r\n]/.test(name)) {
    return { ok: false, status: 400, error: "Please enter a valid full name." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email || !emailRegex.test(email) || email.length > 160 || /[\r\n]/.test(email)) {
    return { ok: false, status: 400, error: "Please enter a valid email address." };
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    return { ok: false, status: 400, error: "Please enter a valid phone number." };
  }

  if (details.length > 5000) {
    return { ok: false, status: 400, error: "Message is too long (max 5000 characters)." };
  }

  const urlMatches = details.match(/(https?:\/\/|www\.)/gi) || [];
  if (urlMatches.length > 2) {
    return {
      ok: false,
      status: 400,
      error: "Links are restricted in inquiry messages to block spam.",
    };
  }

  // Mark nonce as used and record IP timestamp only after passing all checks
  usedNonces.set(parsedPayload.nonce, parsedPayload.exp);
  recent.push(now);
  ipSubmissions.set(ip, recent);

  return { ok: true, status: 200 };
}
