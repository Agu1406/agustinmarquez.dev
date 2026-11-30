package ev3.ut9_programacionfuncional.pf.u02streams.ejercicios.resueltos;

// asList
import java.util.Arrays;
// lista
import java.util.List;

/**
 * OBJETIVO: Ciudades que empiezan por A o G, ordenadas. filter + sorted + forEach. Origen: TPP
 * Hoja2 bloque2 ej.5.
 *
 * SOLUCIÓN: Ciudades que empiezan por A o G, ordenadas.
 * Salida al ejecutar main:
 * Aviles
 * Gijon
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E13_UniFilterSortedCiudades_Resuelto {
    public static void main(String[] args) {
        // ciudades
        java.util.List<String> cities = java.util.Arrays.asList("Oviedo", "Gijon", "Aviles", "Mieres");
        // cabecera
        System.out.println("Ciudades que empiezan por A o G, ordenadas:");
        // pipeline
        cities.stream().filter(c -> c.startsWith("A") || c.startsWith("G")).sorted().forEach(System.out::println);
    }
}
