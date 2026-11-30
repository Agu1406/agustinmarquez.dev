package ev3.ut9_programacionfuncional.pf.u04principios.ejercicios.resueltos;

// Predicate<T> devuelve boolean; se usa en filter, removeIf y composicion con and/or.
import java.util.function.Predicate;

/**
 * OBJETIVO: Completa filtrarCon para filtrar lista segun predicado recibido. En main filtra pares
 * de [1,2,3,4] e imprime [2, 4].
 *
 * SOLUCIÓN: filtrarCon aplica predicado via stream e imprime pares [2,4]. Conceptos: Funcion de
 * orden superior; Predicate como estrategia intercambiable; Delegacion a stream filter.
 * Salida al ejecutar main:
 * [2, 4]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_HofEsPar_Resuelto {
    // filtrarCon es funcion de orden superior: recibe Predicate como parametro de comportamiento.
    static java.util.List<Integer> filtrarCon(java.util.List<Integer> lista, Predicate<Integer> p) {
        // filter(p) delega la condicion al llamador; el metodo no fija la regla de filtrado.
        return lista.stream().filter(p).collect(java.util.stream.Collectors.toList());
    }


    public static void main(String[] args) {
        // Main invoca filtrarCon con lambda par; demuestra parametrizacion del filtro.
        System.out.println(filtrarCon(java.util.List.of(1, 2, 3, 4), numero -> numero % 2 == 0));
    }
}
