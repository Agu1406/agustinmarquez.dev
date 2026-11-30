package ev3.ut6_pooavanzadaestructuras.u02polimorfismo.ejercicios.resueltos;

/**
 * OBJETIVO: mostrarArea(Figura f).
 *
 * SOLUCIÓN: Parametro base.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E04_ParametroBase_Resuelto {

    abstract static class Figura {
        abstract double area();
    }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    static class Circulo extends Figura {
        double radio;
        Circulo(double radio) { this.radio = radio; }
        double area() { return 3.14159 * radio * radio; }
    }

    static void mostrarArea(Figura f) {
        System.out.println(f.area());
    }
    public static void main(String[] args) {
        mostrarArea(new Cuadrado(3));
    }
}
