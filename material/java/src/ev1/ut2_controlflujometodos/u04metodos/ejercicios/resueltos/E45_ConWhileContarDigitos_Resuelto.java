package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo int contarDigitos, que reciba un entero y devuelva cuantas cifras tiene
 * usando un while (el 0 tiene una cifra). En main lee el numero.
 *
 * SOLUCIÓN: Se divide entre 10 hasta llegar a 0 contando las vueltas. El caso 0 se trata aparte
 * porque el while no entraria.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E45_ConWhileContarDigitos_Resuelto {
    public static int contarDigitos(int numero) {
        int cifras;
        numero = Math.abs(numero);
        if (numero == 0) {
            return 1;
        }
        cifras = 0;
        while (numero > 0) {
            numero = numero / 10;
            cifras++;
        }
        return cifras;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero;
        System.out.print("Numero: ");
        numero = teclado.nextInt();
        System.out.println("Cifras: " + contarDigitos(numero));
    }
}
