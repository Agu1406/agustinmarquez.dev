import Image from "next/image";
import {
  BRIEFING_FASES,
  BRIEFING_UI,
} from "../lib/briefing";
import { HERO_IMAGES, SITE } from "../lib/site";
import { SiteAviso } from "./SiteAviso";

type Props = {
  step: number;
  titleId?: string;
  className?: string;
};

/**
 * Panel tinta junto al briefing: foto, recorrido de fases y atajos de contacto.
 *
 * @author Agu1406
 * @since 18/12/2026
 * @version 1.0.0
 */
export function BriefingCompanion({
  step,
  titleId = "titulo-briefing-companion",
  className = "s-consulta-companion s-briefing-companion",
}: Props) {
  const image = HERO_IMAGES.contacto;

  return (
    <SiteAviso
      chrome="ventana"
      className={className}
      titleId={titleId}
      title={BRIEFING_UI.companionTitle}
    >
      <div className="s-briefing-companion-media">
        <Image
          src={image.src}
          alt={image.alt}
          width={640}
          height={400}
          className="s-briefing-companion-img"
          sizes="(min-width: 768px) 28vw, 90vw"
        />
      </div>

      <p className="s-briefing-companion-intro">{BRIEFING_UI.companionIntro}</p>

      <ol
        className="s-briefing-progress-list s-briefing-companion-list"
        aria-label={BRIEFING_UI.progressAria}
      >
        {BRIEFING_FASES.map((f, i) => (
          <li
            key={f.id}
            className={
              i === step
                ? "s-briefing-progress-item s-briefing-progress-item--current"
                : i < step
                  ? "s-briefing-progress-item s-briefing-progress-item--done"
                  : "s-briefing-progress-item"
            }
            aria-current={i === step ? "step" : undefined}
          >
            <span className="s-briefing-progress-num" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="s-briefing-progress-label">{f.title}</span>
          </li>
        ))}
      </ol>

      <div className="s-consulta-companion-btns">
        <a href={`mailto:${SITE.email}`} className="s-btn-secondary">
          {BRIEFING_UI.companionMailCta}
        </a>
        <a href={SITE.whatsappUrl} className="s-btn">
          {BRIEFING_UI.companionWaCta}
        </a>
      </div>
    </SiteAviso>
  );
}
