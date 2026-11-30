package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Punto} con {@code x} e {@code y}. Añade un constructor
 * de copia {@code Punto(Punto otro)}. Crea un punto, cópialo, cambia la copia y muestra
 * que el original no se modifica.
 *
 * SOLUCIÓN: El constructor de copia recibe otro objeto de la misma clase y copia sus
 * valores en un objeto nuevo. Son dos objetos distintos, así que cambiar la copia no toca
 * el original.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E19_ConstructorDeCopia_Resuelto {

    static class Punto {
        int x;
        int y;

        Punto(int x, int y) {
            this.x = x;
            this.y = y;
        }

        Punto(Punto otro) {
            this.x = otro.x;
            this.y = otro.y;
        }
    }

    public static void main(String[] args) {
        Punto original = new Punto(3, 4);
        Punto copia = new Punto(original);

        copia.x = 10;

        System.out.println("Original: (" + original.x + ", " + original.y + ")");
        System.out.println("Copia: (" + copia.x + ", " + copia.y + ")");
    }
}
