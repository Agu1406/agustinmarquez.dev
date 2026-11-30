package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo boolean esMayorDeEdad, que reciba la edad, y el metodo void
 * mostrarResultado, que reciba un boolean e imprima Mayor de edad o Menor de edad. main solo lee,
 * llama e imprime.
 *
 * SOLUCIÓN: Un metodo calcula y otro muestra: cada uno tiene una unica responsabilidad y main se
 * queda corto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_MayorDeEdadModular_Resuelto {
    public static boolean esMayorDeEdad(int edad) {
        return edad >= 18;
    }

    public static void mostrarResultado(boolean mayor) {
        if (mayor) {
            System.out.println("Mayor de edad");
        } else {
            System.out.println("Menor de edad");
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int edad;
        System.out.print("Edad: ");
        edad = teclado.nextInt();
        mostrarResultado(esMayorDeEdad(edad));
    }
}
