package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

/**
 * OBJETIVO: Explica tabla hash con Map put/get.
 *
 * SOLUCIÓN: HashMap clave-valor.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_TablaHashIdea_Resuelto {
    public static void main(String[] args) {
        java.util.Map<Integer, String> tabla = new java.util.HashMap<>();
        tabla.put(1, "Ana");
        tabla.put(2, "Luis");
        System.out.println(tabla.get(1));
    }
}
