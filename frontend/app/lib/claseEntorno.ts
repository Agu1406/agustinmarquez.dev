import { getClase } from "./clases";

export type ClaseEntornoEnlace = {
  label: string;
  href: string;
  /** Texto breve bajo el enlace. */
  text: string;
  /** Variante visual del botón (JDK Corretto, descarga de carpetas, resto). */
  brand?: "corretto" | "folders" | "site";
};

export type ClaseEntorno = {
  nombre: string;
  /** H2 de la franja (SEO on-page). */
  titulo: string;
  /** Párrafo introductorio. */
  lead: string;
  /** Runtime / toolchain del lenguaje. */
  descargas: readonly ClaseEntornoEnlace[];
  /** IntelliJ IDEA (Java / JavaFX). */
  intellij: boolean;
  /** ZIP del árbol de carpetas de clase (solo Java). */
  esqueleto: ClaseEntornoEnlace | null;
};

/** Enlaces comunes a todas las fichas de lenguaje. */
export const ENTORNO_COMUN = {
  vscode: {
    label: "Visual Studio Code",
    href: "https://code.visualstudio.com/",
    text: "Editor gratuito de Microsoft, multilenguaje y personalizable. Enlace oficial.",
  },
  liveShare: {
    label: "Live Share",
    href: "https://marketplace.visualstudio.com/items?itemName=MS-vsliveshare.vsliveshare",
    text: "Extensión de Visual Studio Code para conectar al profesor y al alumno en una sesión grupal de programación.",
  },
  intellij: {
    label: "IntelliJ IDEA",
    href: "https://www.jetbrains.com/idea/download/",
    text: "IDE freemium de JetBrains. Incluye Code With Me para sesiones compartidas entre profesor y alumno.",
  },
} as const satisfies Record<string, ClaseEntornoEnlace>;

const MINGW: ClaseEntornoEnlace = {
  label: "MinGW-w64 (WinLibs)",
  href: "https://winlibs.com/",
  text: "Compilador g++ / gcc para Windows. Descomprime y añade bin al PATH.",
  brand: "site",
};

const NODE: ClaseEntornoEnlace = {
  label: "Node.js LTS",
  href: "https://nodejs.org/",
  text: "Runtime de JavaScript. Instala la versión LTS marcada en la web.",
  brand: "site",
};

const CORRETTO_21: ClaseEntornoEnlace = {
  label: "Amazon Corretto 21",
  href: "https://docs.aws.amazon.com/corretto/latest/corretto-21-ug/downloads-list.html",
  text: "JDK 21 LTS. Elige tu sistema en la página de Amazon. Tras instalar, comprueba java -version.",
  brand: "corretto",
};

const CORRETTO_25: ClaseEntornoEnlace = {
  label: "Amazon Corretto 25",
  href: "https://docs.aws.amazon.com/corretto/latest/corretto-25-ug/downloads-list.html",
  text: "JDK 25 LTS. Elige tu sistema en la página de Amazon. Tras instalar, comprueba java -version.",
  brand: "corretto",
};

const ESQUELETO_JAVA: ClaseEntornoEnlace = {
  label: "Estructura de carpetas",
  href: "/api/clases/java/esqueleto/zip",
  text: "El corazón de las carpetas de clase: teoría, ejercicios y prácticas ordenados por evaluaciones y unidades. Descárgalo y úsalo como base del proyecto.",
  brand: "folders",
};

/** Descargas por slug de lenguaje. */
const DESCARGAS_POR_SLUG: Readonly<
  Record<string, readonly ClaseEntornoEnlace[]>
> = {
  java: [CORRETTO_21, CORRETTO_25],
  javafx: [CORRETTO_21, CORRETTO_25],
  python: [
    {
      label: "Python",
      href: "https://www.python.org/downloads/",
      text: "Instalador oficial. En Windows marca la casilla de añadir al PATH.",
      brand: "site",
    },
  ],
  c: [MINGW],
  cpp: [MINGW],
  csharp: [
    {
      label: ".NET SDK",
      href: "https://dotnet.microsoft.com/download",
      text: "SDK de .NET para compilar y ejecutar C#.",
      brand: "site",
    },
  ],
  javascript: [NODE],
  react: [NODE],
  php: [
    {
      label: "PHP",
      href: "https://www.php.net/downloads.php",
      text: "Binarios oficiales. En Windows también sirve windows.php.net.",
      brand: "site",
    },
  ],
  sql: [
    {
      label: "MySQL Community",
      href: "https://dev.mysql.com/downloads/mysql/",
      text: "Servidor MySQL para practicar consultas en local.",
      brand: "site",
    },
  ],
  linux: [
    {
      label: "Ubuntu Desktop",
      href: "https://ubuntu.com/download/desktop",
      text: "Distro habitual en clase. La práctica es en terminal.",
      brand: "site",
    },
  ],
  android: [
    {
      label: "Android Studio",
      href: "https://developer.android.com/studio",
      text: "IDE oficial con emulador y SDK de Android.",
      brand: "site",
    },
  ],
  flutter: [
    {
      label: "Flutter (instalación)",
      href: "https://docs.flutter.dev/get-started/install",
      text: "Guía oficial de instalación del SDK de Flutter y Dart.",
      brand: "site",
    },
  ],
};

const LEAD_JAVA =
  "Descarga e instala una versión LTS estable de Java (21 o 25) y elige un IDE para las clases. Recomendamos Visual Studio Code por su flexibilidad y personalización; si lo prefieres, puedes usar IntelliJ IDEA. No recomendamos NetBeans ni Eclipse para estas clases: no encajan con las herramientas de sesión compartida que usamos (Live Share en VS Code o Code With Me en IntelliJ).";

/**
 * Datos de la franja de entorno / instalación.
 * Solo lenguajes (`grupo === "Lenguaje"`); materias → null.
 */
export function getClaseEntorno(slug: string): ClaseEntorno | null {
  const clase = getClase(slug);
  if (!clase || clase.grupo !== "Lenguaje") return null;

  const descargas = DESCARGAS_POR_SLUG[slug];
  if (!descargas?.length) return null;

  const esJava = slug === "java" || slug === "javafx";

  return {
    nombre: clase.nombre,
    titulo: esJava
      ? "Instalar Java JDK e IDE"
      : `Instalar ${clase.nombre} e IDE`,
    lead: esJava
      ? LEAD_JAVA
      : `Instala lo necesario para ejecutar ${clase.nombre} en tu máquina. En clase usamos Visual Studio Code y la extensión Live Share para escribir juntos.`,
    descargas,
    intellij: esJava,
    esqueleto: slug === "java" ? ESQUELETO_JAVA : null,
  };
}
