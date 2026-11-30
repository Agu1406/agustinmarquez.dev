package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo char primeraLetra, que reciba un String y devuelva su primer caracter.
 * En main lee una palabra e imprime la inicial.
 *
 * SOLUCIÓN: charAt(0) devuelve el primer caracter, y el tipo de retorno del metodo es char.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E29_RetornaCharInicial_Resuelto {
    public static char primeraLetra(String texto) {
        return texto.charAt(0);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String palabra;
        char inicial;
        System.out.print("Palabra: ");
        palabra = teclado.nextLine();
        inicial = primeraLetra(palabra);
        System.out.println("Inicial: " + inicial);
    }
}
