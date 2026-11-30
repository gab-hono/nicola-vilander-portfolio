import { site } from "@/content/site";

/**
 * Direction B: same title/content split as Press; the email is the largest element of the
 * section, in the title face and the accent colour, so it reads as the call to action.
 * Mobile: the address is 12.53em wide in Rosarivo, so its size is the column width / 12.6
 * (capped at 28px): it stays on one line down to a 320px screen instead of breaking.
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      className="grid scroll-mt-6 grid-cols-1 gap-6 lg:scroll-mt-12 lg:grid-cols-12 lg:gap-x-6"
    >
      <h2 className="font-serif text-[40px] leading-tight font-normal lg:col-span-4 lg:text-[64px]">
        Contact
      </h2>

      <ul className="flex flex-col gap-3 lg:col-span-8 lg:pt-4">
        <li>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex min-h-11 items-center font-serif text-[clamp(1.25rem,calc((100vw_-_40px)/12.6),1.75rem)] leading-tight [overflow-wrap:anywhere] text-accent decoration-1 underline-offset-8 hover:underline lg:text-[52px]"
          >
            {site.email}
          </a>
        </li>
        <li>
          <a
            href={site.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-[17px] hover:text-accent motion-safe:transition-colors lg:text-xl"
          >
            LinkedIn
            <span aria-hidden="true">↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
