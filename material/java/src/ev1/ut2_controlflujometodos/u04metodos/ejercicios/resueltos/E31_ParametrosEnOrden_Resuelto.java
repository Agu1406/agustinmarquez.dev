package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo String presentar, que reciba un String nombre y un int edad y devuelva
 * Nombre tiene X anios. En main lee ambos datos y llama al metodo en el orden correcto.
 *
 * SOLUCIÓN: Los argumentos se asignan por posicion: el primero al String y el segundo al int.
 * Cambiar el orden no compila.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E31_ParametrosEnOrden_Resuelto {
    public static String presentar(String nombre, int edad) {
        return nombre + " tiene " + edad + " anios";
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombre;
        int edad;
        System.out.print("Nombre: ");
        nombre = teclado.nextLine();
        System.out.print("Edad: ");
        edad = teclado.nextInt();
        System.out.println(presentar(nombre, edad));
    }
}
