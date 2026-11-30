package ev3.EX3.E01_ExamenRA3ev.E01_FiguraDescriptible;

/**
 * Ver enunciado.md E01 EX3.
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Circulo implements Descriptible {
    private double radio;

    public Circulo(double radio) {
        this.radio = radio;
    }

    public String describir() {
        double area = Math.PI * radio * radio;
        return "Circulo radio=" + radio + " area=" + area;
    }
}
