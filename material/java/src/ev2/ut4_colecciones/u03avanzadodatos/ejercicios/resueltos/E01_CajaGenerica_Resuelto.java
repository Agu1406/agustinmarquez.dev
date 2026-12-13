package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO:Crea una clase generica Caja<T> con los metodos guardar(T) y obtener(). Pide por
 * teclado un nombre y una edad, guardalos en una Caja<String> y en una Caja<Integer> y
 * muestralos.
 *
 * SOLUCIÓN:La clase interna usa el parametro de tipo T para el campo contenido. Cada caja se
 * instancia con su tipo (String o Integer) y obtener devuelve ese mismo tipo sin casteos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_CajaGenerica_Resuelto {
    static class Caja<T> {
        private T contenido;

        public void guardar(T contenido) {
            this.contenido = contenido;
        }

        public T obtener() {
            return contenido;
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        Caja<String> cajaNombre;
        Caja<Integer> cajaEdad;
        teclado = new Scanner(System.in);
        cajaNombre = new Caja<>();
        cajaEdad = new Caja<>();
        String nombre;
        int edad;

        System.out.print("Nombre: ");
        nombre = teclado.nextLine();
        System.out.print("Edad: ");
        edad = Integer.parseInt(teclado.nextLine());

        cajaNombre.guardar(nombre);
        cajaEdad.guardar(edad);

        System.out.println("Caja de String: " + cajaNombre.obtener());
        System.out.println("Caja de Integer: " + cajaEdad.obtener());
    }
}
