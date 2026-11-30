package ev3.ut9_programacionfuncional.pf.u02streams.ejercicios.pendientes;

import java.util.List;
import java.util.stream.Collectors;

/**
 * OBJETIVO: A partir de nombres, obtiene con stream solo los que empiezan por J, ordenados
 * alfabeticamente y en MAYUSCULAS. Imprime la lista resultante.
 * Salida esperada al ejecutar main:
 * [JACK, JANE, JOHN]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_NombresConJ_Pendiente {
    public static void main(String[] args) {
        List<String> nombres = List.of("Alice", "Bob", "John", "Jane", "Jack");
        // TODO: stream -> filter startsWith "J" -> sorted -> map toUpperCase -> collect
    }
}
