package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U05_Protected;

/**
 * Subclase: puede leer {@code nombre} (protected). El chip privado solo llega
 * con {@link Animal#getChip()}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/12/2026
 * @see Animal
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Perro extends Animal {

    public Perro(String nombre, String chip) {
        super(nombre, chip);
    }

    public String ficha() {
        return "Perro " + nombre + ", chip " + getChip();
    }
}
