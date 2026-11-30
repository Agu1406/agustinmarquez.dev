package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo boolean esPrimo, que reciba un entero y devuelva true si es primo,
 * probando divisores con un while. En main lee el numero.
 *
 * SOLUCIÓN: Un numero menor que 2 no es primo. Se prueban divisores desde 2 hasta la raiz; si
 * alguno divide, se devuelve false.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E50_ConBucleEsPrimo_Resuelto {
    public static boolean esPrimo(int numero) {
        int divisor;
        if (numero < 2) {
            return false;
        }
        divisor = 2;
        while (divisor * divisor <= numero) {
            if (numero % divisor == 0) {
                return false;
            }
            divisor++;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero;
        System.out.print("Numero: ");
        numero = teclado.nextInt();
        System.out.println("Es primo? " + esPrimo(numero));
    }
}
