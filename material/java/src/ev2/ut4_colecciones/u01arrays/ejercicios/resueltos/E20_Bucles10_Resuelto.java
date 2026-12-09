package ev2.ut4_colecciones.u01arrays.ejercicios.resueltos;

/**
 * OBJETIVO: Bloque Bucles: practica 10 de arrays.
 *
 * SOLUCIÓN: Ejemplo del bloque Bucles.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E20_Bucles10_Resuelto {
    public static void main(String[] args) {
        int[] datos = new int[5];
        for (int indice = 0; indice < datos.length; indice++) {
            datos[indice] = indice + 10;
        }
        for (int valor : datos) {
            System.out.println(valor);
        }
    }
}
