"use client";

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

type NavLinkProps = {
  item: NavItem;
  isActive: boolean;
};

/** The active link is marked by colour only. */
function NavLink({ item, isActive }: NavLinkProps) {
  const color = isActive ? "text-accent" : "text-foreground/80 hover:text-foreground";

  return (
    <a
      href={`#${item.id}`}
      aria-current={isActive ? "location" : undefined}
      className={`inline-flex min-h-11 items-center text-[15px] motion-safe:transition-colors lg:text-base ${color}`}
    >
      {item.label}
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
