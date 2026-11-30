package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Completa los métodos de instancia de {@code Rectangulo} para calcular el área
 * y el perímetro. En {@code main} crea un rectángulo de base 8 y altura 5 y muestra ambos
 * resultados.
 *
 * SOLUCIÓN: El área es {@code base * altura} y el perímetro es
 * {@code 2 * (base + altura)}. Con base 8 y altura 5 salen área 40.0 y perímetro 26.0.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_MetodosBasicos_Resuelto {

    static class Rectangulo {
        double base;
        double altura;

        Rectangulo(double base, double altura) {
            this.base = base;
            this.altura = altura;
        }

        double calcularArea() {
            return base * altura;
        }

        double calcularPerimetro() {
            return 2 * (base + altura);
        }
    }

    public static void main(String[] args) {
        Rectangulo rectangulo = new Rectangulo(8, 5);

        System.out.println("Area: " + rectangulo.calcularArea());
        System.out.println("Perimetro: " + rectangulo.calcularPerimetro());
    }
}
