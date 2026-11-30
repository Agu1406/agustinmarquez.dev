import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pie = ` * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>`;

function write(rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.replace(/\n{3,}/g, "\n\n"), "utf8");
}

function pair(baseRel, pkg, name, objetivo, solucion, body, throwsClause = "") {
  write(
    `${baseRel}/ejercicios/pendientes/${name}_Pendiente.java`,
    `package ${pkg}.ejercicios.pendientes;

/**
 * OBJETIVO: ${objetivo}
 *
${pie}
 */
public class ${name}_Pendiente {
    public static void main(String[] args)${throwsClause} {
        // TODO
    }
}
`,
  );
  write(
    `${baseRel}/ejercicios/resueltos/${name}_Resuelto.java`,
    `package ${pkg}.ejercicios.resueltos;

/**
 * OBJETIVO: ${objetivo}
 *
 * SOLUCIÓN: ${solucion}
 *
${pie}
 */
public class ${name}_Resuelto {
${body}
}
`,
  );
}

const gui = "src/ev2/ut5_pooexcepcionesio/u04guieventosbasico";
const guiPkg = "ev2.ut5_pooexcepcionesio.u04guieventosbasico";

pair(
  gui,
  guiPkg,
  "E01_IdeaDeEvento",
  "Simula un evento de clic y reacciona.",
  "Un String es el evento; un if reacciona.",
  `    public static void main(String[] args) {
        String nombreEvento = "CLICK_BOTON";
        if (nombreEvento.equals("CLICK_BOTON")) {
            System.out.println("Reaccion: abrir ventana");
        }
    }`,
);
pair(
  gui,
  guiPkg,
  "E02_ListenerRunnable",
  "Usa Runnable como listener de un boton.",
  "Se guarda el listener y se llama run().",
  `    public static void main(String[] args) {
        Runnable alPulsar = () -> System.out.println("Boton pulsado");
        alPulsar.run();
    }`,
);
pair(
  gui,
  guiPkg,
  "E03_FlujoClick",
  "Imprime el flujo origen -> evento -> listener.",
  "Tres println en orden.",
  `    public static void main(String[] args) {
        System.out.println("1 origen: BotonAceptar");
        System.out.println("2 evento: ActionEvent");
        System.out.println("3 listener: guardarDatos()");
    }`,
);
pair(
  gui,
  guiPkg,
  "E04_SepararModeloVista",
  "Separa modelo (dato) y vista (mensaje).",
  "Variable del modelo y println de la vista.",
  `    public static void main(String[] args) {
        String nombreModelo = "Ana";
        System.out.println("Vista muestra: " + nombreModelo);
    }`,
);
pair(
  gui,
  guiPkg,
  "E05_CallbackSimple",
  "Invoca un callback Runnable pasado a un metodo.",
  "Metodo estatico recibe Runnable y llama run().",
  `    public static void main(String[] args) {
        avisar(() -> System.out.println("callback ok"));
    }

    static void avisar(Runnable callback) {
        callback.run();
    }`,
);
pair(
  gui,
  guiPkg,
  "E06_ListaObservadores",
  "Varios observadores Runnable reaccionan al mismo evento.",
  "Lista de Runnable; al emitir, se recorren.",
  `    public static void main(String[] args) {
        java.util.List<Runnable> observadores = new java.util.ArrayList<>();
        observadores.add(() -> System.out.println("Log: evento"));
        observadores.add(() -> System.out.println("UI: refrescar"));
        for (Runnable observador : observadores) {
            observador.run();
        }
    }`,
);
pair(
  gui,
  guiPkg,
  "E07_SinBloquearHilo",
  "Simula trabajo largo en otro hilo para no bloquear el hilo de UI.",
  "Thread + join; luego mensaje del hilo UI.",
  `    public static void main(String[] args) throws InterruptedException {
        Thread trabajo = new Thread(() -> System.out.println("trabajo en segundo plano"));
        trabajo.start();
        trabajo.join();
        System.out.println("hilo UI sigue");
    }`,
  " throws InterruptedException",
);
pair(
  gui,
  guiPkg,
  "E08_EnlaceJavaFxModulo",
  "Recuerda que la UI rica esta en material/javafx/.",
  "Imprime la ruta del modulo hermano.",
  `    public static void main(String[] args) {
        System.out.println("UI rica: material/javafx/");
        System.out.println("Aqui solo practicamos el modelo mental de eventos");
    }`,
);
pair(
  gui,
  guiPkg,
  "E09_FormularioConcepto",
  "Simula validar un formulario (nombre no vacio) antes de enviar.",
  "If sobre isBlank del nombre.",
  `    public static void main(String[] args) {
        String nombre = "Ana";
        if (nombre != null && !nombre.isBlank()) {
            System.out.println("Formulario OK");
        } else {
            System.out.println("Nombre obligatorio");
        }
    }`,
);
pair(
  gui,
  guiPkg,
  "E10_RepasoGuiEventos",
  "Repaso: evento, listener y observadores.",
  "Combina evento + lista de listeners.",
  `    public static void main(String[] args) {
        String evento = "GUARDAR";
        java.util.List<Runnable> listeners = new java.util.ArrayList<>();
        listeners.add(() -> System.out.println("persistir"));
        listeners.add(() -> System.out.println("cerrar dialogo"));
        if (evento.equals("GUARDAR")) {
            for (Runnable listener : listeners) {
                listener.run();
            }
        }
    }`,
);

