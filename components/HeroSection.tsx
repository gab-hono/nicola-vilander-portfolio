import Image from "next/image";
import { HERO_ID } from "@/content/navigation";
import { site } from "@/content/site";

/** "Nícola Iris" + "Vilander-Gajardo": the surname never breaks at its hyphen. */
const nameParts = site.fullName.split(" ");
const SURNAME = nameParts.pop() ?? "";
const GIVEN_NAMES = nameParts.join(" ");

/**
 * Direction B ("Escena"): the portrait fills the first screen, edge to edge, under the
 * transparent top bar, with the name and roles over it.
 *
 * Legibility: on wide screens the portrait is cropped so that bright hair and skin can land
 * behind the text, so a shade darkens the photo where the text sits and fades out towards
 * the face: from the top on mobile (text at the top), from the left on desktop (text on the
 * left). Worst case, a white pixel at the end of the name on desktop (about 65% across)
 * ends up near #828282 under the shade: 3.2:1 against the foreground, enough for text this
 * large. The roles, smaller, stay in the darker part, under the name.
 *
 * Mobile: the name scales with the screen (clamp) so "Vilander-Gajardo" fits on one line
 * down to a 320px screen (Rosarivo: 8.19em wide, 34px × 8.19 = 278px < 280px; 10.5vw keeps it under
 * the column from 320px up).
 */
export function HeroSection() {
  const image = site.heroImage;

  return (
    <section
      id={HERO_ID}
      aria-label="Introduction"
      className="relative isolate flex h-svh min-h-[36rem] flex-col bg-surface"
    >
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          className="-z-20 object-cover"
          style={image.position ? { objectPosition: image.position } : undefined}
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-background/80 via-background/40 via-45% to-transparent lg:bg-linear-to-r lg:from-background/85 lg:via-background/55 lg:via-60% lg:to-background/30"
      />

      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 px-5 pt-[calc(var(--header-height)+1.5rem)] lg:gap-6 lg:px-10 lg:pt-[calc(var(--header-height)+3rem)]">
        <h1 className="max-w-4xl font-serif text-[clamp(2.125rem,10.5vw,2.75rem)] leading-[1.02] font-normal text-balance lg:text-[88px] lg:leading-[0.98] min-[1440px]:text-[104px]">
          {GIVEN_NAMES} <span className="whitespace-nowrap">{SURNAME}</span>
        </h1>
        <p className="text-[15px] lg:text-[17px]">
          {site.roles.map((role) => (
            <span key={role} className="block">
              {role}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
