package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U01_Herencia;

/**
 * Animal.
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Animal {
    protected final String nombre;

    Animal(String nombre) {
        this.nombre = nombre;
    }

    String describir() {
        return "Animal: " + nombre;
    }
}
