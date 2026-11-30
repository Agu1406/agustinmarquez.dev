package ev3.ut6_pooavanzadaestructuras.u02polimorfismo.teoria;

/**
 * OBJETIVO: Polimorfismo: referencia de tipo base a objeto de subclase.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Polimorfismo {
    abstract static class Figura { abstract double area(); }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    public static void main(String[] args) {
        Figura f = new Cuadrado(4);
        System.out.println(f.area());
    }
}
