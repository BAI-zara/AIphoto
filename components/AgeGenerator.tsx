"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useClerk, useUser } from "@clerk/nextjs";
import {
  generateAgeTransform,
  readImagePreview,
  type AgeTarget
} from "@/lib/age-transform";

const AGES: AgeTarget[] = [20, 40, 60, 80];
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const SUPPORTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

type Result = {
  age: AgeTarget;
  imageUrl: string;
};

type UsageState = {
  used: number;
  limit: number;
  remaining: number;
};

export function AgeGenerator() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { openSignIn } = useClerk();
  const { isLoaded, isSignedIn } = useUser();
  const [hasMounted, setHasMounted] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedAge, setSelectedAge] = useState<AgeTarget>(40);
  const [result, setResult] = useState<Result | null>(null);
  const [usage, setUsage] = useState<UsageState | null>(null);
  const [isUsageLoading, setIsUsageLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const loadUsage = useCallback(async () => {
    if (!isSignedIn) {
      setUsage(null);
      return null;
    }

    setIsUsageLoading(true);

    try {
      const response = await fetch("/api/usage", { cache: "no-store" });

      if (!response.ok) {
        throw new Error("Could not load generation usage.");
      }

      const data = (await response.json()) as UsageState;
      setUsage(data);
      return data;
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Could not load generation usage."
      );
      return null;
    } finally {
      setIsUsageLoading(false);
    }
  }, [isSignedIn]);

  useEffect(() => {
    if (!hasMounted || !isLoaded) {
      return;
    }

    if (isSignedIn) {
      void loadUsage();
    } else {
      setUsage(null);
    }
  }, [hasMounted, isLoaded, isSignedIn, loadUsage]);

  const handleFiles = useCallback(async (files: FileList | File[]) => {
    const selectedFile = Array.from(files)[0];

    if (!selectedFile) {
      return;
    }

    if (!SUPPORTED_TYPES.includes(selectedFile.type)) {
      setError("Please upload a JPG, PNG, or WebP image.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("Please upload an image under 10MB.");
      return;
    }

    try {
      const imagePreview = await readImagePreview(selectedFile);
      setFile(selectedFile);
      setPreviewUrl(imagePreview);
      setResult(null);
      setError(null);
    } catch {
      setError("We could not preview that file. Please try another image.");
    }
  }, []);

  const handleGenerate = async () => {
    if (!hasMounted || !isLoaded) {
      return;
    }

    if (!isSignedIn) {
      openSignIn({
        fallbackRedirectUrl: "/#try",
        forceRedirectUrl: "/#try"
      });
      return;
    }

    const currentUsage = usage ?? (await loadUsage());

    if (currentUsage && currentUsage.remaining <= 0) {
      setShowUpgradeModal(true);
      return;
    }

    if (!file || !previewUrl) {
      setError("Upload a photo before generating an age preview.");
      fileInputRef.current?.click();
      return;
    }

    setError(null);
    setIsGenerating(true);
    setProgress(12);

    const timer = window.setInterval(() => {
      setProgress((current) => Math.min(92, current + 7 + Math.random() * 10));
    }, 360);

    try {
      const imageUrl = await generateAgeTransform(file, selectedAge);
      setResult({ age: selectedAge, imageUrl });
      setProgress(100);

      const usageResponse = await fetch("/api/usage", { method: "POST" });
      const usageData = (await usageResponse.json()) as UsageState & {
        allowed?: boolean;
      };

      if (usageResponse.status === 402) {
        setUsage(usageData);
        setShowUpgradeModal(true);
        return;
      }

      if (!usageResponse.ok) {
        throw new Error("Could not update generation usage.");
      }

      setUsage(usageData);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Generation failed. Please try again."
      );
    } finally {
      window.clearInterval(timer);
      window.setTimeout(() => {
        setIsGenerating(false);
        setProgress(0);
      }, 450);
    }
  };

  const resetForAnother = () => {
    setResult(null);
    setError(null);
  };

  const authReady = hasMounted && isLoaded;
  const remainingFreeGenerations = usage?.remaining ?? 1;
  const hasNoFreeUse = Boolean(authReady && isSignedIn && usage && usage.remaining <= 0);
  const usageBadge = !authReady
    ? "Sign in required"
    : !isSignedIn
      ? "Sign in required"
      : isUsageLoading
        ? "Checking usage"
        : `${remainingFreeGenerations} free left`;
  const generateButtonLabel = !authReady || !isSignedIn
      ? "Sign in to generate"
      : hasNoFreeUse
        ? "Upgrade to continue"
        : isGenerating
          ? "Generating preview..."
          : "Generate age preview";
  const loadingText =
    progress < 58
      ? "AI is analyzing facial features..."
      : "Creating age preview...";

  return (
    <section id="try" className="scroll-mt-6 bg-white pb-12 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-[0.88fr_1.12fr] lg:items-stretch">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-primary">
                  AI Age Generator
                </p>
                <h2 className="mt-1 text-2xl font-black tracking-normal text-ink sm:text-3xl">
                  Upload photo, pick age, generate preview
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  JPG, PNG, WebP &middot; Max 10MB
                </p>
              </div>
              <div className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                {usageBadge}
              </div>
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setIsDragging(false);
                void handleFiles(event.dataTransfer.files);
              }}
              className={`focus-ring mt-5 flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-6 text-center transition ${
                isDragging
                  ? "border-primary bg-primary/5"
                  : "border-slate-200 bg-slate-50 hover:border-primary/50"
              }`}
            >
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Uploaded preview"
                  className="h-32 w-32 rounded-lg object-cover shadow-sm"
                />
              ) : (
                <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-xl font-black text-primary shadow-sm">
                  +
                </span>
              )}
              <span className="mt-4 text-base font-black text-ink">
                {previewUrl ? "Image uploaded" : "Drag & drop your face photo"}
              </span>
              <span className="mt-1 max-w-xs text-sm leading-6 text-slate-500">
                {file?.name ||
                  "Choose a clear, front-facing photo for the best demo preview."}
              </span>
            </button>

            <p className="mt-3 text-xs font-semibold leading-5 text-slate-500">
              Please upload only photos you own or have permission to use.
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(event) => {
                if (event.target.files) {
                  void handleFiles(event.target.files);
                }
              }}
            />

            <div className="mt-6">
              <p className="text-sm font-bold text-ink">Select target age</p>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {AGES.map((age) => (
                  <button
                    key={age}
                    type="button"
                    onClick={() => setSelectedAge(age)}
                    disabled={isGenerating}
                    className={`focus-ring rounded-full px-4 py-3 text-sm font-black transition ${
                      selectedAge === age
                        ? "bg-primary text-white shadow-lg shadow-primary/25"
                        : "bg-slate-100 text-ink hover:bg-slate-200"
                    } disabled:cursor-wait disabled:opacity-70`}
                  >
                    Age {age}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => void handleGenerate()}
              disabled={isGenerating || !hasMounted || isUsageLoading}
              className="focus-ring mt-6 w-full rounded-full bg-ink px-6 py-4 text-base font-black text-white shadow-lg shadow-slate-900/15 transition hover:bg-slate-800 disabled:cursor-wait disabled:opacity-70"
            >
              {generateButtonLabel}
            </button>

            {isGenerating ? (
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="font-bold text-ink">{loadingText}</span>
                  <span className="font-black text-primary">
                    {Math.round(progress)}%
                  </span>
                </div>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary via-blue-500 to-cyan-400 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            ) : null}

            {error ? (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
                {error}
              </div>
            ) : null}

            {hasNoFreeUse ? (
              <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4">
                <p className="text-sm font-bold text-ink">
                  Free preview used. Upgrade access will be available soon.
                </p>
                <button
                  type="button"
                  onClick={() => setShowUpgradeModal(true)}
                  className="focus-ring mt-3 rounded-full bg-primary px-5 py-2.5 text-sm font-black text-white"
                >
                  Upgrade to continue
                </button>
              </div>
            ) : null}
          </div>

          <ResultPanel
            previewUrl={previewUrl}
            result={result}
            selectedAge={selectedAge}
            onGenerateAnother={resetForAnother}
          />
        </div>
      </div>

      {showUpgradeModal ? (
        <UpgradeModal onClose={() => setShowUpgradeModal(false)} />
      ) : null}
    </section>
  );
}

