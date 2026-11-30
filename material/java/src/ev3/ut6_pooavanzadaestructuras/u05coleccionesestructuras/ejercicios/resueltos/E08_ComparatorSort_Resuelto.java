package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

/**
 * OBJETIVO: Ordena Strings por longitud con Comparator.
 *
 * SOLUCIÓN: sort con Comparator.comparingInt.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_ComparatorSort_Resuelto {
    public static void main(String[] args) {
        java.util.List<String> nombres = new java.util.ArrayList<>(java.util.Arrays.asList("Ana", "Luis", "Al"));
        nombres.sort(java.util.Comparator.comparingInt(String::length));
        System.out.println(nombres);
    }
}
