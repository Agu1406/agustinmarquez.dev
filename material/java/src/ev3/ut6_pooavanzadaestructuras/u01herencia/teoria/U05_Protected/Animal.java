package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U05_Protected;

/**
 * Superclase: {@code protected} visible en la subclase; {@code private} solo
 * desde esta clase (p. ej. con un getter).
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
    private String chip;

    public Animal(String nombre, String chip) {
        this.nombre = nombre;
        this.chip = chip;
    }

    public String getChip() {
        return chip;
    }
}
