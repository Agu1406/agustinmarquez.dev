import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = path.join(root, "src/ev2/ut4_colecciones/u01arrays");
const pkg = "ev2.ut4_colecciones.u01arrays";
const pie = ` * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>`;

const blocks = [
  ["Intro", 1],
  ["Bucles", 11],
  ["Literales", 21],
  ["Copiar", 31],
  ["Sumar", 41],
  ["Insertar", 51],
  ["Extremos", 61],
  ["Bi", 71],
  ["Recorridos", 81],
  ["Burbuja", 91],
  ["Buscar", 101],
  ["Repaso", 111],
];

function wipe(dir) {
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".java"))) fs.unlinkSync(path.join(dir, f));
}

function bodyFor(block, offset) {
  // offset 0..9 within block
  const n = offset + 1;
  switch (block) {
    case "Intro":
      return `        int[] datos = { ${n}, ${n + 1}, ${n + 2} };
        System.out.println("longitud=" + datos.length + " primero=" + datos[0]);`;
    case "Bucles":
      return `        int[] datos = new int[5];
        for (int indice = 0; indice < datos.length; indice++) {
            datos[indice] = indice + ${n};
        }
        for (int valor : datos) {
            System.out.println(valor);
        }`;
    case "Literales":
      return `        int[] datos = { 10, 20, 30, 40 };
        System.out.println(datos.length);
        System.out.println(datos[${Math.min(offset, 3)}]);`;
    case "Copiar":
      return `        int[] origen = { 1, 2, 3, 4 };
        int[] destino = new int[origen.length];
        for (int indice = 0; indice < origen.length; indice++) {
            destino[indice] = origen[indice];
        }
        System.out.println(destino[${Math.min(offset % 4, 3)}]);`;
    case "Sumar":
      return `        int[] datos = { ${n}, ${n + 2}, ${n + 4} };
        int suma = 0;
        for (int valor : datos) {
            suma += valor;
        }
        System.out.println(suma);`;
    case "Insertar":
      return `        int[] baseArr = { 1, 2, 4, 5 };
        int[] resultado = new int[baseArr.length + 1];
        int pos = ${Math.min(offset % 4, 3)};
        int valorNuevo = 99;
        for (int indice = 0, destino = 0; indice < baseArr.length; indice++) {
            if (destino == pos) {
                resultado[destino++] = valorNuevo;
            }
            resultado[destino++] = baseArr[indice];
        }
        if (pos == baseArr.length) {
            resultado[pos] = valorNuevo;
        }
        System.out.println(java.util.Arrays.toString(resultado));`;
    case "Extremos":
      return `        int[] datos = { 3, 9, 1, 7 };
        int maximo = datos[0];
        int minimo = datos[0];
        for (int valor : datos) {
            if (valor > maximo) maximo = valor;
            if (valor < minimo) minimo = valor;
        }
        System.out.println("max=" + maximo + " min=" + minimo);`;
    case "Bi":
      return `        int[][] matriz = { { 1, 2 }, { 3, 4 } };
        int suma = 0;
        for (int fila = 0; fila < matriz.length; fila++) {
            for (int columna = 0; columna < matriz[fila].length; columna++) {
                suma += matriz[fila][columna];
            }
        }
        System.out.println(suma);`;
    case "Recorridos":
      return `        int[] datos = { 2, 4, 6, 8 };
        for (int indice = datos.length - 1; indice >= 0; indice--) {
            System.out.println(datos[indice]);
        }`;
    case "Burbuja":
      return `        int[] datos = { 5, 1, 4, 2 };
        for (int pasada = 0; pasada < datos.length - 1; pasada++) {
            for (int indice = 0; indice < datos.length - 1 - pasada; indice++) {
                if (datos[indice] > datos[indice + 1]) {
                    int aux = datos[indice];
                    datos[indice] = datos[indice + 1];
                    datos[indice + 1] = aux;
                }
            }
        }
        System.out.println(java.util.Arrays.toString(datos));`;
    case "Buscar":
      return `        int[] datos = { 2, 4, 4, 6 };
        int buscado = 4;
        int veces = 0;
        for (int valor : datos) {
            if (valor == buscado) veces++;
        }
        System.out.println(veces);`;
    default:
      return `        int[] a = { 1, 2, 3 };
        int[] b = { 4, 5, 6 };
        int suma = 0;
        for (int valor : a) suma += valor;
        for (int valor : b) suma += valor;
        System.out.println("repaso suma=" + suma);`;
  }
}

const pd = path.join(base, "ejercicios/pendientes");
const rd = path.join(base, "ejercicios/resueltos");
wipe(pd);
wipe(rd);

for (const [block, start] of blocks) {
  for (let offset = 0; offset < 10; offset++) {
    const num = start + offset;
    const nn = String(num).padStart(2, "0");
    const name = `E${nn}_${block}${offset + 1}`;
    const objetivo = `Bloque ${block}: practica ${offset + 1} de arrays.`;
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
 * SOLUCIÓN: Demo del bloque ${block}.
 *
${pie}
 */
public class ${name}_Resuelto {
    public static void main(String[] args) {
${bodyFor(block, offset)}
    }
}
`,
    );
  }
}
console.log("arrays", fs.readdirSync(pd).length, fs.readdirSync(rd).length);
