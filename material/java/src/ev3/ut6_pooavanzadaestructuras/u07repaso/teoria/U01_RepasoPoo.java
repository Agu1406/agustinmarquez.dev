package ev3.ut6_pooavanzadaestructuras.u07repaso.teoria;

import java.util.ArrayList;
import java.util.List;

/**
 * Teoria: repaso de herencia, clase abstracta e interfaz (UT6).
 *
 * Resumen en una sola demo de lo visto en u01 a u04: una clase abstracta fija el contrato comun
 * (Figura), una interfaz anade una capacidad (Descriptible), las subclases heredan y
 * sobrescriben, y el polimorfismo permite tratar todas las figuras como Figura dentro de una
 * lista. Antes de examen, revisa tambien las practicas de u08examenes.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_RepasoPoo {

    interface Descriptible {
        String describir();
    }

    abstract static class Figura implements Descriptible {
        protected final String nombre;

        Figura(String nombre) {
            this.nombre = nombre;
        }

        abstract double area();

        @Override
        public String describir() {
            return nombre + " con area " + String.format("%.2f", area());
        }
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
        double areaTotal;

        figuras = new ArrayList<>();
        figuras.add(new Circulo(2));
        figuras.add(new Rectangulo(3, 4));
        areaTotal = 0;

        for (Figura figura : figuras) {
            System.out.println(figura.describir());
            areaTotal += figura.area();
        }
        System.out.println("\nArea total: " + String.format("%.2f", areaTotal));
    }
}
