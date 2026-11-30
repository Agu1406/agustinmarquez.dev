package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.pendientes;

import java.util.HashMap;
import java.util.Map;

/**
 * OBJETIVO: Recorre un array de palabras y devuelve un mapa con cuantas veces aparece cada una.
 * Usa getOrDefault o containsKey para acumular.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_FrecuenciasMap_Pendiente {

    public static Map<String, Integer> contarFrecuencias(String[] datos) {
        Map<String, Integer> frecuencias = new HashMap<>();
        // TODO
        return frecuencias;
    }

    public static void main(String[] args) {
        String[] palabras = {"java", "sql", "java", "poo", "sql", "java"};
        System.out.println(contarFrecuencias(palabras));
    }
}
