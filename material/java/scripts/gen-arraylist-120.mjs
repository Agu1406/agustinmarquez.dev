import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = path.join(root, "src/ev2/ut4_colecciones/u02arraylistymapas");
const pkg = "ev2.ut4_colecciones.u02arraylistymapas";
const pie = ` * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>`;

const blocks = [
  ["ArrayList", 1],
  ["Operaciones", 11],
  ["Recorridos", 21],
  ["Coches", 31],
  ["Concesionario", 41],
  ["Mapas", 51],
  ["MapasOps", 61],
  ["Set", 71],
  ["SetOps", 81],
  ["LinkedList", 91],
  ["LinkedExt", 101],
  ["Repaso", 111],
];

function wipe(dir) {
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".java"))) fs.unlinkSync(path.join(dir, f));
}

function body(block, offset) {
  const n = offset + 1;
  switch (block) {
    case "ArrayList":
      return `        java.util.List<String> nombres = new java.util.ArrayList<>();
        nombres.add("item${n}");
        nombres.add("otro");
        System.out.println(nombres.size() + " " + nombres.get(0));`;
    case "Operaciones":
      return `        java.util.List<Integer> nums = new java.util.ArrayList<>();
        nums.add(1); nums.add(2); nums.add(${n});
        nums.remove(Integer.valueOf(2));
        System.out.println(nums.contains(${n}) + " " + nums);`;
    case "Recorridos":
      return `        java.util.List<String> datos = java.util.Arrays.asList("a", "b", "c");
        for (String valor : datos) {
            System.out.println(valor);
        }
        for (int indice = 0; indice < datos.size(); indice++) {
            System.out.println(indice + ":" + datos.get(indice));
        }`;
    case "Coches":
      return `        java.util.List<String> coches = new java.util.ArrayList<>();
        coches.add("Seat");
        coches.add("Renault");
        System.out.println(coches.get(${Math.min(offset % 2, 1)}));`;
    case "Concesionario":
      return `        java.util.List<String> stock = new java.util.ArrayList<>(java.util.Arrays.asList("A", "B", "C"));
        stock.add("D${n}");
        System.out.println(stock.size());`;
    case "Mapas":
      return `        java.util.Map<String, Integer> edades = new java.util.HashMap<>();
        edades.put("Ana", 20 + ${offset});
        System.out.println(edades.get("Ana"));`;
    case "MapasOps":
      return `        java.util.Map<String, Integer> mapa = new java.util.HashMap<>();
        mapa.put("a", 1);
        mapa.put("b", 2);
        for (java.util.Map.Entry<String, Integer> entrada : mapa.entrySet()) {
            System.out.println(entrada.getKey() + "=" + entrada.getValue());
        }`;
    case "Set":
      return `        java.util.Set<String> unicos = new java.util.HashSet<>();
        unicos.add("x");
        unicos.add("x");
        unicos.add("y${n}");
        System.out.println(unicos.size());`;
    case "SetOps":
      return `        java.util.Set<Integer> a = new java.util.HashSet<>(java.util.Arrays.asList(1, 2, 3));
        java.util.Set<Integer> b = new java.util.HashSet<>(java.util.Arrays.asList(2, 3, 4));
        a.retainAll(b);
        System.out.println(a);`;
    case "LinkedList":
      return `        java.util.LinkedList<String> lista = new java.util.LinkedList<>();
        lista.add("medio");
        lista.addFirst("inicio");
        lista.addLast("fin");
        System.out.println(lista);`;
    case "LinkedExt":
      return `        java.util.LinkedList<Integer> lista = new java.util.LinkedList<>();
        lista.add(10);
        lista.add(20);
        System.out.println(lista.getFirst() + " " + lista.getLast());`;
    default:
      return `        java.util.List<String> lista = new java.util.ArrayList<>();
        java.util.Map<String, Integer> mapa = new java.util.HashMap<>();
        lista.add("repaso");
        mapa.put("n", lista.size());
        System.out.println(lista + " " + mapa);`;
  }
}

const pd = path.join(base, "ejercicios/pendientes");
const rd = path.join(base, "ejercicios/resueltos");
wipe(pd);
wipe(rd);

for (const [block, start] of blocks) {
  for (let offset = 0; offset < 10; offset++) {
    const num = start + offset;
    const nn = String(num).padStart(3, "0").replace(/^0(?=\d{2})/, ""); // E01 style: pad 2 for <100, 3 for >=100
    const label = num < 100 ? String(num).padStart(2, "0") : String(num);
    const name = `E${label}_${block}${offset + 1}`;
    const objetivo = `Bloque ${block}: practica ${offset + 1}.`;
    fs.writeFileSync(
      path.join(pd, `${name}_Pendiente.java`),
      `package ${pkg}.ejercicios.pendientes;

/**
 * OBJETIVO: ${objetivo}
 *
${pie}
 */
public class ${name}_Pendiente {
    public static void main(String[] args) {
        // TODO
    }
}
`,
    );
    fs.writeFileSync(
      path.join(rd, `${name}_Resuelto.java`),
      `package ${pkg}.ejercicios.resueltos;

/**
 * OBJETIVO: ${objetivo}
 *
 * SOLUCIÓN: Demo ${block}.
 *
${pie}
 */
public class ${name}_Resuelto {
    public static void main(String[] args) {
${body(block, offset)}
    }
}
`,
    );
  }
}
console.log("arraylist", fs.readdirSync(pd).length, fs.readdirSync(rd).length);
