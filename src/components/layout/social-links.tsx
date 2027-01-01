import { FacebookIcon, GoogleIcon, InstagramIcon, LinkedinIcon, XIcon } from "@/components/icons/brand-icons";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

// Imported directly: the shared icon map would pull every service icon into the home page.
const icons: Record<string, typeof XIcon> = {
  Linkedin: LinkedinIcon,
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  Google: GoogleIcon,
  X: XIcon,
};

const links = [
  ...siteConfig.social,
  ...(siteConfig.googleBusinessProfileUrl
    ? [{ label: "Google Business Profile", href: siteConfig.googleBusinessProfileUrl, icon: "Google" }]
    : []),
];

/** Row of social profile icons, filled from data/site.ts. */
function SocialLinks({ className }: { className?: string }) {
  if (!links.length) return null;
  return (
    <ul aria-label="Find us online" className={cn("flex flex-wrap items-center gap-3", className)}>
      {links.map((link) => {
        const Icon = icons[link.icon];
        return (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${siteConfig.name} on ${link.label}`}
              title={link.label}
              className="text-text-secondary hover:border-accent hover:text-accent focus-visible:outline-accent flex size-10 items-center justify-center rounded-full border border-text-primary/[0.16] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {Icon ? <Icon className="size-4" aria-hidden="true" /> : link.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export { SocialLinks };
