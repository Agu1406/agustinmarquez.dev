import Image from "next/image";
import type { ReactNode } from "react";

type HomePanelProps = {
  id?: string;
  labelledBy: string;
  dark?: boolean;
  /** Imagen a la izquierda, texto a la derecha (desktop). */
  reverse?: boolean;
  /**
   * Foto/shot a sangre: alto de franja + lateral exterior (como hero).
   * Ignorado en logo/type.
   */
  bleed?: boolean;
  image: {
    src: string;
    alt: string;
    /** Logo/type: contain. shot: captura 16:10. photo: 4:3 cover. */
    kind?: "photo" | "logo" | "type" | "shot";
  };
  className?: string;
  children: ReactNode;
};

/**
 * Franja de portada o hub: texto e imagen a lados opuestos.
 * Fondo papel u oscuro; en móvil se apila (imagen arriba).
 * Shots sin clip diagonal; fotos (Sobre) mantienen diagonal.
 *
 * @author Agu1406
 * @since 27/11/2026
 * @version 1.2.0
 */
export function HomePanel({
  id,
  labelledBy,
  dark = false,
  reverse = false,
  bleed = false,
  image,
  className = "",
  children,
}: HomePanelProps) {
  const isLogo = image.kind === "logo" || image.kind === "type";
  const isShot = image.kind === "shot";
  const isPhoto = image.kind === "photo" || (!image.kind && !isLogo && !isShot);
  const useBleed = bleed && !isLogo;

  const bandClass = [
    dark ? "s-band s-band-dark" : "s-band",
    useBleed ? "s-panel-bleed" : null,
    useBleed && reverse ? "s-panel-bleed--reverse" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const imageClass = [
    "object-cover",
    isPhoto ? "s-panel-photo--portrait" : "object-top",
  ]
    .filter(Boolean)
    .join(" ");

  const media = isLogo ? (
    // SVG locales: <img> evita restricciones de next/image con SVG.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={image.src} alt={image.alt} width={480} height={360} />
  ) : (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className={imageClass}
    />
  );

  if (useBleed) {
    const mediaClass = [
      "s-panel-media",
      "s-panel-media--diagonal",
      isShot ? "s-panel-shot" : null,
      isPhoto ? "s-panel-media--photo" : null,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <section
        id={id}
        aria-labelledby={labelledBy}
        data-home="panel"
        className={bandClass}
      >
        <div className="s-panel-bleed-grid">
          <div className="s-panel-copy">{children}</div>
          <div className={mediaClass}>{media}</div>
        </div>
      </section>
    );
  }

  const splitClass = reverse
    ? "s-panel-split s-panel-split-reverse"
    : "s-panel-split";
  /* Shots: sin diagonal. Fotos/resto: diagonal. */
  const mediaClass = isLogo
    ? "s-panel-media s-panel-logo"
    : isShot
      ? "s-panel-media s-panel-shot"
      : "s-panel-media s-panel-media--diagonal";

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-home="panel"
      className={bandClass}
    >
      <div className={`s-band-inner s-band-inner--5xl ${splitClass}`}>
        <div className="s-panel-copy">{children}</div>
        <div className={mediaClass}>{media}</div>
      </div>
    </section>
  );
}
