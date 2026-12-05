import {
  Shield,
  Zap,
  Lock,
  Eye,
  FileText,
  ArrowRight,
  ScanText,
  ImageIcon,
  X as XIcon,
} from "lucide-react";
import { FAQSection, Navbar, OcrHero } from "./ocr-client";

function BeforeAfterSection() {
  const sampleText = `INVOICE #00147

Date: January 14, 2025
Due: February 14, 2025

Bill To:
Acme Corporation
42 Lotus Park Road, Sector 7
Navakiran, KA 560999

Services Rendered:
- Design System Audit    ₹2,400.00
- UI Component Library   ₹3,800.00
- Accessibility Review   ₹1,200.00

Subtotal               ₹7,400.00
Tax (8.5%)               ₹629.00

TOTAL DUE              ₹8,029.00`;

  return (
    <section className="py-20 px-6 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-3">
            See it in action
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base max-w-md mx-auto">
            Turn a receipt or invoice image into plain text you can copy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-200 dark:border-slate-700">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400" aria-hidden="true" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" aria-hidden="true" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-400" aria-hidden="true" />
              <span className="ml-2 text-xs font-medium text-slate-600 dark:text-slate-300 uppercase tracking-wide">
                Source Image
              </span>
            </div>
            <div className="p-6 bg-gray-50 dark:bg-slate-900 min-h-[260px] flex items-center justify-center">
              <div className="w-full max-w-[280px] bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-600 p-5 font-mono text-[10px] text-slate-700 dark:text-slate-200 leading-relaxed">
                <div className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-3">
                  INVOICE #00147
                </div>
                <div className="text-[9px] text-slate-600 dark:text-slate-300 mb-4 space-y-0.5">
                  <div>Date: January 14, 2025</div>
                  <div>Due: February 14, 2025</div>
                </div>
                <div className="border-t border-dashed border-gray-200 dark:border-slate-600 pt-3 space-y-1 text-[9px]">
                  <div className="flex justify-between">
                    <span>Design System Audit</span>
                    <span>₹2,400</span>
                  </div>
                  <div className="flex justify-between">
                    <span>UI Component Library</span>
                    <span>₹3,800</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Accessibility Review</span>
                    <span>₹1,200</span>
                  </div>
                </div>
                <div className="border-t border-gray-200 dark:border-slate-600 mt-3 pt-3 flex justify-between text-[10px] font-bold text-slate-800 dark:text-slate-100">
                  <span>TOTAL DUE</span>
                  <span>₹8,029.00</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between gap-2 px-5 py-4 border-b border-gray-200 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300 uppercase tracking-wide">
                  Extracted Text
                </span>
              </div>
              <span className="text-[10px] font-semibold text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-full px-2 py-0.5">
                Done in 1.2s
              </span>
            </div>
            <div className="p-6 min-h-[260px]">
              <pre className="text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed font-mono whitespace-pre-wrap">
                {sampleText}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6 flex flex-col gap-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950/50 rounded-xl flex items-center justify-center">
        <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
      </div>
      <div>
        <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-base mb-1.5">
          {title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function FeaturesGrid() {
  const features = [
    {
      icon: Lock,
      title: "Zero data sharing",
      description:
        "OCR runs inside your browser tab. PureParse never sends your files to a server.",
    },
    {
      icon: Zap,
      title: "Fast local processing",
      description:
        "Uses WebAssembly to read screenshots and multi-line documents without a server round-trip.",
    },
    {
      icon: Eye,
      title: "Clean text output",
      description:
        "Extracts printed English text from invoices, receipts, and screenshots into a copyable plain-text view.",
    },
    {
      icon: Shield,
      title: "Works offline",
      description:
        "Once your browser caches the OCR engine and language file, you can extract text offline.",
    },
    {
      icon: ImageIcon,
      title: "Common image formats",
      description:
        "Supports PNG, JPEG, WEBP, BMP, TIFF, and GIF files up to 20 MB.",
    },
    {
      icon: FileText,
      title: "Paste screenshots directly",
      description:
        "Copy a screenshot and press ⌘V or Ctrl+V anywhere on the page to start right away.",
    },
  ];

  return (
    <section id="features" className="py-20 px-6 bg-white dark:bg-slate-950">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-3">
            Built around your privacy
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base max-w-md mx-auto">
            Your images stay on your machine from start to finish.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Add your image",
      description:
        "Drag an image into the drop zone, choose a file from your device, or paste a screenshot.",
    },
    {
      number: "02",
      title: "Run OCR locally",
      description:
        "Tesseract.js reads the image inside a Web Worker on your device.",
    },
    {
      number: "03",
      title: "Copy the text",
      description:
        "Review the output, click Copy, and paste it where you need it. Nothing is saved after you close the tab.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-6 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-3">
            How it works
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base max-w-md mx-auto">
            Drop an image, let the browser read it, and copy the result.
          </p>
        </div>

        <div className="relative w-fit mx-auto">
          <div
            className="absolute left-9 -translate-x-1/2 top-9 bottom-9 w-px bg-gray-200 dark:bg-slate-700"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-8">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-6 items-center">
                <div className="flex-shrink-0 w-[4.5rem] h-[4.5rem] bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm rounded-2xl flex items-center justify-center relative z-10">
                  <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                    {step.number}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-base mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed max-w-md">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 px-6 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <ScanText className="w-7 h-7 text-white" aria-hidden="true" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-4">
          Try it with an image
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-8 max-w-md mx-auto">
          No account required. Drop a screenshot or photo at the top of the
          page to extract its text.
        </p>
        <a
          href="#"
          id="cta-try-button"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md text-sm"
        >
          Upload an image
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-slate-800 py-8 px-6 bg-white dark:bg-slate-950">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
          <a href="#" aria-label="PureParse top" className="inline-flex items-center gap-2 group rounded-md leading-none">
            <div className="w-6 h-6 bg-blue-600 rounded-md flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <ScanText className="w-3.5 h-3.5 text-white" aria-hidden="true" />
            </div>
            <span className="font-display text-sm font-semibold text-slate-800 dark:text-slate-200 tracking-tight">
              PureParse
            </span>
          </a>

          <div className="hidden sm:block h-4 w-px bg-gray-200 dark:bg-slate-800" aria-hidden="true" />

          <p className="text-xs leading-none text-slate-600 dark:text-slate-400 flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
            <span>© {new Date().getFullYear()} All rights reserved</span>
            <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>
            <span>
              Made with ❤️ by{" "}
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Daron John
              </span>
            </span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/DaronJohn/PureParse"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-xs font-medium leading-none text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:underline underline-offset-4 transition-colors duration-150 rounded-sm"
          >
            GitHub
          </a>
          <div className="h-3.5 w-px bg-gray-200 dark:bg-slate-800" aria-hidden="true" />
          <a
            href="https://x.com/yesdaron?s=11"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            className="inline-flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors duration-150 rounded-sm"
          >
            <XIcon className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function PureParsePage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />

      <main className="flex-1">
        <OcrHero />
        <BeforeAfterSection />
        <FeaturesGrid />
        <HowItWorksSection />
        <FAQSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
