"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandMonogram } from "@/components/experience/brand-mark";
import { SoundBars } from "@/components/experience/sound-bars";
import { siteConfig } from "@/data/site";
import { setSoundEnabled, soundEnabled, soundServerSnapshot, subscribeSound } from "@/lib/ambient-sound";
import { experienceControls, getExperience, getServerExperience, openApply, subscribeExperience } from "@/lib/experience-store";
import { navLinks } from "@/lib/nav-links";
import { cn } from "@/lib/utils";

function useSound() {
  return React.useSyncExternalStore(subscribeSound, soundEnabled, soundServerSnapshot);
}

function SoundToggle({ className }: { className?: string }) {
  const sound = useSound();
  return (
    <button
      type="button"
      aria-pressed={sound}
      aria-label={sound ? "Turn sound off" : "Turn sound on"}
      onClick={() => setSoundEnabled(!sound)}
      className={cn("nav-link inline-flex items-center gap-2", className)}
    >
      <SoundBars on={sound} />
      <span className="hidden md:inline">Sound {sound ? "on" : "off"}</span>
    </button>
  );
}

/** Fixed, transparent top bar in the nuro style: mono links, sound, and home controls.
 * Phones show the same links in one row, with icons for sound, pause and skip. */
function Header() {
  const pathname = usePathname();
  const experience = React.useSyncExternalStore(subscribeExperience, getExperience, getServerExperience);
  const isHome = pathname === "/";
  const hidden = isHome && experience.phase !== "film";
  const showControls = isHome && experience.phase === "film";

  return (
    <header
      className={cn(
        "site-header fixed inset-x-0 top-0 z-[70] transition-opacity duration-700",
        hidden && "pointer-events-none opacity-0"
      )}
    >
      <div className="flex h-[72px] items-center justify-between gap-3 px-4 lg:px-[60px]">
        <Link href="/" aria-label={`${siteConfig.name} home`} className="flex shrink-0 items-center">
          <BrandMonogram />
        </Link>

        <nav className="flex items-center gap-[clamp(6px,2vw,26px)]" aria-label="Main">
          {navLinks.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn("nav-link py-2", link.href === "/" && "max-[379px]:hidden")}
              >
                {link.label}
              </Link>
            );
          })}
          <button type="button" onClick={openApply} className="nav-link">
            Apply
          </button>
          <SoundToggle />
          {showControls && !experience.finished ? (
            <>
              <button
                type="button"
                onClick={() => experienceControls()?.togglePause()}
                aria-label={experience.paused ? "Play" : "Pause"}
                className="nav-link py-2"
              >
                <span className="hidden md:inline">{experience.paused ? "Play" : "Pause"}</span>
                <span aria-hidden="true" className="md:hidden">
                  {experience.paused ? "▶\uFE0E" : "❙❙"}
                </span>
              </button>
              <button type="button" onClick={() => experienceControls()?.skip()} aria-label="Skip" className="nav-link py-2">
                <span className="hidden md:inline">Skip</span>
                <span aria-hidden="true" className="md:hidden">
                  »
                </span>
              </button>
            </>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

export { Header };
