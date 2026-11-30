package ev2.ut5_pooexcepcionesio.u05repaso.ejercicios.resueltos;

import java.util.Objects;
import java.util.Scanner;

/**
 * OBJETIVO:Crea una clase Punto con x e y que sobrescriba toString (devuelve (x, y)) y equals
 * (dos puntos son iguales si coinciden x e y). Lee las coordenadas de dos puntos por teclado y
 * muestra el resultado de comparar con == y con equals.
 *
 * SOLUCIÓN:== compara referencias, por eso dos objetos distintos con los mismos datos dan
 * false. equals sobrescrito compara el contenido. hashCode se sobrescribe a la vez con
 * Objects.hash.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_PuntoToStringEquals_Resuelto {
    static class Punto {
        private final int x;
        private final int y;

        public Punto(int x, int y) {
            this.x = x;
            this.y = y;
        }

        @Override
        public String toString() {
            return "(" + x + ", " + y + ")";
        }

        @Override
        public boolean equals(Object otro) {
            Punto punto;
            boolean iguales = false;

            if (otro instanceof Punto) {
                punto = (Punto) otro;
                iguales = x == punto.x && y == punto.y;
            }
            return iguales;
        }

        @Override
        public int hashCode() {
            return Objects.hash(x, y);
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Punto puntoUno;
        Punto puntoDos;
        int coordenadaX;
        int coordenadaY;

        System.out.print("X del primer punto: ");
        coordenadaX = Integer.parseInt(teclado.nextLine());
        System.out.print("Y del primer punto: ");
        coordenadaY = Integer.parseInt(teclado.nextLine());
        puntoUno = new Punto(coordenadaX, coordenadaY);

        System.out.print("X del segundo punto: ");
        coordenadaX = Integer.parseInt(teclado.nextLine());
        System.out.print("Y del segundo punto: ");
        coordenadaY = Integer.parseInt(teclado.nextLine());
        puntoDos = new Punto(coordenadaX, coordenadaY);

        System.out.println(puntoUno + " y " + puntoDos);
        System.out.println("Con ==: " + (puntoUno == puntoDos));
        System.out.println("Con equals: " + puntoUno.equals(puntoDos));
    }
}
