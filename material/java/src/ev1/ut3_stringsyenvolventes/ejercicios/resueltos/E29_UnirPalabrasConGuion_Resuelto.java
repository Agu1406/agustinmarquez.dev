package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Pide tres palabras por teclado y unelas con un guion entre ellas usando un
 * StringBuilder. Muestra el resultado.
 *
 * SOLUCIÓN: Un for lee cada palabra con teclado.nextLine y la anade al StringBuilder. El guion
 * solo se anade si no es la ultima palabra.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E29_UnirPalabrasConGuion_Resuelto {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        StringBuilder resultado = new StringBuilder();
        String palabra;
        int paso;

        for (paso = 1; paso <= 3; paso++) {
            System.out.print("Introduce la palabra " + paso + " --> ");
            palabra = teclado.nextLine();
            resultado.append(palabra);
            if (paso < 3) {
                resultado.append("-");
            }
        }
        System.out.println("Resultado: " + resultado);
    }
}
