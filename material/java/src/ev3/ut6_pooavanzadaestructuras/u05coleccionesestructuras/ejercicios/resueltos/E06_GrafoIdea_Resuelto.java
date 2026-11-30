package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

/**
 * OBJETIVO: Representa un grafo simple con Map de listas de adyacencia.
 *
 * SOLUCIÓN: Mapa nodo -> vecinos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_GrafoIdea_Resuelto {
    public static void main(String[] args) {
        java.util.Map<String, java.util.List<String>> grafo = new java.util.HashMap<>();
        grafo.put("A", java.util.Arrays.asList("B", "C"));
        grafo.put("B", java.util.Arrays.asList("A"));
        System.out.println(grafo.get("A"));
    }
}
