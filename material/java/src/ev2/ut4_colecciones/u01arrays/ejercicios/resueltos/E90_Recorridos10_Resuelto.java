package ev2.ut4_colecciones.u01arrays.ejercicios.resueltos;

/**
 * OBJETIVO: Bloque Recorridos: practica 10 de arrays.
 *
 * SOLUCIÓN: Ejemplo del bloque Recorridos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E90_Recorridos10_Resuelto {
    public static void main(String[] args) {
        int[] datos = { 2, 4, 6, 8 };
        for (int indice = datos.length - 1; indice >= 0; indice--) {
            System.out.println(datos[indice]);
        }
    }
}
