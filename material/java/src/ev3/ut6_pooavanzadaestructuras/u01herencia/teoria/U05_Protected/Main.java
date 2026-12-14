package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U05_Protected;

/**
 * Teoria: {@code protected} frente a {@code private} en herencia.
 *
 * OBJETIVO: la subclase usa el campo {@code protected} a pelo; el {@code private}
 * de la base solo se lee con un metodo publico de la base.
 *
 * Indice: {@code U01_Indice}. Anterior: {@code U04_Override}.
 * Siguiente: {@code U06_Final}. Practica: {@code E06_ProtectedVsPrivate}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Perro rex;

        rex = new Perro("Rex", "CHIP-001");
        System.out.println("PROTECTED VS PRIVATE\n");
        System.out.println(rex.ficha());
        System.out.println("\nSiguiente: U06_Final");
    }
}
