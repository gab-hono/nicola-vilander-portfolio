"use client";

import type { CSSProperties } from "react";
import { HERO_ID, navItems, type NavItem } from "@/content/navigation";
import { site } from "@/content/site";
import type { SectionId } from "@/content/types";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Signature } from "./Signature";

/** Module-level constant so the hook's effect does not re-run on every render. */
const TRACKED_IDS: readonly (SectionId | typeof HERO_ID)[] = [
  HERO_ID,
  ...navItems.map((item) => item.id),
];

/**
 * The brush squiggle is used as a mask, so its color comes from the
 * background utility (bg-accent) and follows the accent token.
 * It is a 128×51 alpha PNG (~3 KB): the original was a traced bitmap
 * (1 440 SVG paths, ~188 KB) for a 32×12 px icon.
 */
const SQUIGGLE_MASK: CSSProperties = {
  maskImage: "url(/squiggle.png)",
  maskSize: "contain",
  maskRepeat: "no-repeat",
  maskPosition: "center",
  WebkitMaskImage: "url(/squiggle.png)",
  WebkitMaskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
};

type NavLinkProps = {
  item: NavItem;
  isActive: boolean;
};

/** Desktop: the squiggle sits under the active link; mobile: colour only, to keep the bar short. */
function NavLink({ item, isActive }: NavLinkProps) {
  const color = isActive ? "text-accent" : "text-foreground/80 hover:text-foreground";

  return (
    <a
      href={`#${item.id}`}
      aria-current={isActive ? "location" : undefined}
      className={`relative inline-flex min-h-11 items-center text-[15px] motion-safe:transition-colors lg:text-base ${color}`}
    >
      {item.label}
      <span
        aria-hidden="true"
        style={SQUIGGLE_MASK}
        className={`absolute -bottom-0.5 left-1/2 hidden h-2 w-6 -translate-x-1/2 motion-safe:transition-colors lg:block ${isActive ? "bg-accent" : "bg-transparent"}`}
      />
    </a>
  );
}

/**
 * One fixed top bar for every screen size (direction B, "Escena").
 * Over the hero photo it is transparent, so the photo runs to the top edge;
 * once the hero has scrolled past the reading line it gets the page background
 * and a hairline, so the links stay legible over text.
 * Mobile: signature above the links (no hamburger: four links fit in 320px).
 * Desktop: signature left, links right, on one row.
 */
export function SiteNav() {
  const active = useActiveSection(TRACKED_IDS);
  const overHero = active === null || active === HERO_ID;
  const surface = overHero
    ? "border-transparent bg-transparent"
    : "border-line bg-background";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b motion-safe:transition-colors ${surface}`}
    >
      <div className="mx-auto flex h-(--header-height) max-w-[1280px] flex-col justify-center gap-1 px-5 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        {/* Mobile w-36: 144×38px, so the name and the 44px links fit in the 96px bar. Desktop w-48: 192×51px. */}
        <a href={`#${HERO_ID}`} className="self-start lg:self-center">
          <Signature label={site.name} className="w-36 lg:w-48" />
        </a>
        <nav aria-label="Main">
          <ul className="flex gap-5 lg:gap-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <NavLink item={item} isActive={active === item.id} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
