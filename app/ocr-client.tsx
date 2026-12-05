"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  useSyncExternalStore,
  type DragEvent,
  type ChangeEvent,
} from "react";
import {
  Upload,
  Copy,
  Check,
  Shield,
  Zap,
  Lock,
  Cpu,
  ChevronDown,
  FileText,
  ScanText,
  ImageIcon,
  Moon,
  Sun,
  AlertCircle,
} from "lucide-react";
import { validateImageFile } from "./image-validation";

type Status = "idle" | "processing" | "done" | "error";
type TesseractWorker = Awaited<
  ReturnType<(typeof import("tesseract.js"))["createWorker"]>
>;

function subscribeSystemDark(callback: () => void) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getSystemDarkSnapshot() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [darkOverride, setDarkOverride] = useState<boolean | null>(null);
  const systemDark = useSyncExternalStore(
    subscribeSystemDark,
    getSystemDarkSnapshot,
    () => false
  );
  const darkMode = darkOverride ?? systemDark;

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleDark = useCallback(
    () => setDarkOverride((prev) => !(prev ?? systemDark)),
    [systemDark]
  );

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-white/98 dark:bg-slate-950/98 backdrop-blur-sm shadow-sm border-b border-gray-200 dark:border-slate-800"
        : "bg-transparent"
        }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          aria-label="PureParse home"
          className="flex items-center gap-2 group rounded-lg"
        >
          <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            <ScanText className="w-4 h-4 text-white" aria-hidden="true" />
          </div>
          <span className="font-display text-slate-900 dark:text-slate-100 font-semibold text-lg tracking-tight">
            PureParse
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {[
            ["Features", "#features"],
            ["How it works", "#how-it-works"],
            ["FAQ", "#faq"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:underline underline-offset-4 transition-colors duration-150 font-medium rounded-md"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            id="dark-mode-toggle"
            onClick={toggleDark}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-500 dark:border-slate-500 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:border-slate-700 dark:hover:border-slate-300 transition-all duration-200"
          >
            {darkMode ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}

function TrustBadges() {
  const badges = [
    { icon: Shield, label: "No uploads" },
    { icon: Zap, label: "Local OCR" },
    { icon: Lock, label: "Nothing stored" },
    { icon: Cpu, label: "Works offline" },
  ];
  return (
    <div className="flex flex-wrap justify-center gap-3 mt-6">
      {badges.map(({ icon: Icon, label }) => (
        <span
          key={label}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-full px-3 py-1.5"
        >
          <Icon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
          {label}
        </span>
      ))}
    </div>
  );
}

interface UploadZoneProps {
  onFile: (file: File) => void;
  isDragOver: boolean;
  setIsDragOver: (v: boolean) => void;
}

function UploadZone({ onFile, isDragOver, setIsDragOver }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback(
    (e: DragEvent<HTMLButtonElement>) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files?.[0];
      if (file) onFile(file);
    },
    [onFile, setIsDragOver]
  );

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) onFile(file);
      e.target.value = "";
    },
    [onFile]
  );

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Upload image for text extraction"
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`w-full relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed cursor-pointer select-none transition-all duration-200 py-14 px-8 ${isDragOver
          ? "border-blue-600 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/40"
          : "border-slate-500 dark:border-slate-500 bg-white dark:bg-slate-900 hover:border-blue-600 dark:hover:border-blue-400 hover:bg-gray-50 dark:hover:bg-slate-800"
          }`}
      >
        <span
          className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-200 ${isDragOver
            ? "bg-blue-100 dark:bg-blue-900/40"
            : "bg-gray-100 dark:bg-slate-800"
            }`}
        >
          <Upload
            aria-hidden="true"
            className={`w-6 h-6 transition-colors duration-200 ${isDragOver ? "text-blue-600 dark:text-blue-400" : "text-slate-600 dark:text-slate-300"
              }`}
          />
        </span>
        <span className="block text-center">
          <span className="block text-slate-800 dark:text-slate-200 font-semibold text-base">
            {isDragOver ? "Drop to extract text" : "Drop an image here"}
          </span>
          <span className="block text-slate-600 dark:text-slate-300 text-sm mt-1">
            or{" "}
            <span className="text-blue-600 dark:text-blue-400 font-medium underline underline-offset-2">
              browse files
            </span>{" "}
            · paste a screenshot (⌘V)
          </span>
          <span className="block text-slate-600 dark:text-slate-300 text-xs mt-2">
            PNG, JPG, WEBP, BMP, TIFF, GIF · Max 20 MB
          </span>
        </span>
      </button>
      <input
        ref={inputRef}
        type="file"
        id="file-input"
        tabIndex={-1}
        aria-hidden="true"
        accept="image/png,image/jpeg,image/webp,image/bmp,image/tiff,image/gif"
        className="sr-only"
        onChange={handleChange}
      />
    </div>
  );
}

function ProcessingState({ progress }: { progress: number }) {
  return (
    <div
      className="flex flex-col items-center gap-5 py-10 px-8"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="relative w-16 h-16">
        <svg
          aria-hidden="true"
          className="w-16 h-16 -rotate-90 motion-safe:animate-spin text-blue-600 dark:text-blue-400"
          style={{ animationDuration: "1.2s" }}
          viewBox="0 0 64 64"
        >
          <circle
            cx="32"
            cy="32"
            r="26"
            fill="none"
            stroke="currentColor"
            className="text-gray-200 dark:text-slate-700"
            strokeWidth="6"
          />
          <circle
            cx="32"
            cy="32"
            r="26"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${(progress / 100) * 163.4} 163.4`}
            className="transition-all duration-300"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-slate-700 dark:text-slate-200">
          {progress}%
        </span>
      </div>
      <div className="text-center">
        <p className="text-slate-800 dark:text-slate-100 font-semibold text-base">
          Extracting text…
        </p>
        <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">
          Tesseract OCR is running locally in your browser
        </p>
      </div>
      <div className="w-full max-w-xs h-1.5 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 dark:bg-blue-400 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

