package ev1.ut2_controlflujometodos.u02condicionales.teoria;

/**
 * Teoria: {@code switch} clasico frente a {@code switch} expresion ({@code ->}).
 *
 * Objetivo: contrastar dias del mes con {@code break} y con flechas que devuelven
 * un valor. Sin bloques {@code yield}.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E31 al E40.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_SwitchExpresion {

    public static void main(String[] args) {
        int mes;
        int diasClasico;
        int diasExpresion;

        mes = 2;

        diasClasico = 0;
        switch (mes) {
        case 2:
            diasClasico = 28;
            break;
        case 4:
        case 6:
        case 9:
        case 11:
            diasClasico = 30;
            break;
        default:
            diasClasico = 31;
            break;
        }

        diasExpresion = switch (mes) {
        case 1, 3, 5, 7, 8, 10, 12 -> 31;
        case 4, 6, 9, 11 -> 30;
        case 2 -> 28;
        default -> -1;
        };

        System.out.println("Clasico mes " + mes + ": " + diasClasico + " dias");
        System.out.println("Expresion mes " + mes + ": " + diasExpresion + " dias");
    }
}
