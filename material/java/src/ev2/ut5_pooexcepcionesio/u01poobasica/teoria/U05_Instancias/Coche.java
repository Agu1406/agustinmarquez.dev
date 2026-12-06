package ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U05_Instancias;

/**
 * Modelo Coche. Tiene un {@link Contador} de kilómetros (composición).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Coche {
    private String marca;
    private String color;
    private int velocidadMax;
    private Contador kilometros;

    Coche(String marca, String color, int velocidadMax) {
        this.marca = marca;
        this.color = color;
        this.velocidadMax = velocidadMax;
        this.kilometros = new Contador();
    }

    void avanzar() {
        kilometros.incrementar();
    }

    @Override
    public String toString() {
        return "Coche{" + marca + ", " + color + ", " + velocidadMax
            + " km/h, km=" + kilometros.valor + "}";
    }
}
