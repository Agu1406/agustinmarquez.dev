package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

/**
 * OBJETIVO: Elimina duplicados con Set.
 *
 * SOLUCIÓN: HashSet a partir de lista.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_SetUnicos_Resuelto {
    public static void main(String[] args) {
        java.util.List<String> lista;
        java.util.Set<String> unicos;
        lista = java.util.Arrays.asList("a", "b", "a", "c");
        unicos = new java.util.HashSet<>(lista);
        System.out.println(unicos);
    }
}
