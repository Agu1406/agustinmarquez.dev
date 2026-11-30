package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

/**
 * OBJETIVO: Simula una pila LIFO con Deque.
 *
 * SOLUCIÓN: push/pop con ArrayDeque.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_StackIdea_Resuelto {
    public static void main(String[] args) {
        java.util.Deque<String> pila = new java.util.ArrayDeque<>();
        pila.push("fondo");
        pila.push("cima");
        System.out.println(pila.pop());
        System.out.println(pila.pop());
    }
}
