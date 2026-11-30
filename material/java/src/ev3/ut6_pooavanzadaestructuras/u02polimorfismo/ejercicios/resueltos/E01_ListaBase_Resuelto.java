package ev3.ut6_pooavanzadaestructuras.u02polimorfismo.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Lista Figura con cuadrado y circulo; imprime areas con for-each.
 *
 * SOLUCIÓN: List<Figura> admite subtipos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E01_ListaBase_Resuelto {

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

    public static void main(String[] args) {
        java.util.List<Figura> figuras;
        Figura f;

        figuras = new java.util.ArrayList<>();
        figuras.add(new Cuadrado(2));
        figuras.add(new Circulo(1));
        for (Figura figura : figuras) {
            f = figura;
            System.out.println(f.area());
        }
    }
}
