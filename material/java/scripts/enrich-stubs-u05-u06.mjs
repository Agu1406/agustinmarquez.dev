import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pie = ` * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>`;

function write(rel, body) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, body, "utf8");
}

function pair(sub, name, objetivo, solucion, resueltoBody) {
  const base = `src/ev3/ut6_pooavanzadaestructuras/${sub}`;
  const pkg = `ev3.ut6_pooavanzadaestructuras.${sub}`;
  write(
    `${base}/ejercicios/pendientes/${name}_Pendiente.java`,
    `package ${pkg}.ejercicios.pendientes;

/**
 * OBJETIVO: ${objetivo}
 *
${pie}
 */
public class ${name}_Pendiente {
    public static void main(String[] args) throws Exception {
        // TODO
    }
}
`,
  );
  write(
    `${base}/ejercicios/resueltos/${name}_Resuelto.java`,
    `package ${pkg}.ejercicios.resueltos;

/**
 * OBJETIVO: ${objetivo}
 *
 * SOLUCIÓN: ${solucion}
 *
${pie}
 */
public class ${name}_Resuelto {
${resueltoBody}
}
`,
  );
}

pair(
  "u05coleccionesestructuras",
  "E01_FrecuenciaMap",
  "Cuenta frecuencias de palabras con Map.",
  "HashMap e incremento por clave.",
  `    public static void main(String[] args) {
        String[] palabras = { "hola", "mundo", "hola", "java" };
        java.util.Map<String, Integer> frecuencias = new java.util.HashMap<>();
        for (String palabra : palabras) {
            int actual = frecuencias.getOrDefault(palabra, 0);
            frecuencias.put(palabra, actual + 1);
        }
        System.out.println(frecuencias);
    }`,
);
pair(
  "u05coleccionesestructuras",
  "E02_SetUnicos",
  "Elimina duplicados con Set.",
  "HashSet a partir de lista.",
  `    public static void main(String[] args) {
        java.util.List<String> lista = java.util.Arrays.asList("a", "b", "a", "c");
        java.util.Set<String> unicos = new java.util.HashSet<>(lista);
        System.out.println(unicos);
    }`,
);
pair(
  "u05coleccionesestructuras",
  "E03_QueueCola",
  "Usa una cola (Queue) FIFO.",
  "ArrayDeque offer/poll.",
  `    public static void main(String[] args) {
        java.util.Queue<String> cola = new java.util.ArrayDeque<>();
        cola.offer("uno");
        cola.offer("dos");
        System.out.println(cola.poll());
        System.out.println(cola.poll());
    }`,
);
pair(
  "u05coleccionesestructuras",
  "E04_StackIdea",
  "Simula una pila LIFO con Deque.",
  "push/pop con ArrayDeque.",
  `    public static void main(String[] args) {
        java.util.Deque<String> pila = new java.util.ArrayDeque<>();
        pila.push("fondo");
        pila.push("cima");
        System.out.println(pila.pop());
        System.out.println(pila.pop());
    }`,
);
pair(
  "u05coleccionesestructuras",
  "E05_TablaHashIdea",
  "Explica tabla hash con Map put/get.",
  "HashMap clave-valor.",
  `    public static void main(String[] args) {
        java.util.Map<Integer, String> tabla = new java.util.HashMap<>();
        tabla.put(1, "Ana");
        tabla.put(2, "Luis");
        System.out.println(tabla.get(1));
    }`,
);
pair(
  "u05coleccionesestructuras",
  "E06_GrafoIdea",
  "Representa un grafo simple con Map de listas de adyacencia.",
  "Mapa nodo -> vecinos.",
  `    public static void main(String[] args) {
        java.util.Map<String, java.util.List<String>> grafo = new java.util.HashMap<>();
        grafo.put("A", java.util.Arrays.asList("B", "C"));
        grafo.put("B", java.util.Arrays.asList("A"));
        System.out.println(grafo.get("A"));
    }`,
);
pair(
  "u05coleccionesestructuras",
  "E07_RecorridoLista",
  "Recorre una List con for-each e Iterator.",
  "Dos recorridos impresos.",
  `    public static void main(String[] args) {
        java.util.List<Integer> numeros = java.util.Arrays.asList(1, 2, 3);
        for (Integer numero : numeros) {
            System.out.println("for-each " + numero);
        }
        java.util.Iterator<Integer> it = numeros.iterator();
        while (it.hasNext()) {
            System.out.println("iterator " + it.next());
        }
    }`,
);
pair(
  "u05coleccionesestructuras",
  "E08_ComparatorSort",
  "Ordena Strings por longitud con Comparator.",
  "sort con Comparator.comparingInt.",
  `    public static void main(String[] args) {
        java.util.List<String> nombres = new java.util.ArrayList<>(java.util.Arrays.asList("Ana", "Luis", "Al"));
        nombres.sort(java.util.Comparator.comparingInt(String::length));
        System.out.println(nombres);
    }`,
);
pair(
  "u05coleccionesestructuras",
  "E09_Iterator",
  "Borra elementos con Iterator.remove de forma segura.",
  "while hasNext + remove.",
  `    public static void main(String[] args) {
        java.util.List<String> datos = new java.util.ArrayList<>(java.util.Arrays.asList("a", "x", "b"));
        java.util.Iterator<String> it = datos.iterator();
        while (it.hasNext()) {
            if (it.next().equals("x")) {
                it.remove();
            }
        }
        System.out.println(datos);
    }`,
);
pair(
  "u05coleccionesestructuras",
  "E10_RepasoEstructuras",
  "Repaso: Map frecuencias + Set unicos sobre la misma entrada.",
  "Combina HashMap y HashSet.",
  `    public static void main(String[] args) {
        String[] entrada = { "uno", "dos", "uno" };
        java.util.Set<String> unicos = new java.util.HashSet<>();
        java.util.Map<String, Integer> frec = new java.util.HashMap<>();
        for (String valor : entrada) {
            unicos.add(valor);
            frec.put(valor, frec.getOrDefault(valor, 0) + 1);
        }
        System.out.println(unicos);
        System.out.println(frec);
    }`,
);

