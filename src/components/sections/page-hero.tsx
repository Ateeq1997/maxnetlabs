import Link from "next/link";
import * as React from "react";

import { FieldAnchor } from "@/components/field/field-anchor";
import type { ShapeName } from "@/components/field/shapes";
import type { Photo } from "@/data/photos";
import { cn } from "@/lib/utils";

type Crumb = {
  label: string;
  href?: string;
};

type PageHeroProps = {
  breadcrumbs: Crumb[];
  eyebrow: string;
  /** Kept for API compatibility; the editorial hero shows no icon tile. */
  eyebrowIcon?: React.ReactNode;
  title: string;
  /** Italic accent part of the headline. Defaults to the title's second half. */
  accent?: string;
  /** Sentence headline: keeps its own capitalisation and uses smaller type. */
  statement?: boolean;
  subtitle: string;
  actions?: React.ReactNode;
  /** Particle drawing shown beside the headline. */
  shape?: ShapeName;
  /** Kept for API compatibility; heroes now use particle drawings, not photos. */
  photo?: Photo;
  photoClassName?: string;
};

/** Split a title so its last words become the italic accent. */
const titleCase = (value: string) =>
  value.replace(/(^|\s)([a-z])/g, (_, space: string, letter: string) => space + letter.toUpperCase());

function splitTitle(rawTitle: string, rawAccent?: string, keepCase = false): [string, string] {
  const title = keepCase ? rawTitle : titleCase(rawTitle);
  const accent = rawAccent && !keepCase ? titleCase(rawAccent) : rawAccent;
  if (accent) return [title, accent];
  const words = title.split(" ");
  if (words.length < 3) return [title, ""];
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

/** Hero for every inner page: mono kicker, word-by-word serif headline, particle drawing. */
function PageHero({ breadcrumbs, eyebrow, title, accent, statement = false, subtitle, actions, shape = "globe" }: PageHeroProps) {
  const [plain, italic] = splitTitle(title, accent, statement);
  const plainWords = plain.split(" ");
  const italicWords = italic ? italic.split(" ") : [];
  const total = plainWords.length + italicWords.length;

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="page-col grid items-center gap-8 lg:grid-cols-[minmax(0,498fr)_minmax(0,430fr)] lg:gap-10">
        <div className="order-2 flex min-w-0 flex-col items-start lg:order-1">
          {/* Top-level pages show only the kicker; deeper pages need the way back. */}
          {breadcrumbs.length > 2 ? (
            <nav aria-label="Breadcrumb" className="enter mb-6">
              <ol className="label-mono text-text-muted flex flex-wrap items-center gap-x-2 gap-y-1 !text-[0.62rem]">
                {breadcrumbs.map((crumb, index) => (
                  <React.Fragment key={crumb.label}>
                    {index > 0 ? <li aria-hidden="true">/</li> : null}
                    {crumb.href ? (
                      <li>
                        <Link href={crumb.href} className="hover:text-text-primary transition-colors">
                          {crumb.label}
                        </Link>
                      </li>
                    ) : (
                      <li className="text-text-secondary" aria-current="page">
                        {crumb.label}
                      </li>
                    )}
                  </React.Fragment>
                ))}
              </ol>
            </nav>
          ) : null}

          <p className="label-mono text-text-secondary enter">{eyebrow}</p>

          <h1 className={cn("mt-[22px]", statement ? "display-statement" : "display-1")}>
            {plainWords.map((word, i) => (
              <React.Fragment key={`p${i}`}>
                <span className="hero-word" style={{ "--i": i } as React.CSSProperties}>
                  {word}
                </span>{" "}
              </React.Fragment>
            ))}
            {italicWords.map((word, i) => (
              <React.Fragment key={`a${i}`}>
                <span className="hero-word xp-accent" style={{ "--i": plainWords.length + i } as React.CSSProperties}>
                  {word}
                </span>{" "}
              </React.Fragment>
            ))}
          </h1>

          <p
            className="hero-late text-text-secondary mt-7 max-w-[34em] !text-[length:clamp(17px,1.4vw,21px)] !leading-[1.55] [font-variant-ligatures:none]"
            style={{ "--words": total } as React.CSSProperties}
          >
            {subtitle}
          </p>

          {actions ? (
            <div className="hero-late mt-9 flex flex-wrap items-center gap-5" style={{ "--words": total } as React.CSSProperties}>
              {actions}
            </div>
          ) : null}
        </div>

        <FieldAnchor shape={shape} className="order-1 h-44 w-full sm:h-56 lg:order-2 lg:h-[26rem]" />
      </div>
    </section>
  );
}

export { PageHero };
