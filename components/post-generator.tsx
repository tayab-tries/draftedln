"use client";

import { useEffect, useMemo, useState } from "react";
import { SignIn, useUser } from "@clerk/nextjs";
import { Clipboard, Crown, Loader2, LockKeyhole, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "Professional" | "Casual" | "Punchy";

type Usage = {
  generationCount: number;
  generationsRemaining: number;
  limit: number;
};

const tones: Tone[] = ["Professional", "Casual", "Punchy"];
const PADDLE_CHECKOUT_URL = "[PADDLE_CHECKOUT_URL]";

export default function PostGenerator() {
  const { isLoaded, isSignedIn, user } = useUser();
  const [input, setInput] = useState("");
  const [tone, setTone] = useState<Tone>("Professional");
  const [output, setOutput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [upgradeMessage, setUpgradeMessage] = useState("");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [usage, setUsage] = useState<Usage | null>(null);

  const characterCount = useMemo(() => output.length, [output]);

  useEffect(() => {
    if (!isLoaded) return;

    if (isSignedIn) {
      setShowAuthModal(false);
      void refreshUsage();
    } else {
      setUsage(null);
    }
  }, [isLoaded, isSignedIn]);

  async function refreshUsage() {
    try {
      const response = await fetch("/api/usage", { method: "GET" });
      const data = await response.json();

      if (!response.ok) return;

      setUsage(data);
      setUpgradeMessage(data.generationCount >= data.limit ? "You've used your 3 free generations. Upgrade to Pro for unlimited posts." : "");
    } catch {
      // Usage is non-critical. Generation will still validate on the server.
    }
  }

  async function handleGenerate() {
    if (!input.trim()) {
      setError("Drop in a rough thought first.");
      return;
    }

    if (!isLoaded) return;

    if (!isSignedIn) {
      setShowAuthModal(true);
      return;
    }

    setIsGenerating(true);
    setError("");
    setUpgradeMessage("");
    setOutput("");
    setCopied(false);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input, tone }),
      });

      const data = await response.json();

      if (response.status === 401) {
        setShowAuthModal(true);
        return;
      }

      if (response.status === 403) {
        setUpgradeMessage(data.message || "You've used your 3 free generations. Upgrade to Pro for unlimited posts.");
        setUsage({
          generationCount: data.generationCount ?? 3,
          generationsRemaining: data.generationsRemaining ?? 0,
          limit: 3,
        });
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setOutput(data.post);
      setUsage({
        generationCount: data.generationCount,
        generationsRemaining: data.generationsRemaining,
        limit: 3,
      });
      setUpgradeMessage(data.generationsRemaining === 0 ? "You've used your 3 free generations. Upgrade to Pro for unlimited posts." : "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate post.");
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleCopy() {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section id="tool" className="mx-auto max-w-6xl px-6 pb-24 pt-10 sm:pb-32">
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-6 backdrop-blur-md">
          <div className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/10 bg-[#101010] p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setShowAuthModal(false)}
              className="absolute right-5 top-5 rounded-full border border-white/10 px-3 py-1 text-xs text-white/55 transition hover:bg-white/10 hover:text-white"
            >
              Close
            </button>

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-400">
              <LockKeyhole className="h-5 w-5" />
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-white">Your post is one step away</h3>
            <p className="mt-2 text-sm leading-6 text-white/60">Sign in with Google to generate your first post.</p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-2">
              <SignIn routing="hash"
                appearance={{
                  elements: {
                    rootBox: "w-full",
                    card: "w-full bg-transparent shadow-none border-0",
                    headerTitle: "text-white",
                    headerSubtitle: "text-white/50",
                    socialButtonsBlockButton: "bg-blue-600 text-white border-0 hover:bg-blue-500",
                    formButtonPrimary: "bg-blue-600 hover:bg-blue-500",
                    formFieldInput: "bg-black/50 text-white border-white/10",
                    footerActionText: "text-white/50",
                    footerActionLink: "text-blue-400",
                  },
                }}
              />
            </div>
          </div>
        </div>
      )}

      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
          <Sparkles className="h-4 w-4 text-blue-400" />
          Your post draft room
        </div>
        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Turn the messy thought into the post.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-white/60">
          Paste the idea. Pick the tone. Get a LinkedIn-ready draft with clean pacing, whitespace, and a real human voice.
        </p>
        {isSignedIn && (
          <p className="mt-4 text-sm text-white/45">
            Signed in as <span className="text-white/70">{user?.primaryEmailAddress?.emailAddress || "DraftedIn user"}</span>
            {usage ? ` · ${usage.generationsRemaining} free generations left` : ""}
          </p>
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-5 shadow-2xl backdrop-blur">
          <label className="mb-3 block text-sm font-medium text-white/80">Rough input</label>
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="e.g. just closed my first client, was terrifying but worth it"
            className="min-h-[290px] w-full resize-none rounded-2xl border border-white/10 bg-black/40 p-4 text-base text-white outline-none ring-0 transition placeholder:text-white/25 focus:border-blue-500/70 focus:shadow-glow"
          />

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {tones.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTone(item)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition",
                    tone === item
                      ? "border-blue-500 bg-blue-600 text-white shadow-glow"
                      : "border-white/10 bg-white/5 text-white/60 hover:border-white/20 hover:text-white"
                  )}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating || !isLoaded}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {isGenerating ? "Generating..." : "Generate post"}
            </button>
          </div>

          {upgradeMessage && (
            <div className="mt-5 rounded-2xl border border-blue-500/25 bg-blue-600/10 p-4">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-blue-300">
                  <Crown className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-white">{upgradeMessage}</p>
                  <a
                    href={PADDLE_CHECKOUT_URL}
                    className="mt-3 inline-flex rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
                  >
                    Upgrade to Pro
                  </a>
                </div>
              </div>
            </div>
          )}

          {error && <p className="mt-4 text-sm text-red-300">{error}</p>}
        </div>

        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.025] p-5 shadow-2xl backdrop-blur">
          <div className="mb-3 flex items-center justify-between gap-4">
            <label className="block text-sm font-medium text-white/80">Generated post</label>
            <span className="text-xs text-white/45">{characterCount} characters</span>
          </div>

          <div className="min-h-[290px] whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/45 p-4 text-base leading-7 text-white/85">
            {output || <span className="text-white/25">Your polished LinkedIn post will appear here.</span>}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            disabled={!output}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Clipboard className="h-4 w-4" />
            {copied ? "Copied" : "Copy to clipboard"}
          </button>
        </div>
      </div>
    </section>
  );
}
