import { getClase } from "./clases";

export type ClaseEntornoBrand =
  | "corretto"
  | "folders"
  | "site"
  | "python"
  | "mingw"
  | "msvc"
  | "intellij"
  | "vs"
  | "pycharm";

export type ClaseEntornoEnlace = {
  label: string;
  href: string;
  /** Texto breve bajo el enlace. */
  text: string;
  /** Variante visual del botón. */
  brand?: ClaseEntornoBrand;
};

export type ClaseEntorno = {
  nombre: string;
  /** H2 de la franja (SEO on-page). */
  titulo: string;
  /** Párrafo introductorio. */
  lead: string;
  /** Runtime / toolchain del lenguaje (2 entradas en Java/C++/Python). */
  descargas: readonly ClaseEntornoEnlace[];
  /** ZIP del árbol de carpetas de clase. */
  esqueleto: ClaseEntornoEnlace | null;
  /** IDE alternativo (IntelliJ / VS Community / PyCharm). */
  ideAlt: ClaseEntornoEnlace | null;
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
} as const satisfies Record<string, ClaseEntornoEnlace>;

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

const MINGW: ClaseEntornoEnlace = {
  label: "MinGW-w64 (WinLibs)",
  href: "https://winlibs.com/",
  text: "Compilador g++ / gcc para Windows. Descomprime y añade bin al PATH.",
  brand: "mingw",
};

const MSVC_BUILD_TOOLS: ClaseEntornoEnlace = {
  label: "MSVC Build Tools",
  href: "https://visualstudio.microsoft.com/visual-cpp-build-tools/",
  text: "Herramientas de compilación C++ de Microsoft (cl). Alternativa oficial a MinGW en Windows.",
  brand: "msvc",
};

const PYTHON_312: ClaseEntornoEnlace = {
  label: "Python 3.12",
  href: "https://www.python.org/downloads/release/python-31210/",
  text: "Python 3.12 LTS de mantenimiento. En Windows marca la casilla de añadir al PATH.",
  brand: "python",
};

const PYTHON_313: ClaseEntornoEnlace = {
  label: "Python 3.13",
  href: "https://www.python.org/downloads/release/python-3133/",
  text: "Python 3.13 estable actual. En Windows marca la casilla de añadir al PATH.",
  brand: "python",
};

const NODE: ClaseEntornoEnlace = {
  label: "Node.js LTS",
  href: "https://nodejs.org/",
  text: "Runtime de JavaScript. Instala la versión LTS marcada en la web.",
  brand: "site",
};

function esqueletoEnlace(slug: "java" | "cpp" | "python"): ClaseEntornoEnlace {
  return {
    label: "Estructura de carpetas",
    href: `/api/clases/${slug}/esqueleto/zip`,
    text: "El corazón de las carpetas de clase: teoría, ejercicios y prácticas ordenados por evaluaciones. Descárgalo y úsalo como base del proyecto.",
    brand: "folders",
  };
}

const IDE_INTELLIJ: ClaseEntornoEnlace = {
  label: "IntelliJ IDEA",
  href: "https://www.jetbrains.com/idea/download/",
  text: "IDE freemium de JetBrains. Incluye Code With Me para sesiones compartidas entre profesor y alumno.",
  brand: "intellij",
};

const IDE_VS_COMMUNITY: ClaseEntornoEnlace = {
  label: "Visual Studio Community",
  href: "https://visualstudio.microsoft.com/vs/community/",
  text: "IDE gratuito de Microsoft para C++ en Windows. Alternativa a VS Code si prefieres el ecosistema Visual Studio.",
  brand: "vs",
};

const IDE_PYCHARM: ClaseEntornoEnlace = {
  label: "PyCharm",
  href: "https://www.jetbrains.com/pycharm/download/",
  text: "IDE de JetBrains para Python. Núcleo gratuito tras la prueba; alternativa a VS Code.",
  brand: "pycharm",
};

/** Descargas por slug de lenguaje. */
const DESCARGAS_POR_SLUG: Readonly<
  Record<string, readonly ClaseEntornoEnlace[]>
> = {
  java: [CORRETTO_21, CORRETTO_25],
  javafx: [CORRETTO_21, CORRETTO_25],
  python: [PYTHON_312, PYTHON_313],
  c: [MINGW],
  cpp: [MINGW, MSVC_BUILD_TOOLS],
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

const LEAD_CPP =
  "Instala un compilador C++ estable (MinGW-w64 o MSVC Build Tools) y elige un IDE. Recomendamos Visual Studio Code con Live Share; si lo prefieres en Windows, Visual Studio Community. Descarga también la estructura de carpetas de clase.";

const LEAD_PYTHON =
  "Instala Python 3.12 o 3.13 (versiones estables habituales) y elige un IDE. Recomendamos Visual Studio Code con Live Share; si lo prefieres, PyCharm. Descarga también la estructura de carpetas de clase.";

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
  const esCpp = slug === "cpp";
  const esPython = slug === "python";

  let titulo = `Instalar ${clase.nombre} e IDE`;
  let lead = `Instala lo necesario para ejecutar ${clase.nombre} en tu máquina. En clase usamos Visual Studio Code y la extensión Live Share para escribir juntos.`;
  let esqueleto: ClaseEntornoEnlace | null = null;
  let ideAlt: ClaseEntornoEnlace | null = null;

  if (esJava) {
    titulo = "Instalar Java JDK e IDE";
    lead = LEAD_JAVA;
    esqueleto = esqueletoEnlace("java");
    ideAlt = IDE_INTELLIJ;
  } else if (esCpp) {
    titulo = "Instalar C++ e IDE";
    lead = LEAD_CPP;
    esqueleto = esqueletoEnlace("cpp");
    ideAlt = IDE_VS_COMMUNITY;
  } else if (esPython) {
    titulo = "Instalar Python e IDE";
    lead = LEAD_PYTHON;
    esqueleto = esqueletoEnlace("python");
    ideAlt = IDE_PYCHARM;
  }

  return {
    nombre: clase.nombre,
    titulo,
    lead,
    descargas,
    esqueleto,
    ideAlt,
  };
}
