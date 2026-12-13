package ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U08_Repaso;

/**
 * Modelo Moto para repaso POO basica.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Moto {

    private String matricula;
    private String marca;
    private String titular;
    private int velocidadMax;
    private boolean itv;

    public Moto(String matricula, String marca, String titular, int velocidadMax) {
        this.matricula = matricula;
        this.marca = marca;
        this.titular = titular;
        this.velocidadMax = velocidadMax;
        this.itv = true;
    }

    public void hacerRuido() {
        System.out.println("Runnnnnn");
    }

    @Override
    public String toString() {
        return "Moto " + marca + " (" + matricula + ") titular " + titular;
    }
}