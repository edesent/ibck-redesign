import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Fraunces, Barlow_Condensed } from "next/font/google";
import { ArrowLeft, MapPin, Mail, MessageCircle, Phone, Play } from "lucide-react";

import logoMark from "../../../public/ibck-logo.png";
import { FacebookMessagesSection } from "../../tools/facebook-messages/facebook-messages-section";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-label",
});

const DISPLAY = "[font-family:var(--font-display)]";
const LABEL = "[font-family:var(--font-label)]";

const FACEBOOK_URL = "https://www.facebook.com/share/1A9M39J9qQ/";

/* Check Facebook once a minute. */
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Sermons",
  description:
    "Watch recent sermons and Sunday services from Independent Baptist Church in Keeseville, New York — preaching straight through the books of the Bible with Pastor Kevin Bettinger.",
  alternates: { canonical: "/sermons" },
};

export default function SermonsPage() {
  return (
    <main
      className={`${fraunces.variable} ${barlow.variable} min-h-screen bg-[#F7F3EA] font-sans text-[#22333B]`}
    >
      <SermonsHeader />

      {/* Title band */}
      <section className="relative overflow-hidden bg-[#0E212B] pb-16 pt-32 sm:pb-20 sm:pt-36">
        <Topo className="pointer-events-none absolute -right-24 top-8 w-[520px] text-[#F7F3EA]/[0.06]" />
        <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
          <p className={`${LABEL} inline-flex items-center gap-2.5 text-[15px] font-bold uppercase tracking-[0.3em] text-[#E7B657]`}>
            <span className="size-3 rounded-full bg-[#C14E33] ring-1 ring-white/30" aria-hidden />
            Watch &amp; listen
          </p>
          <h1 className={`${DISPLAY} mt-5 text-balance text-5xl font-medium leading-[1.04] text-[#F7F3EA] sm:text-6xl`}>
            Sermons
          </h1>
          <p className={`${DISPLAY} mt-5 max-w-2xl text-lg italic leading-8 text-[#F7F3EA]/80`}>
            Preaching straight through the books of the Bible, Sunday by Sunday.
            Watch live or catch up on a recent service below.
          </p>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noreferrer"
            className={`${LABEL} mt-8 inline-flex h-12 items-center gap-2 rounded-sm bg-[#D9A13B] px-6 text-[15px] font-bold uppercase tracking-[0.14em] text-[#0E212B] transition hover:bg-[#E7B657]`}
          >
            <Play className="size-4 fill-current" aria-hidden />
            Watch on Facebook
          </a>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20 lg:px-8">
        <FacebookMessagesSection />
      </div>

      <SermonsFooter />
    </main>
  );
}

/* ------------------------------------------------------------------ */
/* Header + Footer                                                     */
/* ------------------------------------------------------------------ */

function SermonsHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0E212B]/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image
            src={logoMark}
            alt="Independent Baptist Church logo — mountain, river, and pines"
            className="h-9 w-auto shrink-0"
            priority
          />
          <span className="min-w-0 leading-tight">
            <span className={`${DISPLAY} block truncate text-[17px] font-semibold text-[#F7F3EA]`}>
              Independent Baptist Church
            </span>
            <span className={`${LABEL} block text-[12px] font-semibold uppercase tracking-[0.28em] text-[#D9A13B]`}>
              Keeseville · New York
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className={`${LABEL} hidden items-center gap-2 whitespace-nowrap text-[14px] font-semibold uppercase tracking-[0.18em] text-[#F7F3EA]/80 transition hover:text-white sm:inline-flex`}
          >
            <ArrowLeft className="size-4 text-[#D9A13B]" aria-hidden />
            Back to site
          </Link>
          <Link
            href="/#visit"
            className={`${LABEL} inline-flex h-10 items-center whitespace-nowrap rounded-sm bg-[#D9A13B] px-4 text-[14px] font-bold uppercase tracking-[0.14em] text-[#0E212B] transition hover:bg-[#E7B657]`}
          >
            Plan a Visit
          </Link>
        </div>
      </div>
    </header>
  );
}

function SermonsFooter() {
  return (
    <footer className="bg-[#0B1B23] text-[#F7F3EA]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-14 pt-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Image src={logoMark} alt="Independent Baptist Church logo" className="h-10 w-auto shrink-0" />
            <p className="leading-tight">
              <span className={`${DISPLAY} block text-lg font-semibold`}>
                Independent Baptist Church
              </span>
              <span className={`${LABEL} block text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D9A13B]`}>
                Keeseville · New York
              </span>
            </p>
          </div>
          <p className={`${DISPLAY} mt-5 max-w-xs text-sm italic leading-6 text-[#F7F3EA]/55`}>
            &ldquo;I will lift up mine eyes unto the hills, from whence cometh my
            help.&rdquo; — Psalm 121:1
          </p>
        </div>

        <div>
          <h3 className={`${LABEL} text-[13px] font-bold uppercase tracking-[0.28em] text-[#E7B657]`}>
            Explore
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link href="/" className="text-[#F7F3EA]/70 transition hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/#sundays" className="text-[#F7F3EA]/70 transition hover:text-white">
                Sundays
              </Link>
            </li>
            <li>
              <Link href="/#visit" className="text-[#F7F3EA]/70 transition hover:text-white">
                Plan a Visit
              </Link>
            </li>
            <li>
              <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" className="text-[#F7F3EA]/70 transition hover:text-white">
                Facebook page
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={`${LABEL} text-[13px] font-bold uppercase tracking-[0.28em] text-[#E7B657]`}>
            Find us
          </h3>
          <ul className="mt-5 space-y-4 text-sm leading-6">
            <li>
              <a
                href="https://maps.google.com/?q=2030+Route+22+Keeseville+NY+12944"
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-3 text-[#F7F3EA]/70 transition hover:text-white"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#D9A13B]" aria-hidden />
                2030 Route 22, Keeseville, NY 12944
              </a>
            </li>
            <li>
              <a href="tel:+15188349620" className="group flex items-start gap-3 text-[#F7F3EA]/70 transition hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-[#D9A13B]" aria-hidden />
                (518) 834-9620
              </a>
            </li>
            <li>
              <a href="mailto:kevin.bettinger@ibck.org" className="group flex items-start gap-3 text-[#F7F3EA]/70 transition hover:text-white">
                <Mail className="mt-0.5 size-4 shrink-0 text-[#D9A13B]" aria-hidden />
                kevin.bettinger@ibck.org
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/keesevilleibc" target="_blank" rel="noreferrer" className="group flex items-start gap-3 text-[#F7F3EA]/70 transition hover:text-white">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-[#D9A13B]" aria-hidden />
                @keesevilleibc
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-[13px] text-[#F7F3EA]/45 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© 2026 Independent Baptist Church · Keeseville, New York</p>
          <p className={`${DISPLAY} italic`}>Psalm 121:1-2</p>
        </div>
      </div>
    </footer>
  );
}

/* Topographic contour texture (matches the homepage motif) */
function Topo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 400" className={className} aria-hidden fill="none">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M${40 + i * 18} ${360 - i * 34}
             C ${150 + i * 10} ${300 - i * 30}, ${170 - i * 8} ${210 - i * 18}, ${290 + i * 6} ${190 - i * 20}
             S ${480 - i * 12} ${140 - i * 10}, ${560 - i * 14} ${60 - i * 6}`}
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}
