package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U02_Extends;

/**
 * Superclase: datos y comportamiento basico de un animal.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/12/2026
 * @see Perro
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Animal {

    protected String nombre;

    public Animal(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public void presentar() {
        System.out.println("Soy un animal. Me llamo " + nombre + ".");
    }
}
