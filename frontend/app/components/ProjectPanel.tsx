import { PROJECTS } from "../lib/site";
import { HomePanel } from "./HomePanel";
import { StackMarquee } from "./StackMarquee";

type Project = (typeof PROJECTS)[number];

type ProjectPanelProps = {
  project: Project;
  index: number;
};

/**
 * Franja de un proyecto del portfolio: copy + captura vía HomePanel.
 *
 * @author Agu1406
 * @since 29/11/2026
 * @version 1.0.0
 */
export function ProjectPanel({ project, index }: ProjectPanelProps) {
  /* Home C–O–C…: tras proceso clara, el 1.º proyecto es oscuro. */
  const dark = index % 2 === 0;
  const reverse = index % 2 === 0;
  const titleId = `titulo-proyecto-${index}`;
  const host = project.url
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");

  return (
    <HomePanel
      id={index === 0 ? "proyectos" : undefined}
      labelledBy={titleId}
      dark={dark}
      reverse={reverse}
      image={project.image}
      className="scroll-mt-16 s-band--flush"
    >
      <p className="s-muted s-mono text-sm tracking-wider">
        {String(index + 1).padStart(2, "0")} · {host}
      </p>
      <h2
        id={titleId}
        className="mt-3 text-3xl font-bold tracking-tight md:text-4xl"
      >
        {project.name}
      </h2>
      <p className="s-muted mt-4 text-lg leading-relaxed">
        {project.description}
      </p>
      <StackMarquee items={project.stack} className="mt-3" />
      <p className="mt-6">
        <a
          href={project.url}
          target="_blank"
          rel={
            project.nofollow
              ? "noopener noreferrer nofollow"
              : "noopener noreferrer"
          }
          className="s-btn"
        >
          ¡Visitar el sitio!
          <span className="sr-only">
            {" "}
            ({host}, se abre en una pestaña nueva)
          </span>
        </a>
      </p>
    </HomePanel>
  );
}
