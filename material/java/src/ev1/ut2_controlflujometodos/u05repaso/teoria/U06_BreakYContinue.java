package ev1.ut2_controlflujometodos.u05repaso.teoria;

/**
 * Teoria: {@code break} y {@code continue} en repaso mixto.
 *
 * Objetivo: controlar el flujo dentro de bucles anidados o con condicionales.
 *
 * break: sale del bucle mas interno inmediatamente (por ejemplo, un primo
 * deja de buscar en cuanto encuentra un divisor).
 *
 * continue: salta al siguiente ciclo sin ejecutar el resto del cuerpo.
 *
 * Ejemplo clasico (primos): el bucle externo recorre candidatos y el bucle interno busca
 * divisores. Si encuentra uno, {@code break} evita comprobar mas divisores. Se ve en el
 * main de esta clase.
 *
 * Ver tambien {@code E20_ForConIfPrimos_Resuelto} en {@code ejercicios/resueltos}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 08/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U06_BreakYContinue {

    public static void main(String[] args) {
        int candidato;
        int divisor;
        int limite;
        boolean esPrimo;

        limite = 30;

        System.out.println("Primos hasta " + limite + " (break)");
        for (candidato = 2; candidato <= limite; candidato++) {
            esPrimo = true;
            for (divisor = 2; divisor * divisor <= candidato; divisor++) {
                if (candidato % divisor == 0) {
                    esPrimo = false;
                    break;
                }
            }
            if (esPrimo) {
                System.out.println(candidato);
            }
        }

        System.out.println("\nMultiplos de 3 sin el 15 (continue)");
        for (candidato = 1; candidato <= 20; candidato++) {
            if (candidato % 3 != 0) {
                continue;
            }
            if (candidato == 15) {
                continue;
            }
            System.out.println(candidato);
        }
    }
}
