package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo int cuadrado, que reciba un entero y devuelva su cuadrado. En main lee
 * un numero, guarda el resultado en una variable e imprimela.
 *
 * SOLUCIÓN: cuadrado devuelve numero * numero. main guarda el retorno en la variable resultado
 * antes de imprimirlo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_CuadradoGuardado_Resuelto {
    public static int cuadrado(int numero) {
        return numero * numero;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero;
        int resultado;
        System.out.print("Numero: ");
        numero = teclado.nextInt();
        resultado = cuadrado(numero);
        System.out.println("Cuadrado: " + resultado);
    }
}