const spring = "src/ev3/ut8_frameworksspring/u01spring";
const springPkg = "ev3.ut8_frameworksspring.u01spring";

pair(
  spring,
  springPkg,
  "E01_DefinirIoC",
  "Explica IoC imprimiendo quien controla la creacion del objeto.",
  "Mensajes contrastando new manual vs contenedor.",
  `    public static void main(String[] args) {
        System.out.println("Sin IoC: el cliente hace new Servicio()");
        System.out.println("Con IoC: el contenedor crea y entrega el Servicio");
    }`,
);
pair(
  spring,
  springPkg,
  "E02_InyeccionConstructor",
  "Inyecta un repositorio en un servicio por constructor.",
  "Clases internas con DI por constructor.",
  `    public static void main(String[] args) {
        Repositorio repo = new Repositorio();
        Servicio servicio = new Servicio(repo);
        servicio.guardar("dato");
    }

    static class Repositorio {
        void guardar(String valor) {
            System.out.println("repo:" + valor);
        }
    }

    static class Servicio {
        private final Repositorio repositorio;

        Servicio(Repositorio repositorio) {
            this.repositorio = repositorio;
        }

        void guardar(String valor) {
            repositorio.guardar(valor);
        }
    }`,
);
pair(
  spring,
  springPkg,
  "E03_BeanSingleton",
  "Demuestra que el mismo bean se reutiliza (misma instancia).",
  "Mapa como contenedor; dos get del mismo nombre.",
  `    public static void main(String[] args) {
        java.util.Map<String, Object> contenedor = new java.util.HashMap<>();
        Object bean = new Object();
        contenedor.put("servicio", bean);
        Object primero = contenedor.get("servicio");
        Object segundo = contenedor.get("servicio");
        System.out.println(primero == segundo);
    }`,
);
pair(
  spring,
  springPkg,
  "E04_BeanNoRegistrado",
  "Detecta un bean ausente y muestra un mensaje claro.",
  "containsKey antes de get.",
  `    public static void main(String[] args) {
        java.util.Map<String, Object> contenedor = new java.util.HashMap<>();
        String nombre = "pagos";
        if (!contenedor.containsKey(nombre)) {
            System.out.println("Bean no registrado: " + nombre);
        }
    }`,
);
pair(
  spring,
  springPkg,
  "E05_ServicioSaludo",
  "Crea un servicio de saludo y usalo desde main.",
  "Clase estatica con metodo texto().",
  `    public static void main(String[] args) {
        ServicioSaludo saludo = new ServicioSaludo("Hola DAM");
        System.out.println(saludo.texto());
    }

    static class ServicioSaludo {
        private final String mensaje;

        ServicioSaludo(String mensaje) {
            this.mensaje = mensaje;
        }

        String texto() {
            return mensaje;
        }
    }`,
);
pair(
  spring,
  springPkg,
  "E06_RepositorioYServicio",
  "Servicio que lista alumnos usando un repositorio en memoria.",
  "Repo en StringBuilder; servicio delega.",
  `    public static void main(String[] args) {
        RepositorioMemoria repo = new RepositorioMemoria();
        ServicioAlumnos servicio = new ServicioAlumnos(repo);
        servicio.alta("Ana");
        servicio.alta("Luis");
        System.out.println(servicio.listar());
    }

    static class RepositorioMemoria {
        private final StringBuilder datos = new StringBuilder();

        void guardar(String nombre) {
            if (datos.length() > 0) {
                datos.append(", ");
            }
            datos.append(nombre);
        }

        String todos() {
            return datos.toString();
        }
    }

    static class ServicioAlumnos {
        private final RepositorioMemoria repositorio;

        ServicioAlumnos(RepositorioMemoria repositorio) {
            this.repositorio = repositorio;
        }

        void alta(String nombre) {
            repositorio.guardar(nombre);
        }

        String listar() {
            return repositorio.todos();
        }
    }`,
);
pair(
  spring,
  springPkg,
  "E07_MapaComoContenedor",
  "Registra dos beans en un Map y recuperalos.",
  "put/get tipado con cast.",
  `    public static void main(String[] args) {
        java.util.Map<String, Object> contenedor = new java.util.HashMap<>();
        contenedor.put("saludo", "hola");
        contenedor.put("version", 1);
        System.out.println(contenedor.get("saludo"));
        System.out.println(contenedor.get("version"));
    }`,
);
pair(
  spring,
  springPkg,
  "E08_VentajasDI",
  "Lista tres ventajas de la inyeccion de dependencias.",
  "Tres println pedagogicos.",
  `    public static void main(String[] args) {
        System.out.println("1 Facilita tests (dobles/mocks)");
        System.out.println("2 Reduce acoplamiento");
        System.out.println("3 Centraliza la configuracion");
    }`,
);
pair(
  spring,
  springPkg,
  "E09_SinNewEnCliente",
  "El cliente no hace new del servicio: lo pide al mapa.",
  "Contenedor Map; cliente solo get.",
  `    public static void main(String[] args) {
        java.util.Map<String, Object> contenedor = new java.util.HashMap<>();
        contenedor.put("eco", new Eco());
        Eco eco = (Eco) contenedor.get("eco");
        eco.decir("sin new en el cliente");
    }

    static class Eco {
        void decir(String texto) {
            System.out.println(texto);
        }
    }`,
);
pair(
  spring,
  springPkg,
  "E10_RepasoSpring",
  "Repaso IoC + DI + bean en un mini flujo.",
  "Contenedor + servicio inyectado.",
  `    public static void main(String[] args) {
        java.util.Map<String, Object> contenedor = new java.util.HashMap<>();
        contenedor.put("reloj", new Reloj());
        App app = new App((Reloj) contenedor.get("reloj"));
        app.run();
    }

    static class Reloj {
        String ahora() {
            return "tick";
        }
    }

    static class App {
        private final Reloj reloj;

        App(Reloj reloj) {
            this.reloj = reloj;
        }

        void run() {
            System.out.println(reloj.ahora());
        }
    }`,
);

