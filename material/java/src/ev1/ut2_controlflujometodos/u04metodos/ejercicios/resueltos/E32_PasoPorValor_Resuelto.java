package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo void sumarDiez, que reciba un entero, le sume 10 e imprima el resultado
 * dentro del metodo. En main lee un numero, llama al metodo e imprime el valor de la variable
 * antes y despues.
 *
 * SOLUCIÓN: En Java los primitivos se pasan por valor: el metodo modifica su copia y la variable
 * de main no cambia.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E32_PasoPorValor_Resuelto {
    public static void sumarDiez(int numero) {
        numero = numero + 10;
        System.out.println("Dentro del metodo: " + numero);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero;
        System.out.print("Numero: ");
        numero = teclado.nextInt();
        System.out.println("Antes de llamar: " + numero);
        sumarDiez(numero);
        System.out.println("Despues de llamar: " + numero);
    }
}
