package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo String parOImpar, que reciba un entero y devuelva la palabra par o
 * impar. En main lee el numero e imprime El numero es X.
 *
 * SOLUCIÓN: El operador ternario elige el texto segun numero % 2 == 0 y el metodo lo devuelve.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E27_RetornaStringParidad_Resuelto {
    public static String parOImpar(int numero) {
        return numero % 2 == 0 ? "par" : "impar";
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero;
        System.out.print("Numero: ");
        numero = teclado.nextInt();
        System.out.println("El numero es " + parOImpar(numero));
    }
}
