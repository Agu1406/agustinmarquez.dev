package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Recorre del 1 al 30 con un for y muestra solo los multiplos de 3.
 *
 * SOLUCIÓN: Un for recorre del 1 al 30 y un if comprueba numero % 3 == 0 antes de imprimir.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_ForConIf_Resuelto {

    public static void main(String[] args) {
        int numero;

        for (numero = 1; numero <= 30; numero++) {
            if (numero % 3 == 0) {
                System.out.println(numero);
            }
        }
    }
}
