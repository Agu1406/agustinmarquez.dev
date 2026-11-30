package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo void cuentaAtras, que reciba un entero inicio e imprima los numeros
 * desde inicio hasta 1 y despues Despegue. En main lee el valor inicial.
 *
 * SOLUCIÓN: El parametro es una copia local, asi que el metodo puede decrementarlo con un while
 * sin afectar a la variable de main.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E20_VoidCuentaAtras_Resuelto {
    public static void cuentaAtras(int inicio) {
        while (inicio >= 1) {
            System.out.println(inicio);
            inicio--;
        }
        System.out.println("Despegue");
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int inicio;
        System.out.print("Inicio: ");
        inicio = teclado.nextInt();
        cuentaAtras(inicio);
        System.out.println("Valor de inicio en main: " + inicio);
    }
}
