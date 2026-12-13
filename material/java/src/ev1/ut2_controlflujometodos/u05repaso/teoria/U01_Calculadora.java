package ev1.ut2_controlflujometodos.u05repaso.teoria;

import java.util.Scanner;

/**
 * Repaso UT2: calculadora con menu y dos operandos {@code double}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Calculadora {

    public static double leerDouble(Scanner teclado, String mensaje) {
        double valor;

        System.out.print(mensaje);
        valor = teclado.nextDouble();
        return valor;
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;
        double operandoA;
        double operandoB;
        double resultado;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\n¡Opciones del menu!\n"
                    + "[1] - Sumar\n"
                    + "[2] - Restar\n"
                    + "[3] - Multiplicar\n"
                    + "[4] - Dividir\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            if (opcion >= 1 && opcion <= 4) {
                operandoA = leerDouble(teclado, "Primer numero: ");
                operandoB = leerDouble(teclado, "Segundo numero: ");
            }
            switch (opcion) {
            case 1:
                resultado = operandoA + operandoB;
                System.out.println("Resultado: " + resultado);
                break;
            case 2:
                resultado = operandoA - operandoB;
                System.out.println("Resultado: " + resultado);
                break;
            case 3:
                resultado = operandoA * operandoB;
                System.out.println("Resultado: " + resultado);
                break;
            case 4:
                if (operandoB != 0) {
                    resultado = operandoA / operandoB;
                    System.out.println("Resultado: " + resultado);
                } else {
                    System.out.println("No se puede dividir entre cero");
                }
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}
