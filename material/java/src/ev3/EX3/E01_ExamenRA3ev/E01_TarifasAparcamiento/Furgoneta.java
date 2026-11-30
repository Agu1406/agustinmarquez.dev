package ev3.EX3.E01_ExamenRA3ev.E01_TarifasAparcamiento;
/**
 * Furgoneta.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Furgoneta implements Cobrable {
    private int minutos;
    public Furgoneta(int minutos) { this.minutos = minutos; }
    public String tipo() { return "Furgoneta"; }
    public int minutos() { return minutos; }
    public double importe() { return 2 + minutos * 0.06; }
}
