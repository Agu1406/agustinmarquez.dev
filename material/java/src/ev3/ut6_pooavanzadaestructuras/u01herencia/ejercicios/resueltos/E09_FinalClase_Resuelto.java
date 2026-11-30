package ev3.ut6_pooavanzadaestructuras.u01herencia.ejercicios.resueltos;

/**
 * OBJETIVO: Documenta con codigo que una clase final no se puede extender (comentario + demo).
 *
 * SOLUCIÓN: Clase final Util e instancia.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_FinalClase_Resuelto {
    public static void main(String[] args) {
        Util util = new Util();
        System.out.println(util.ayuda());
        // No compilaría: class Otra extends Util {}
    }

    static final class Util {
        String ayuda() { return "clase final"; }
    }
}
