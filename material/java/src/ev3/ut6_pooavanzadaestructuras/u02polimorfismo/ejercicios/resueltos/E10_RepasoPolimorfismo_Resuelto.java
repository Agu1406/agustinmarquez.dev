package ev3.ut6_pooavanzadaestructuras.u02polimorfismo.ejercicios.resueltos;

/**
 * OBJETIVO: sumarAreas(Figura[]).
 *
 * SOLUCIÓN: Integracion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E10_RepasoPolimorfismo_Resuelto {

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

    static double sumarAreas(Figura[] figuras) {
        double suma = 0;
        int indice;
        for (indice = 0; indice < figuras.length; indice++) {
            suma += figuras[indice].area();
        }
        return suma;
    }
    public static void main(String[] args) {
        Figura[] figs = { new Cuadrado(2), new Circulo(1) };
        System.out.println(sumarAreas(figs));
    }
}
