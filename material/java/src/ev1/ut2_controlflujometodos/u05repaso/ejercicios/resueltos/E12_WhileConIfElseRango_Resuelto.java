package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un while cuenta del 1 al 25 y clasifica cada numero como bajo (hasta 12) o alto (desde 13) con if-else.
 *
 * SOLUCIÓN: Un while recorre del 1 al 25; un if-else compara numero <= 12 y muestra bajo o alto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E12_WhileConIfElseRango_Resuelto {

    public static void main(String[] args) {
        int numero;

        numero = 1;
        while (numero <= 25) {
            if (numero <= 12) {
                System.out.println(numero + " bajo");
            } else {
                System.out.println(numero + " alto");
            }
            numero++;
        }
    }
}
