package ev2.EX2.E12_ExamenRA246.E04_EntradasMuseo;

/**
 * Entrada familia: 10 €/persona si ≥ 3; si no, 12 € (como general).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Familia extends Entrada {
    private int miembros;

    public Familia(String nombre, int miembros) {
        super(nombre);
        this.miembros = miembros;
    }

    public double importe() {
        if (miembros < 3) {
            return 12.0;
        }
        return miembros * 10.0;
    }

    public String tipo() {
        return "familia";
    }
}
