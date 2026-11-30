package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.pendientes;

/**
 * OBJETIVO: Crea la clase {@code Punto} con {@code x} e {@code y} privados y finales, sin
 * setters. El método {@code trasladar(dx, dy)} no modifica el objeto: devuelve un
 * {@code Punto} nuevo. Traslada un punto y muestra el original y el trasladado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E30_ObjetoInmutable_Pendiente {

    static class Punto {
        private int x; // TODO: marcarlo como final.
        private int y; // TODO: marcarlo como final.

        Punto(int x, int y) {
            // TODO: asignar x e y.
        }

        public int getX() {
            return x;
        }

        public int getY() {
            return y;
        }

        public Punto trasladar(int dx, int dy) {
            // TODO: devolver un Punto nuevo con x + dx e y + dy.
            return null;
        }
    }

    public static void main(String[] args) {
        // TODO 1: crear un Punto (2, 3).
        // TODO 2: trasladarlo (4, 1) guardando el resultado en otra variable.
        // TODO 3: mostrar original y trasladado.
    }
}
