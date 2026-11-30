import { press } from "@/content/press";

/**
 * Direction B: the title on the left (4 of 12 columns), the links on the right (8), no rules
 * between rows; each link reads headline first, outlet and date underneath.
 */
export function PressSection() {
  if (press.length === 0) return null;

  return (
    <section
      id="press"
      className="grid scroll-mt-6 grid-cols-1 gap-6 lg:scroll-mt-12 lg:grid-cols-12 lg:gap-x-6"
    >
      <h2 className="font-serif text-[40px] leading-tight font-normal lg:col-span-4 lg:text-[64px]">
        Press
      </h2>

      <ul className="flex flex-col gap-1 lg:col-span-8 lg:pt-4">
        {press.map((item) => (
          <li key={item.url}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-1 py-3 motion-safe:transition-colors"
            >
              <span className="text-[17px] leading-snug group-hover:text-accent lg:text-[19px]">
                <span lang={item.lang}>{item.title}</span>
                {item.translation && (
                  <span className="text-muted"> ({item.translation})</span>
                )}
              </span>
              <span className="text-[13px] text-muted lg:text-[15px]">
                {item.outlet}
                {item.date ? `, ${item.date}` : ""}{" "}
                <span aria-hidden="true">↗</span>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
