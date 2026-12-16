package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U02_SuperConstructores;

/**
 * Subclase: {@code super(nombre)} llama al constructor de {@link Animal}.
 * Hay dos constructores: uno con raza y otro que delega con raza por defecto.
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
        System.out.println("2) Constructor Perro: raza " + raza);
    }

    public String getRaza() {
        return raza;
    }
}
