package ev2.ut4_colecciones.u01arrays.ejercicios.resueltos;

/**
 * OBJETIVO: Bloque Buscar: practica 10 de arrays.
 *
 * SOLUCIÓN: Ejemplo del bloque Buscar.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E110_Buscar10_Resuelto {
    public static void main(String[] args) {
        int[] datos = { 2, 4, 4, 6 };
        int buscado = 4;
        int veces = 0;
        for (int valor : datos) {
            if (valor == buscado) veces++;
        }
        System.out.println(veces);
    }
}
