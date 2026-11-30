package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

import java.util.HashMap;
import java.util.Map;

/**
 * OBJETIVO: Recorre un array de palabras y devuelve un mapa con cuantas veces aparece cada una.
 * Usa getOrDefault o containsKey para acumular.
 *
 * SOLUCIÓN: Se crea un HashMap y, por cada palabra, se guarda el contador anterior (0 si no
 * existia) mas uno. Muestra el mapa por consola.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_FrecuenciasMap_Resuelto {

    public static Map<String, Integer> contarFrecuencias(String[] datos) {
        Map<String, Integer> frecuencias;

        frecuencias = new HashMap<>();
        for (String dato : datos) {
            frecuencias.put(dato, frecuencias.getOrDefault(dato, 0) + 1);
        }
        return frecuencias;
    }

    public static void main(String[] args) {
        String[] palabras;

        palabras = new String[]{"java", "sql", "java", "poo", "sql", "java"};
        System.out.println(contarFrecuencias(palabras));
    }
}
