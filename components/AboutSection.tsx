import { about } from "@/content/about";
import type { AboutBlock } from "@/content/types";
import { MediaImage } from "./MediaImage";
import { RichText } from "./RichText";
import { TextLists } from "./TextLists";

/** 7 of 12 columns in the 1280px column on desktop, full width on mobile. */
const WIDE_SIZES = "(min-width: 1024px) min(58vw, 700px), calc(100vw - 40px)";
/** 5 of 12 columns. */
const NARROW_SIZES = "(min-width: 1024px) min(41vw, 490px), calc(100vw - 40px)";

type BlockProps = {
  block: AboutBlock;
  placeholderLabel: string;
  imageClassName: string;
  /** Image on the right on desktop. */
  reverse?: boolean;
};

/**
 * Same composition as a work (direction B): a large image beside a narrow text column under
 * a thick rule, sides alternating. The rule stays in the foreground colour: the per-work
 * colours belong to the works. The practice photo is a portrait, so it keeps 4:5 on desktop too.
 */
function ImageTextBlock({ block, placeholderLabel, imageClassName, reverse = false }: BlockProps) {
  const imagePlacement = reverse ? "lg:col-span-7 lg:col-start-6 lg:row-start-1" : "lg:col-span-7 lg:col-start-1 lg:row-start-1";
  const textPlacement = reverse ? "lg:col-span-4 lg:col-start-1 lg:row-start-1" : "lg:col-span-4 lg:col-start-9 lg:row-start-1";

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-x-6">
      <MediaImage
        image={block.image}
        placeholderLabel={placeholderLabel}
        className={imageClassName}
        figureClassName={imagePlacement}
        sizes={WIDE_SIZES}
      />
      <div className={`flex flex-col gap-5 border-t-[6px] border-foreground pt-5 lg:self-end ${textPlacement}`}>
        <h3 className="font-serif text-[30px] leading-[1.1] font-normal lg:text-[40px]">{block.title}</h3>
        <p>
          <RichText text={block.body} />
        </p>
        <TextLists lists={block.lists} />
        {block.credits && <p className="text-[13px] text-muted">{block.credits}</p>}
      </div>
    </div>
  );
}

/*
 * Every grid declares grid-cols-1 on mobile: an implicit grid track is "auto" and can grow
 * past the screen with its widest item; repeat(1, minmax(0, 1fr)) caps it to the container.
 */
export function AboutSection() {
  const { bio, bioImage, linesOfInquiry, practice, research } = about;

  return (
    <section
      id="about"
      className="flex scroll-mt-6 flex-col gap-16 lg:scroll-mt-12 lg:gap-28"
    >
      {/* Bio: large text beside the image, both under the section title. */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-10">
        <h2 className="font-serif text-[40px] leading-tight font-normal lg:col-span-12 lg:text-[64px]">
          About
        </h2>
        <p className="text-lg leading-[1.55] lg:col-span-7 lg:text-[22px]">{bio}</p>
        <MediaImage
          image={bioImage}
          placeholderLabel="still from Action is Overtaken"
          className="aspect-4/3"
          figureClassName="lg:col-span-4 lg:col-start-9"
          sizes={NARROW_SIZES}
        />
      </div>

      {/* Lines of inquiry: one large running line in the title face, full width. */}
      <div className="flex flex-col gap-4">
        <h3 className="text-[15px] font-medium text-muted lg:text-base">Lines of inquiry</h3>
        <ul className="flex flex-wrap font-serif text-[24px] leading-[1.35] lg:text-[40px] lg:leading-[1.25]">
          {linesOfInquiry.map((line, index) => (
            <li key={line}>
              {line}
              {index < linesOfInquiry.length - 1 && (
                <span aria-hidden="true" className="px-2 text-muted lg:px-3">
                  ·
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <ImageTextBlock
        block={practice}
        placeholderLabel="Nícola singing (Pam Berry)"
        imageClassName="aspect-4/5"
      />
      <ImageTextBlock
        block={research}
        placeholderLabel="research"
        imageClassName="aspect-4/3 lg:aspect-3/2"
        reverse
      />
    </section>
  );
}