// concurrency stubs
pair(
  "u06concurrenciamultihilo",
  "E02_HiloExtendsThread",
  "Crea un hilo extendiendo Thread.",
  "Subclass de Thread + start/join.",
  `    public static void main(String[] args) throws InterruptedException {
        Thread hilo = new MiHilo();
        hilo.start();
        hilo.join();
    }

    static class MiHilo extends Thread {
        @Override
        public void run() {
            System.out.println("hola desde Thread");
        }
    }`,
);
pair(
  "u06concurrenciamultihilo",
  "E04_JoinBasico",
  "Espera a un hilo con join.",
  "start + join + mensaje final.",
  `    public static void main(String[] args) throws InterruptedException {
        Thread trabajo = new Thread(() -> System.out.println("trabajo"));
        trabajo.start();
        trabajo.join();
        System.out.println("main continua");
    }`,
);
pair(
  "u06concurrenciamultihilo",
  "E05_SleepCuentaAtras",
  "Cuenta atras con Thread.sleep.",
  "bucle con sleep 200ms.",
  `    public static void main(String[] args) throws InterruptedException {
        int contador = 3;
        while (contador >= 1) {
            System.out.println(contador);
            Thread.sleep(200);
            contador--;
        }
        System.out.println("ya");
    }`,
);
pair(
  "u06concurrenciamultihilo",
  "E10_RepasoHilos",
  "Repaso: Runnable + join.",
  "Thread con lambda y join.",
  `    public static void main(String[] args) throws InterruptedException {
        Thread hilo = new Thread(() -> System.out.println("runnable"));
        hilo.start();
        hilo.join();
        System.out.println("fin");
    }`,
);

console.log("OK u05/u06 stubs");
