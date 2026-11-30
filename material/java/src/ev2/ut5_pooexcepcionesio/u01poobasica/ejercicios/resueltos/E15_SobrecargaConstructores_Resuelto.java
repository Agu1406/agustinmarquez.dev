package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Rectangulo} con dos constructores: uno con base y altura
 * y otro con un solo lado que construye un cuadrado. Crea un objeto con cada uno y
 * muestra el área de ambos.
 *
 * SOLUCIÓN: La sobrecarga permite varios constructores con distinta lista de parámetros.
 * Java elige uno según los argumentos del {@code new}. El de un lado deja base y altura
 * iguales.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E15_SobrecargaConstructores_Resuelto {

    static class Rectangulo {
        double base;
        double altura;

        Rectangulo(double base, double altura) {
            this.base = base;
            this.altura = altura;
        }

        Rectangulo(double lado) {
            this.base = lado;
            this.altura = lado;
        }

        double calcularArea() {
            return base * altura;
        }
    }

    public static void main(String[] args) {
        Rectangulo rectangulo = new Rectangulo(4, 6);
        Rectangulo cuadrado = new Rectangulo(5);

        System.out.println("Area del rectangulo: " + rectangulo.calcularArea());
        System.out.println("Area del cuadrado: " + cuadrado.calcularArea());
    }
}
