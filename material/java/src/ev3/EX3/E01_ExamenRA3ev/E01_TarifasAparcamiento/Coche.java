package ev3.EX3.E01_ExamenRA3ev.E01_TarifasAparcamiento;
/**
 * Coche.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Coche implements Cobrable {
    private int minutos;
    public Coche(int minutos) { this.minutos = minutos; }
    public String tipo() { return "Coche"; }
    public int minutos() { return minutos; }
    public double importe() {
        double v = minutos * 0.04;
        return v > 18 ? 18 : v;
    }
}
