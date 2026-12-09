package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.teoria;

import java.util.HashMap;
import java.util.Map;
import java.util.TreeMap;

/**
 * Teoria: mapas clave-valor con HashMap y TreeMap.
 *
 * Un mapa asocia una clave unica a un valor. HashMap no ordena, LinkedHashMap respeta la
 * insercion y TreeMap ordena por clave. Metodos clave: put, get, getOrDefault, containsKey,
 * remove, merge y entrySet para recorrer pares. Ejemplo: contar letras de una palabra y recorrer
 * el resultado ordenado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_Mapas {

    public static void main(String[] args) {
        Map<String, Integer> edades;
        Map<Character, Integer> letras;
        String palabra;
        int indice;
        char letra;

        edades = new HashMap<>();
        edades.put("Ana", 19);
        edades.put("Luis", 21);
        edades.put("Ana", 20);
        System.out.println("Edad de Ana: " + edades.get("Ana"));
        System.out.println("Edad de Pedro: " + edades.getOrDefault("Pedro", -1));
        System.out.println("Existe Luis: " + edades.containsKey("Luis"));
        edades.remove("Luis");
        System.out.println("Mapa final: " + edades);

        palabra = "colecciones";
        letras = new TreeMap<>();
        for (indice = 0; indice < palabra.length(); indice++) {
            letra = palabra.charAt(indice);
            letras.merge(letra, 1, Integer::sum);
        }

        System.out.println("\nLetras de " + palabra + ":");
        for (Map.Entry<Character, Integer> entrada : letras.entrySet()) {
            System.out.println("  " + entrada.getKey() + " = " + entrada.getValue());
        }
    }
}
