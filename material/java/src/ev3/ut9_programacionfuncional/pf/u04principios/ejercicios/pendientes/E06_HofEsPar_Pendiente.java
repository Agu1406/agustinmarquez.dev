package ev3.ut9_programacionfuncional.pf.u04principios.ejercicios.pendientes;

import java.util.function.Predicate;

/**
 * OBJETIVO: Completa filtrarCon para filtrar lista segun predicado recibido. En main filtra pares
 * de [1,2,3,4] e imprime [2, 4].
 * Salida esperada al ejecutar main:
 * [2, 4]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_HofEsPar_Pendiente {
    static java.util.List<Integer> filtrarCon(java.util.List<Integer> lista, Predicate<Integer> p) {
        // TODO implementar con stream filter collect
        return java.util.List.of();
    }

    public static void main(String[] args) {
        // TODO: filtrarCon(List.of(1,2,3,4), n->n%2==0) imprimir
    }
}