interface ResultPanelProps {
  text: string;
  imagePreview: string | null;
  isError: boolean;
  onReset: () => void;
}

export function ResultPanel({ text, imagePreview, isError, onReset }: ResultPanelProps) {
  const [copied, setCopied] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = useCallback(() => {
    if (!navigator.clipboard?.writeText) {
      setCopyMessage("Clipboard unavailable. Select and copy the text manually.");
      return;
    }
    navigator.clipboard
      .writeText(text)
      .then(() => {
        if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
        setCopied(true);
        setCopyMessage("Extracted text copied to clipboard.");
        copyTimerRef.current = setTimeout(() => {
          setCopied(false);
          setCopyMessage("");
          copyTimerRef.current = null;
        }, 2000);
      })
      .catch(() => {
        setCopyMessage("Could not copy automatically. Select and copy the text manually.");
      });
  }, [text]);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {imagePreview && (
          <div className="bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden flex flex-col">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 dark:border-slate-700">
              <ImageIcon className="w-4 h-4 text-slate-600 dark:text-slate-300" aria-hidden="true" />
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300 uppercase tracking-wide">
                Source Image
              </span>
            </div>
            <div className="flex-1 flex items-center justify-center p-4 min-h-[160px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imagePreview}
                alt="Uploaded source for OCR"
                className="max-h-48 rounded-lg object-contain shadow-sm"
              />
            </div>
          </div>
        )}

        <div
          role={isError ? "alert" : undefined}
          className={`bg-white dark:bg-slate-900 rounded-2xl border flex flex-col shadow-sm ${isError
            ? "border-red-600 dark:border-red-400"
            : "border-gray-200 dark:border-slate-700"
            } ${!imagePreview ? "sm:col-span-2" : ""}`}
        >
          <div
            className={`flex items-center justify-between px-4 py-3 border-b ${isError
              ? "border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 rounded-t-2xl"
              : "border-gray-200 dark:border-slate-700"
              }`}
          >
            <div className="flex items-center gap-2">
              {isError ? (
                <AlertCircle
                  className="w-4 h-4 text-red-700 dark:text-red-300"
                  aria-hidden="true"
                />
              ) : (
                <FileText
                  className="w-4 h-4 text-blue-600 dark:text-blue-400"
                  aria-hidden="true"
                />
              )}
              <span
                className={`text-xs font-medium uppercase tracking-wide ${isError
                  ? "text-red-700 dark:text-red-300"
                  : "text-slate-600 dark:text-slate-300"
                  }`}
              >
                {isError ? "Extraction Error" : "Extracted Text"}
              </span>
            </div>
            {!isError && (
              <button
                type="button"
                id="copy-button"
                onClick={handleCopy}
                aria-label="Copy extracted text to clipboard"
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all duration-200 border ${copied
                  ? "bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-600 dark:border-green-500"
                  : "bg-gray-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-500 dark:border-slate-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-700 dark:hover:text-blue-300 hover:border-blue-600 dark:hover:border-blue-400"
                  }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            )}
          </div>
          <div className="flex-1 p-4">
            <span className="sr-only" aria-live="polite">
              {copyMessage}
            </span>
            <div
              tabIndex={0}
              className="result-scroll overflow-y-auto max-h-48 min-h-[120px] rounded-md"
              role="region"
              aria-label={isError ? "Error details" : "Extracted text content"}
            >
              {text.trim() ? (
                <p
                  className={`text-sm leading-relaxed whitespace-pre-wrap font-mono ${isError
                    ? "text-red-700 dark:text-red-300"
                    : "text-slate-700 dark:text-slate-200"
                    }`}
                >
                  {text}
                </p>
              ) : (
                <p className="text-sm text-slate-600 dark:text-slate-300 italic">
                  No text found in this image. Try a sharper crop or
                  higher-resolution image.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        id="reset-button"
        onClick={onReset}
        className="w-full text-sm text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-300 font-medium py-2.5 rounded-xl border border-slate-500 dark:border-slate-500 bg-gray-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-600 dark:hover:border-blue-400 transition-all duration-150"
      >
        Extract another image
      </button>
    </div>
  );
}

export function OcrHero() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState(0);
  const [extractedText, setExtractedText] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);

  const activeRequestIdRef = useRef(0);
  const workerRef = useRef<TesseractWorker | null>(null);
  const recognizingRef = useRef(false);
  const progressHandlerRef = useRef<(percent: number) => void>(() => {});

  const terminateWorker = useCallback(() => {
    const worker = workerRef.current;
    workerRef.current = null;
    recognizingRef.current = false;
    if (worker) {
      void worker.terminate();
    }
  }, []);

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  useEffect(() => {
    return () => terminateWorker();
  }, [terminateWorker]);

  const processFile = useCallback(
    async (f: File) => {
      const requestId = ++activeRequestIdRef.current;
      if (recognizingRef.current) {
        terminateWorker();
      }

      setImagePreview(null);

      const validationError = await validateImageFile(f);
      if (requestId !== activeRequestIdRef.current) return;
      if (validationError) {
        setProgress(0);
        setStatus("error");
        setExtractedText(validationError);
        return;
      }

      const preview = URL.createObjectURL(f);
      setImagePreview(preview);
      setStatus("processing");
      setProgress(0);
      setExtractedText("");

      document.getElementById("upload")?.scrollIntoView({ block: "center" });

      progressHandlerRef.current = (percent) => {
        if (requestId === activeRequestIdRef.current) {
          setProgress(percent);
        }
      };

      try {
        if (!workerRef.current) {
          const { createWorker } = await import("tesseract.js");
          const created = await createWorker("eng", 1, {
            workerPath: "/tesseract/worker.min.js",
            corePath: "/tesseract",
            workerBlobURL: false,
            logger: (m: { status: string; progress: number }) => {
              if (m.status === "recognizing text") {
                progressHandlerRef.current(Math.round(m.progress * 100));
              }
            },
          });
          if (requestId !== activeRequestIdRef.current) {
            await created.terminate();
            return;
          }
          workerRef.current = created;
        }

        recognizingRef.current = true;
        const { data } = await workerRef.current.recognize(f);
        if (requestId !== activeRequestIdRef.current) return;

        setExtractedText(data.text);
        setProgress(100);
        setStatus("done");
      } catch (err) {
        terminateWorker();
        if (requestId !== activeRequestIdRef.current) return;
        console.error("Tesseract error:", err);
        setStatus("error");
        setExtractedText(
          "Could not read text from this image. Try a clearer image or another format."
        );
      } finally {
        if (requestId === activeRequestIdRef.current) {
          recognizingRef.current = false;
        }
      }
    },
    [terminateWorker]
  );

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (status === "processing") return;
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of Array.from(items)) {
        if (item.type.startsWith("image/")) {
          const pastedFile = item.getAsFile();
          if (pastedFile) {
            processFile(pastedFile);
            break;
          }
        }
      }
    };
    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [status, processFile]);

  const handleReset = useCallback(() => {
    activeRequestIdRef.current += 1;
    if (recognizingRef.current) {
      terminateWorker();
    }
    setImagePreview(null);
    setStatus("idle");
    setProgress(0);
    setExtractedText("");
    document.getElementById("upload")?.scrollIntoView({ block: "center" });
  }, [terminateWorker]);

  return (
    <section className="pt-32 pb-20 px-6 bg-white dark:bg-slate-950">
      <div className="max-w-3xl mx-auto text-center">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900 rounded-full px-3 py-1 mb-6">
          <Zap className="w-3 h-3" aria-hidden="true" />
          Runs locally in your browser, with zero uploads
        </span>

        <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 dark:text-slate-50 leading-[1.1] tracking-tight mb-5">
          Extract text from{" "}
          <span className="text-blue-600 dark:text-blue-400">any image</span>,
          <br className="hidden sm:block" /> right in your browser.
        </h1>

        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto mb-4">
          Drop a screenshot or scan to get editable text. Everything runs on
          your device, so your files never leave your computer.
        </p>

        <TrustBadges />

        <div id="upload" className="mt-10 scroll-mt-24">
          {status === "idle" && (
            <UploadZone
              onFile={processFile}
              isDragOver={isDragOver}
              setIsDragOver={setIsDragOver}
            />
          )}
          {status === "processing" && (
            <div className="rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
              <ProcessingState progress={progress} />
            </div>
          )}
          {(status === "done" || status === "error") && (
            <div className="rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden p-4">
              <ResultPanel
                text={extractedText}
                imagePreview={imagePreview}
                isError={status === "error"}
                onReset={handleReset}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface FAQItemProps {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ id, question, answer, isOpen, onToggle }: FAQItemProps) {
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;
  return (
    <div className="border-b border-gray-200 dark:border-slate-700 last:border-b-0">
      <button
        type="button"
        id={buttonId}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group rounded-lg"
      >
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-150">
          {question}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`flex-shrink-0 w-4 h-4 text-slate-600 dark:text-slate-300 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
            }`}
        />
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!isOpen}
        className="pb-5"
      >
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Does PureParse upload my images to a server?",
      answer:
        "No. PureParse runs Tesseract.js locally in your browser via WebAssembly, so your image never leaves your device.",
    },
    {
      question: "Which image formats are supported?",
      answer:
        "PureParse supports PNG, JPEG, WEBP, BMP, TIFF, and GIF files up to 20 MB.",
    },
    {
      question: "How accurate is the text extraction?",
      answer:
        "Clear, high-resolution printed text usually gives the best results. Handwriting, skewed photos, and small or blurry text are less reliable.",
    },
    {
      question: "Can I use PureParse offline?",
      answer:
        "Yes. After your first extraction loads and caches the English OCR data, subsequent runs work without an internet connection.",
    },
    {
      question: "Is PureParse free to use?",
      answer:
        "Yes. PureParse is free to use with no account or daily limit.",
    },
  ];

  return (
    <section id="faq" className="py-20 px-6 bg-white dark:bg-slate-950">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-3">
            Frequently asked questions
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Common questions about how PureParse works.
          </p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm px-6">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              id={`faq-${i}`}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
