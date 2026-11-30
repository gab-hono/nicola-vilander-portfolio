import { projects } from "@/content/projects";
import { ProjectArticle } from "./ProjectArticle";

export function WorksSection() {
  return (
    <section
      id="works"
      className="flex scroll-mt-6 flex-col gap-16 lg:scroll-mt-12 lg:gap-24"
    >
      <div className="flex flex-col gap-6 lg:gap-10">
        <h2 className="font-serif text-[40px] leading-tight font-normal lg:text-[64px]">
          Works
        </h2>

        {/* Index: two columns on desktop (8 works = 4 rows per column), no rules between rows. */}
        <nav aria-label="Works index">
          <ol className="grid grid-cols-1 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-4 lg:gap-x-12">
            {projects.map((project) => (
              <li key={project.slug}>
                <a
                  href={`#${project.slug}`}
                  className="flex min-h-11 items-baseline gap-4 py-2 hover:text-accent motion-safe:transition-colors"
                >
                  <span className="flex-1 font-serif text-lg lg:text-2xl">
                    {project.title}
                  </span>
                  <span className="shrink-0 text-[13px] whitespace-nowrap text-muted lg:text-[15px]">
                    {project.years}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div className="flex flex-col gap-24 lg:gap-36">
        {projects.map((project, index) => (
          <ProjectArticle key={project.slug} project={project} reverse={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
