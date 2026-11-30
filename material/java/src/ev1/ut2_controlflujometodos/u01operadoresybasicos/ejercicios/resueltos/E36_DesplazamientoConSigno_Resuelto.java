package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * OBJETIVO: Muestra {@code -8 >> 1} y {@code -8 >>> 1} y explica la diferencia
 * en un comentario.
 *
 *
 * SOLUCIÓN: {@code >>} conserva el signo y da -4. {@code >>>} rellena con ceros por la izquierda
 * y da 2147483644.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E36_DesplazamientoConSigno_Resuelto {
    public static void main(String[] args) {
        int numero = -8;

        System.out.println(numero >> 1);
        System.out.println(numero >>> 1);
        // >> repite el bit de signo; >>> rellena siempre con ceros.
    }
}
