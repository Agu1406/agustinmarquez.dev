package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U01_Herencia;

/**
 * Perro.
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Perro extends Animal {
    Perro(String nombre) {
        super(nombre);
    }

    @Override
    String describir() {
        return "Perro: " + nombre;
    }
}
