package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U03_SuperConstructores;

/**
 * Teoria: {@code super(...)} y orden de constructores.
 *
 * OBJETIVO: ver que al hacer {@code new Perro(...)} primero corre el constructor
 * de Animal y despues el de Perro. La sobrecarga {@code this(...)} elige el ctor
 * completo de la subclase.
 *
 * Indice: {@code U01_Indice}. Anterior: {@code U02_Extends}.
 * Siguiente: {@code U04_Override}. Practica: {@code E03_SuperConstructor}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Perro rex, luna;

        System.out.println("SUPER Y CONSTRUCTORES\n");
        System.out.println("Crear Perro con raza:");
        rex = new Perro("Rex", "Pastor aleman");
        System.out.println(rex.getNombre() + " / " + rex.getRaza());
        System.out.println();
        System.out.println("Crear Perro solo con nombre (raza por defecto):");
        luna = new Perro("Luna");
        System.out.println(luna.getNombre() + " / " + luna.getRaza());
        System.out.println("\nSiguiente: U04_Override");
    }
}
