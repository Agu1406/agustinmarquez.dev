package ev3.ut6_pooavanzadaestructuras.u07repaso.teoria.U01_RepasoPoo;

/**
 * Circulo: area = PI * radio^2.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Circulo extends Figura {
    private final double radio;

    Circulo(double radio) {
        super("Circulo");
        this.radio = radio;
    }

    @Override
    double area() {
        return Math.PI * radio * radio;
    }
}
