package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Define una clase abstracta Figura con area() y las subclases Circulo y Rectangulo.
 * Con una lista de figuras muestra la suma de areas y cual es la figura de mayor area.
 *
 * SOLUCIÓN: Se recorre la lista acumulando area() y guardando la figura con el area mas grande
 * hasta ese momento. Math.PI da el area del circulo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_FigurasAreaMayor_Resuelto {

    abstract static class Figura {
        protected final String nombre;

        Figura(String nombre) {
            this.nombre = nombre;
        }

        abstract double area();
    }

    static class Circulo extends Figura {
        private final double radio;

        Circulo(double radio) {
            super("Circulo");
            this.radio = radio;
        }

        @Override
        double area() {
            return Math.PI * radio * radio;
        }
    }

    static class Rectangulo extends Figura {
        private final double base;
        private final double altura;

        Rectangulo(double base, double altura) {
            super("Rectangulo");
            this.base = base;
            this.altura = altura;
        }

        @Override
        double area() {
            return base * altura;
        }
    }

    public static void main(String[] args) {
        List<Figura> figuras;
        Figura mayor;
        double suma;

        figuras = new ArrayList<>();
        figuras.add(new Circulo(1.5));
        figuras.add(new Rectangulo(3, 4));
        figuras.add(new Circulo(2));
        mayor = null;
        suma = 0;

        for (Figura figura : figuras) {
            suma += figura.area();
            if (mayor == null || figura.area() > mayor.area()) {
                mayor = figura;
            }
        }

        System.out.println("Suma de areas: " + String.format("%.2f", suma));
        System.out.println("Mayor: " + mayor.nombre + " con " + String.format("%.2f", mayor.area()));
    }
}
