package ev3.ut6_pooavanzadaestructuras.u01herencia.ejercicios.resueltos;

/**
 * OBJETIVO: Repaso: base, subclase, override y instanceof.
 *
 * SOLUCIÓN: Mini jerarquia Figura/Circulo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_RepasoHerencia_Resuelto {
    public static void main(String[] args) {
        Figura figura = new Circulo(2);
        System.out.println(figura.area());
        if (figura instanceof Circulo) {
            System.out.println("es circulo");
        }
    }

    static class Figura {
        double area() { return 0; }
    }

    static class Circulo extends Figura {
        private final double radio;
        Circulo(double radio) { this.radio = radio; }
        @Override double area() { return Math.PI * radio * radio; }
    }
}
