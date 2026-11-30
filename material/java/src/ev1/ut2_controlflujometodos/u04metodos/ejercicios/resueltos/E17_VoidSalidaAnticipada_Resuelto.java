package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo void mostrarRaiz, que reciba un double. Si es negativo imprime No
 * existe raiz real y termina con return; si no, imprime su raiz cuadrada. En main lee el numero.
 *
 * SOLUCIÓN: En un metodo void, return; sin valor sale del metodo antes de llegar al final. Evita
 * meter el resto del codigo en un else.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E17_VoidSalidaAnticipada_Resuelto {
    public static void mostrarRaiz(double numero) {
        if (numero < 0) {
            System.out.println("No existe raiz real");
            return;
        }
        System.out.println("Raiz: " + Math.sqrt(numero));
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double numero;
        System.out.print("Numero: ");
        numero = teclado.nextDouble();
        mostrarRaiz(numero);
    }
}
