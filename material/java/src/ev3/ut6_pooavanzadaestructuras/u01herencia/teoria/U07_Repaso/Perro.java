package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U07_Repaso;

/**
 * Subclase del repaso: {@code super}, {@code @Override} y raza.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/12/2026
 * @see Animal
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Perro extends Animal {

    private String raza;

    public Perro(String nombre) {
        this(nombre, "mestizo");
    }

    public Perro(String nombre, String raza) {
        super(nombre);
        this.raza = raza;
    }

    @Override
    public void hacerSonido() {
        System.out.println(nombre + " dice: Guau!");
    }

    public String getRaza() {
        return raza;
    }

    @Override
    public String toString() {
        return "Perro{nombre='" + nombre + "', raza='" + raza + "'}";
    }
}
