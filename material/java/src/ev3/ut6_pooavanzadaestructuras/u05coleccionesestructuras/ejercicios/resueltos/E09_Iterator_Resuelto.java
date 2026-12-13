package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

/**
 * OBJETIVO: Borra elementos con Iterator.remove de forma segura.
 *
 * SOLUCIÓN: while hasNext + remove.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_Iterator_Resuelto {
    public static void main(String[] args) {
        java.util.List<String> datos;
        java.util.Iterator<String> it;
        datos = new java.util.ArrayList<>(java.util.Arrays.asList("a", "x", "b"));
        it = datos.iterator();
        while (it.hasNext()) {
            if (it.next().equals("x")) {
                it.remove();
            }
        }
        System.out.println(datos);
    }
}
