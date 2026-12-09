package ev2.ut4_colecciones.u01arrays.ejercicios.resueltos;

/**
 * OBJETIVO: Bloque Copiar: practica 10 de arrays.
 *
 * SOLUCIÓN: Ejemplo del bloque Copiar.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E40_Copiar10_Resuelto {
    public static void main(String[] args) {
        int[] origen = { 1, 2, 3, 4 };
        int[] destino = new int[origen.length];
        for (int indice = 0; indice < origen.length; indice++) {
            destino[indice] = origen[indice];
        }
        System.out.println(destino[1]);
    }
}
