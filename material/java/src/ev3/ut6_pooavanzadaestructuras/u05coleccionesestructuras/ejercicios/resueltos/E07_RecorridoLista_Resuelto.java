package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

/**
 * OBJETIVO: Recorre una List con for-each e Iterator.
 *
 * SOLUCIÓN: Dos recorridos impresos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_RecorridoLista_Resuelto {
    public static void main(String[] args) {
        java.util.List<Integer> numeros = java.util.Arrays.asList(1, 2, 3);
        for (Integer numero : numeros) {
            System.out.println("for-each " + numero);
        }
        java.util.Iterator<Integer> it = numeros.iterator();
        while (it.hasNext()) {
            System.out.println("iterator " + it.next());
        }
    }
}