function ResultPanel({
  previewUrl,
  result,
  selectedAge,
  onGenerateAnother
}: {
  previewUrl: string | null;
  result: Result | null;
  selectedAge: AgeTarget;
  onGenerateAnother: () => void;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-primary">Result preview</p>
          <h2 className="mt-1 text-2xl font-black tracking-normal text-ink sm:text-3xl">
            Your result will appear here
          </h2>
        </div>
        <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
          AI-generated image
        </span>
      </div>

      {previewUrl && result ? (
        <>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <ImageFrame label="Original image" imageUrl={previewUrl} />
            <ImageFrame
              label={`AI-generated age ${result.age}`}
              imageUrl={result.imageUrl}
            />
          </div>

          <p className="mt-4 text-sm leading-6 text-slate-500">
            Results are AI-generated and may not be perfectly accurate. Use for
            entertainment purposes only.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a
              href={result.imageUrl}
              download={`agelens-age-${result.age}-preview.jpg`}
              className="focus-ring rounded-full bg-primary px-5 py-3 text-center text-sm font-black text-white shadow-lg shadow-primary/20 transition hover:bg-[#5558e6]"
            >
              Download preview
            </a>
            <button
              type="button"
              onClick={onGenerateAnother}
              className="focus-ring rounded-full bg-slate-100 px-5 py-3 text-sm font-black text-ink transition hover:bg-slate-200"
            >
              Generate another
            </button>
          </div>
        </>
      ) : (
        <div className="mt-5 flex min-h-[420px] items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
          <div className="max-w-sm">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-xl font-black text-primary shadow-sm">
              AI
            </div>
            <p className="mt-4 text-lg font-black text-ink">
              Your result will appear here
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Upload a photo, choose Age {selectedAge}, then generate an
              AI-generated age preview.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function ImageFrame({ label, imageUrl }: { label: string; imageUrl: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
      <div className="relative aspect-[4/5]">
        <img src={imageUrl} alt={label} className="h-full w-full object-cover" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-ink shadow-sm">
          {label}
        </span>
      </div>
    </div>
  );
}

function UpgradeModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/45 px-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-soft sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-primary">Upgrade</p>
            <h3 className="mt-1 text-2xl font-black text-ink">
              Upgrade to continue
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring grid h-9 w-9 place-items-center rounded-full bg-slate-100 font-black text-slate-600 hover:bg-slate-200"
            aria-label="Close upgrade modal"
          >
            x
          </button>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Your free generation has been used. Payment is not connected yet, so
          this modal is ready for the future upgrade flow.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="focus-ring mt-5 w-full rounded-full bg-primary px-5 py-3 text-sm font-black text-white transition hover:bg-[#5558e6]"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
