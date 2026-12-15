package ev2.ut4_colecciones.u01arrays.teoria;

/**
 * OBJETIVO: copiar un array pequeno dentro de uno mas grande a partir
 * de una posicion de inicio, sin salirse y dejando el resto del destino intacto.
 *
 * Practica en {@code E31_ArrayInsertarEnDestino}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 17/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U06_InsertarArrayEnOtro {

    public static void main(String[] args) {
        int[] destino, origen;
        int inicio, indice;

        destino = new int[] { 0, 0, 0, 0, 0, 0, 0, 0 };
        origen = new int[] { 7, 8, 9 };
        inicio = 2;

        /*
         * destino (antes) => [0][0][0][0][0][0][0][0]
         * origen          => [7][8][9]
         * inicio = 2
         *
         * destino (despues) => [0][0][7][8][9][0][0][0]
         *
         * En el destino, la casilla inicio + indice recibe origen[indice].
         * El resto no se toca.
         */
        if (inicio >= 0 && inicio + origen.length <= destino.length) {
            for (indice = 0; indice < origen.length; indice++) {
                destino[inicio + indice] = origen[indice];
            }
        } else {
            System.out.println("No cabe: no se escribe nada.");
        }

        System.out.print("Destino: ");
        for (indice = 0; indice < destino.length; indice++) {
            System.out.print(destino[indice] + " ");
        }
        System.out.println();
    }
}
