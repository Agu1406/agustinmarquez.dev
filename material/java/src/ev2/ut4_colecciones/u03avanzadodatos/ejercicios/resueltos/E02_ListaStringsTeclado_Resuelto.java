package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Scanner;

/**
 * OBJETIVO:Crea un ArrayList<String>, pide tres palabras por teclado, guardalas y muestra la
 * lista completa y su tamano. Comprueba que el compilador no deja anadir un Integer.
 *
 * SOLUCIÓN:ArrayList<String> fija el tipo de los elementos. add solo acepta String y size
 * devuelve cuantos hay. Intentar add(5) daria error de compilacion, que es la ventaja de los
 * genericos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_ListaStringsTeclado_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        ArrayList<String> palabras;
        teclado = new Scanner(System.in);
        palabras = new ArrayList<>();
        String palabra;
        int contador;

        for (contador = 1; contador <= 3; contador++) {
            System.out.print("Palabra " + contador + ": ");
            palabra = teclado.nextLine();
            palabras.add(palabra);
        }

        System.out.println("Lista: " + palabras);
        System.out.println("Tamano: " + palabras.size());
    }
}
