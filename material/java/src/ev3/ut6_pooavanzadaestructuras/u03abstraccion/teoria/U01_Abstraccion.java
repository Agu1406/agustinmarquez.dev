package ev3.ut6_pooavanzadaestructuras.u03abstraccion.teoria;

/**
 * OBJETIVO: Clase abstracta con metodo abstracto implementado en subclase.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Abstraccion {
    abstract static class Animal { abstract String sonido(); }
    static class Perro extends Animal {
        String sonido() { return "guau"; }
    }
    public static void main(String[] args) {
        Animal a = new Perro();
        System.out.println(a.sonido());
    }
}
