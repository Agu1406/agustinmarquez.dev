package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Punto} con {@code x} e {@code y} privados y finales, sin
 * setters. El método {@code trasladar(dx, dy)} no modifica el objeto: devuelve un
 * {@code Punto} nuevo. Traslada un punto y muestra el original y el trasladado.
 *
 * SOLUCIÓN: Con atributos {@code final} el objeto no cambia después de crearse.
 * {@code trasladar} construye otro objeto con las coordenadas nuevas y el original queda
 * intacto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E30_ObjetoInmutable_Resuelto {

    static class Punto {
        private final int x;
        private final int y;

        Punto(int x, int y) {
            this.x = x;
            this.y = y;
        }

        public int getX() {
            return x;
        }

        public int getY() {
            return y;
        }

        public Punto trasladar(int dx, int dy) {
            return new Punto(x + dx, y + dy);
        }
    }

    public static void main(String[] args) {
        Punto original = new Punto(2, 3);
        Punto trasladado = original.trasladar(4, 1);

        System.out.println("Original: (" + original.getX() + ", " + original.getY() + ")");
        System.out.println("Trasladado: (" + trasladado.getX() + ", " + trasladado.getY() + ")");
    }
}
