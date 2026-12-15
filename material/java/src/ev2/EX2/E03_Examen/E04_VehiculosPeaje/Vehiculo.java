package ev2.EX2.E03_Examen.E04_VehiculosPeaje;

/**
 * Vehiculo abstracto del peaje.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public abstract class Vehiculo {
    protected String matricula;
    protected int ejes;

    public Vehiculo(String matricula, int ejes) throws TipoInvalidoException {
        if (matricula == null || matricula.isEmpty()) {
            throw new TipoInvalidoException("Matricula vacia");
        }
        if (ejes < 1) {
            throw new TipoInvalidoException("Ejes invalidos: " + ejes);
        }
        this.matricula = matricula;
        this.ejes = ejes;
    }

    public abstract double importe();

    public abstract String tipo();

    public String getMatricula() {
        return matricula;
    }
}
