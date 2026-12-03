import { researchProjects } from "@/data/research";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Tag } from "@/components/ui/Tag";

export function Research() {
  return (
    <SectionWrapper id="research">
      <h2 className="text-2xl font-bold tracking-tight text-foreground">
        Research
      </h2>
      <div className="mt-8 space-y-8">
        {researchProjects.map((project) => {
          const href = project.paperUrl ?? project.codeUrl;
          const baseClass =
            "rounded-xl border border-border bg-card p-6";
          const inner = (
            <>
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-semibold text-foreground">
                  {project.title}
                </h3>
                <div className="flex shrink-0 items-center gap-2">
                  {project.status === "unpublished" && (
                    <span className="rounded-full bg-foreground/5 px-2.5 py-0.5 text-xs font-medium text-muted">
                      Unpublished
                    </span>
                  )}
                  {project.status === "in-progress" && (
                    <span className="rounded-full bg-foreground/5 px-2.5 py-0.5 text-xs font-medium text-muted">
                      Publication Pending
                    </span>
                  )}
                  <span className="rounded-full bg-foreground/5 px-2.5 py-0.5 text-xs font-medium text-muted">
                    {project.year}
                  </span>
                </div>
              </div>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </>
          );

          return href ? (
            <a
              key={project.title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${baseClass} block transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-foreground/20`}
            >
              {inner}
            </a>
          ) : (
            <article key={project.title} className={baseClass}>
              {inner}
            </article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