// UT8 repaso
const repaso = "src/ev3/ut8_frameworksspring/u02repaso";
const repasoPkg = "ev3.ut8_frameworksspring.u02repaso";
const repasoItems = [
  ["E01_ChecklistIoC", "Imprime un checklist de IoC (3 puntos).", "Tres println."],
  ["E02_DiVsNew", "Contrasta DI frente a new directo.", "Dos mensajes."],
  ["E03_CapaServicio", "Servicio que solo orquesta (delega).", "Servicio llama a repo."],
  ["E04_CapaRepositorio", "Repositorio en memoria con add/list.", "ArrayList interno."],
  ["E05_CicloVidaBean", "Simula create-use-destroy de un bean.", "Tres fases impresas."],
  ["E06_ConfigPorMapa", "Configura valores en un Map de propiedades.", "get de claves."],
  ["E07_ErrorBeanFaltante", "Falla claro si falta un bean.", "containsKey."],
  ["E08_VentajasTesting", "Por que DI ayuda a testear.", "Dos println."],
  ["E09_CompararConSpring", "Que anade Spring frente a este mapa casero.", "Tres println."],
  ["E10_RepasoUt8", "Mini app con Map + servicio inyectado.", "Flujo completo."],
];

for (const [name, obj, sol] of repasoItems) {
  if (name === "E03_CapaServicio") {
    pair(
      repaso,
      repasoPkg,
      name,
      obj,
      sol,
      `    public static void main(String[] args) {
        Repo repo = new Repo();
        Servicio servicio = new Servicio(repo);
        servicio.ejecutar();
    }

    static class Repo {
        void guardar() {
            System.out.println("repo ok");
        }
    }

    static class Servicio {
        private final Repo repo;
        Servicio(Repo repo) { this.repo = repo; }
        void ejecutar() { repo.guardar(); }
    }`,
    );
  } else if (name === "E04_CapaRepositorio") {
    pair(
      repaso,
      repasoPkg,
      name,
      obj,
      sol,
      `    public static void main(String[] args) {
        java.util.List<String> datos = new java.util.ArrayList<>();
        datos.add("a");
        datos.add("b");
        System.out.println(datos);
    }`,
    );
  } else if (name === "E06_ConfigPorMapa") {
    pair(
      repaso,
      repasoPkg,
      name,
      obj,
      sol,
      `    public static void main(String[] args) {
        java.util.Map<String, String> config = new java.util.HashMap<>();
        config.put("url", "jdbc:mysql://localhost/demo");
        config.put("user", "root");
        System.out.println(config.get("url"));
    }`,
    );
  } else if (name === "E07_ErrorBeanFaltante") {
    pair(
      repaso,
      repasoPkg,
      name,
      obj,
      sol,
      `    public static void main(String[] args) {
        java.util.Map<String, Object> beans = new java.util.HashMap<>();
        if (!beans.containsKey("mail")) {
            System.out.println("Falta bean mail");
        }
    }`,
    );
  } else if (name === "E10_RepasoUt8") {
    pair(
      repaso,
      repasoPkg,
      name,
      obj,
      sol,
      `    public static void main(String[] args) {
        java.util.Map<String, Object> contenedor = new java.util.HashMap<>();
        contenedor.put("msg", "UT8 listo");
        System.out.println(contenedor.get("msg"));
    }`,
    );
  } else {
    pair(
      repaso,
      repasoPkg,
      name,
      obj,
      sol,
      `    public static void main(String[] args) {
        System.out.println("${obj}");
    }`,
    );
  }
}

console.log("OK enrich gui+spring");
