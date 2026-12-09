package ev1.ut2_controlflujometodos.u03bucles.teoria;

/**
 * OBJETIVO: Elegir while, do-while o for según el problema.
 *
 * - while: la condición puede no cumplirse nunca.
 * - do-while: al menos una ejecución.
 * - for: repeticiones con índice o rango conocido.
 *
 * También {@code break} y {@code continue}. Ejemplos: {@link U01_While}, {@link U02_DoWhile}, {@link U03_For}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_Repaso {

    public static void main(String[] args) {
        int contador = 1;
        while (contador <= 3) {
            System.out.println("while " + contador);
            contador++;
        }

        int intento = 0;
        do {
            intento++;
            System.out.println("do-while intento " + intento);
        } while (intento < 2);

        for (int indice = 0; indice < 3; indice++) {
            if (indice == 1) {
                continue;
            }
            System.out.println("for indice " + indice);
        }
    }
}
