import { useCallback, useEffect, useState } from "react";
import { RefreshCw, ShieldCheck } from "lucide-react";

export interface BotProtectionState {
  honeypot: string;
  setHoneypot: (val: string) => void;
  botToken: string;
  botQuestion: string;
  botAnswer: string;
  setBotAnswer: (val: string) => void;
  challengeLoading: boolean;
  refreshChallenge: () => Promise<void>;
}

export function useBotProtection(): BotProtectionState {
  const [honeypot, setHoneypot] = useState("");
  const [botToken, setBotToken] = useState("");
  const [botQuestion, setBotQuestion] = useState("");
  const [botAnswer, setBotAnswer] = useState("");
  const [challengeLoading, setChallengeLoading] = useState(true);

  const refreshChallenge = useCallback(async () => {
    setChallengeLoading(true);
    setBotAnswer("");
    try {
      const res = await fetch("/api/bot-challenge", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { token: string; question: string };
        setBotToken(data.token);
        setBotQuestion(data.question);
      }
    } catch (err) {
      console.error("Failed to load bot verification challenge:", err);
    } finally {
      setChallengeLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshChallenge();
  }, [refreshChallenge]);

  return {
    honeypot,
    setHoneypot,
    botToken,
    botQuestion,
    botAnswer,
    setBotAnswer,
    challengeLoading,
    refreshChallenge,
  };
}

export async function submitContactForm(
  payload: Record<string, unknown>,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      error?: string;
    };

    if (!res.ok || !data.ok) {
      return {
        ok: false,
        error:
          data.error ||
          "Unable to send your request right now. Please try again or call (704) 516-9509.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        "Network error while sending your request. Please check your connection or call (704) 516-9509.",
    };
  }
}

export function BotProtectionFields({
  state,
}: {
  state: BotProtectionState;
}) {
  return (
    <>
      {/* Hidden Honeypot Field — traps automated spam bots */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
          overflow: "hidden",
          opacity: 0,
          pointerEvents: "none",
        }}
      >
        <label htmlFor="website_url_trap">Website</label>
        <input
          id="website_url_trap"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={state.honeypot}
          onChange={(e) => state.setHoneypot(e.target.value)}
        />
      </div>

      {/* Interactive Human Verification Check */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-3.5 sm:p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0ea5e9]/10 text-[#0ea5e9]">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                Bot Protection Verification
              </span>
              <span className="text-xs sm:text-sm font-bold text-slate-800">
                {state.challengeLoading
                  ? "Loading security check..."
                  : state.botQuestion || "Security check unavailable"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              required
              aria-label="Bot protection answer"
              placeholder="Answer"
              value={state.botAnswer}
              onChange={(e) => state.setBotAnswer(e.target.value)}
              className="w-24 rounded-lg border border-slate-300 bg-white px-3 py-2 text-center text-xs sm:text-sm font-bold text-slate-900 focus:border-[#0ea5e9] focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/20"
            />
            <button
              type="button"
              onClick={() => void state.refreshChallenge()}
              title="Get a new verification question"
              aria-label="Refresh verification question"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:border-[#0ea5e9] hover:text-[#0ea5e9] transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${state.challengeLoading ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
