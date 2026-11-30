package ev3.ut9_programacionfuncional.pf.u02streams.ejercicios.resueltos;

// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Optional representa un valor que puede faltar; findFirst devuelve Optional, no null.
import java.util.Optional;

/**
 * OBJETIVO: Obtiene el primer entero mayor que 3 de la lista; si no hubiera ninguno usa -1. Imprime
 * el valor.
 *
 * SOLUCIÓN: Filtra > 3, toma findFirst (4) e imprime; orElse(-1) actuaria si vacio. Conceptos:
 * findFirst -> Optional; orElse valor por defecto; Short-circuit: no recorre todo si no hace falta.
 * Salida al ejecutar main:
 * 4
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_FindFirst_Resuelto {
    public static void main(String[] args) {
        // Cuatro numeros; el primero >3 tras filtrar sera 4 (findFirst).
        List<Integer> numeros = List.of(1, 3, 4, 8);
        // filter(>3).findFirst() devuelve Optional; orElse(-1) si no hubiera match.
        int primero = numeros.stream().filter(numero -> numero > 3).findFirst().orElse(-1);
        // Muestra 4: primer entero que supera 3; -1 seria el valor por defecto si vacio.
        System.out.println(primero);
    }
}
