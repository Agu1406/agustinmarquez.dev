package ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U06_Metodos;

/**
 * Modelo Rectangulo.
 * 
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio
 *      GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Rectangulo {
    private double base;
    private double altura;

    Rectangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    double calcularArea() {
        return base * altura;
    }

    @Override
    public String toString() {
        return "¡Datos de la figura!\n"
                + "- Base: " + this.base + "\n"
                + "- Altura: " + this.altura + "\n"
                + "- Area: " + this.calcularArea() + "\n";
    }
}
