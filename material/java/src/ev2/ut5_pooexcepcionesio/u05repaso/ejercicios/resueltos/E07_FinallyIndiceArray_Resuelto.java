package ev2.ut5_pooexcepcionesio.u05repaso.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO:Tienes un array con tres nombres. Pide un indice por teclado y muestra el nombre.
 * Controla el indice fuera de rango (ArrayIndexOutOfBoundsException) y el texto que no es
 * numero (NumberFormatException). En todos los casos, un bloque finally debe escribir Consulta
 * terminada.
 *
 * SOLUCIÓN:finally se ejecuta tanto si todo va bien como si salta una excepcion. Por eso el
 * mensaje final sale siempre, y cada catch trata un error distinto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_FinallyIndiceArray_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        String[] nombres;
        teclado = new Scanner(System.in);
        nombres = new String[] {"Ana", "Luis", "Marta"};
        String textoIndice;
        int posicion;

        System.out.print("Indice (0-2): ");
        textoIndice = teclado.nextLine();

        try {
            posicion = Integer.parseInt(textoIndice);
            System.out.println("Nombre: " + nombres[posicion]);
        } catch (ArrayIndexOutOfBoundsException error) {
            System.out.println("Ese indice no existe en el array");
        } catch (NumberFormatException error) {
            System.out.println("Debes escribir un numero entero");
        } finally {
            System.out.println("Consulta terminada");
        }
    }
}
