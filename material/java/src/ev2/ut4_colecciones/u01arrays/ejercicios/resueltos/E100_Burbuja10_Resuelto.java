package ev2.ut4_colecciones.u01arrays.ejercicios.resueltos;

/**
 * OBJETIVO: Bloque Burbuja: practica 10 de arrays.
 *
 * SOLUCIÓN: Ejemplo del bloque Burbuja.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E100_Burbuja10_Resuelto {
    public static void main(String[] args) {
        int[] datos = { 5, 1, 4, 2 };
        for (int pasada = 0; pasada < datos.length - 1; pasada++) {
            for (int indice = 0; indice < datos.length - 1 - pasada; indice++) {
                if (datos[indice] > datos[indice + 1]) {
                    int aux = datos[indice];
                    datos[indice] = datos[indice + 1];
                    datos[indice + 1] = aux;
                }
            }
        }
        System.out.println(java.util.Arrays.toString(datos));
    }
}
