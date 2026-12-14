import type { CSSProperties } from "react";
import type { Project } from "@/content/types";
import { MediaImage } from "./MediaImage";
import { RichText } from "./RichText";
import { TextLists } from "./TextLists";
import { VideoEmbed } from "./VideoEmbed";

/** Lead image: 8 of 12 columns in the 1280px column on desktop, full width on mobile. */
const LEAD_SIZES = "(min-width: 1024px) min(66vw, 800px), calc(100vw - 40px)";

/** Wide lead image: the full 1280px column on desktop, full width on mobile. */
const WIDE_LEAD_SIZES = "(min-width: 1024px) min(100vw, 1280px), calc(100vw - 40px)";

/** Gallery: 3 columns across the 1280px column on desktop, 2 on mobile. */
const GALLERY_SIZES = "(min-width: 1024px) min(31vw, 384px), calc((100vw - 52px) / 2)";

type ProjectArticleProps = {
  project: Project;
  /** Every other work puts its image on the right (desktop only). */
  reverse?: boolean;
};

/**
 * Direction B ("Escena"): a large lead image beside a narrow text column, sides
 * alternating from one work to the next; gallery and videos run underneath across the
 * full width. The work's accent colour (from its photo) marks its title and the rule
 * above the text; black-and-white work keeps the foreground colour.
 * A "wide" work (panoramic lead image) shows the image across the full width at its own
 * proportions, with the text underneath.
 */
export function ProjectArticle({ project, reverse = false }: ProjectArticleProps) {
  const { slug, title, years, role, description, lists, leadImage, leadLayout, gallery, videos, credits, accent } =
    project;
  const wide = leadLayout === "wide";

  const titleId = `${slug}-title`;
  const accentStyle = accent ? ({ "--work-accent": accent } as CSSProperties) : undefined;
  const titleColor = accent ? "text-(--work-accent)" : "text-foreground";
  const ruleColor = accent ? "border-(--work-accent)" : "border-foreground";

  // Desktop placement: image and text share the first row, swapped on reverse.
  // Wide: image on its own full row, text below it on the left.
  const imagePlacement = wide
    ? "lg:col-span-12"
    : reverse
      ? "lg:col-span-8 lg:col-start-5 lg:row-start-1"
      : "lg:col-span-8 lg:col-start-1 lg:row-start-1";
  const textPlacement = !leadImage || wide
    ? "lg:col-span-8"
    : reverse
      ? "lg:col-span-4 lg:col-start-1 lg:row-start-1"
      : "lg:col-span-4 lg:col-start-9 lg:row-start-1";

  return (
    <article
      id={slug}
      aria-labelledby={titleId}
      style={accentStyle}
      className="grid scroll-mt-6 grid-cols-1 gap-6 lg:scroll-mt-12 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-10"
    >
      {/* A work without a lead image (e.g. Listening Southward) shows text only, no placeholder. */}
      {leadImage && (
        <MediaImage
          image={leadImage}
          placeholderLabel={`lead image, ${title}`}
          className={wide ? "" : "aspect-4/3 lg:aspect-3/2"}
          figureClassName={imagePlacement}
          sizes={wide ? WIDE_LEAD_SIZES : LEAD_SIZES}
          naturalRatio={wide}
        />
      )}

      <div
        className={`flex flex-col gap-5 border-t-[6px] pt-5 ${wide ? "" : "lg:self-end"} ${ruleColor} ${textPlacement}`}
      >
        <header className="flex flex-col gap-2">
          <h3
            id={titleId}
            className={`font-serif text-[30px] leading-[1.1] font-normal lg:text-[40px] ${titleColor}`}
          >
            {title}
          </h3>
          <p className="text-[14px] text-muted lg:text-[15px]">
            {years}
            {role && ` · ${role}`}
          </p>
        </header>
        {/* A blank line in the description ("\n\n") starts a new paragraph. */}
        {description.split("\n\n").map((paragraph) => (
          <p key={paragraph}>
            <RichText text={paragraph} />
          </p>
        ))}
        <TextLists lists={lists} />
        {credits && <p className="text-[13px] text-muted">{credits}</p>}
      </div>

      {(gallery.length > 0 || videos.length > 0) && (
        <div className="flex flex-col gap-6 lg:col-span-12">
          {gallery.length > 0 && (
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-6">
              {gallery.map((image) => (
                <MediaImage
                  key={image.src.src}
                  image={image}
                  placeholderLabel={image.alt}
                  className="aspect-4/3"
                  sizes={GALLERY_SIZES}
                />
              ))}
            </div>
          )}
          {videos.length > 0 && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {videos.map((video) => (
                <VideoEmbed key={`${video.provider}-${video.id}`} video={video} />
              ))}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
