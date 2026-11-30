package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO:Crea una clase generica Par<A, B> con dos campos de tipos distintos. Pide un nombre
 * y una nota decimal por teclado, guardalos en un Par<String, Double> y muestra ambos con los
 * getters.
 *
 * SOLUCIÓN:Una clase puede tener varios parametros de tipo. El constructor recibe A y B, y los
 * getters devuelven cada tipo concreto. Aqui A es String y B es Double.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_ParGenerico_Resuelto {
    static class Par<A, B> {
        private final A primero;
        private final B segundo;

        public Par(A primero, B segundo) {
            this.primero = primero;
            this.segundo = segundo;
        }

        public A getPrimero() {
            return primero;
        }

        public B getSegundo() {
            return segundo;
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Par<String, Double> alumno;
        String nombre;
        double nota;

        System.out.print("Nombre: ");
        nombre = teclado.nextLine();
        System.out.print("Nota: ");
        nota = Double.parseDouble(teclado.nextLine());

        alumno = new Par<>(nombre, nota);

        System.out.println("Alumno: " + alumno.getPrimero());
        System.out.println("Nota: " + alumno.getSegundo());
    }
}
