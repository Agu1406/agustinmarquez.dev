package ev3.EX3.E01_ExamenRA3ev.E01_FiguraDescriptible;

/**
 * Ver enunciado.md E01 EX3.
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Descriptible circulo = new Circulo(2.0);
        Descriptible rectangulo = new Rectangulo(3.0, 4.0);
        System.out.println(circulo.describir());
        System.out.println(rectangulo.describir());
    }
}
