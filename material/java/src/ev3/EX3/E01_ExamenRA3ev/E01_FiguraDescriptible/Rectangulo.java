package ev3.EX3.E01_ExamenRA3ev.E01_FiguraDescriptible;

/**
 * Ver enunciado.md E01 EX3.
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Rectangulo implements Descriptible {
    private double base;
    private double altura;

    public Rectangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    public String describir() {
        return "Rectangulo base=" + base + " altura=" + altura + " area=" + (base * altura);
    }
}
