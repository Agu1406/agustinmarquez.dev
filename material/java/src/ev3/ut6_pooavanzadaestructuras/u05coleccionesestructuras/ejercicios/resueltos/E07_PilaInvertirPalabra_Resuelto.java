package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

import java.util.ArrayDeque;
import java.util.Deque;

/**
 * OBJETIVO: Usa una pila (ArrayDeque) para invertir la palabra reconocer y comprueba si es un
 * palindromo.
 *
 * SOLUCIÓN: Se apila cada caracter con push, se desapila con pop construyendo la palabra
 * inversa y se compara con la original.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_PilaInvertirPalabra_Resuelto {

    public static void main(String[] args) {
        String palabra;
        Deque<Character> pila;
        StringBuilder invertida;
        int indice;
        boolean esPalindromo;

        palabra = "reconocer";
        pila = new ArrayDeque<>();
        invertida = new StringBuilder();

        for (indice = 0; indice < palabra.length(); indice++) {
            pila.push(palabra.charAt(indice));
        }
        while (!pila.isEmpty()) {
            invertida.append(pila.pop());
        }
        esPalindromo = palabra.equals(invertida.toString());

        System.out.println("Original: " + palabra);
        System.out.println("Invertida: " + invertida);
        System.out.println("Es palindromo: " + esPalindromo);
    }
}
