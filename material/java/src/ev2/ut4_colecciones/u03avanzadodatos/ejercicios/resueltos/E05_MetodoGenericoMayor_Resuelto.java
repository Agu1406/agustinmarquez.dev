package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO:Escribe un metodo generico <T extends Comparable<T>> T mayor(T primero, T segundo)
 * que devuelva el mayor de los dos. Usalo con dos enteros y con dos palabras leidos por teclado
 * (en Strings, mayor es el que va despues alfabeticamente).
 *
 * SOLUCIÓN:El limite superior extends Comparable<T> garantiza que existe compareTo. Si
 * compareTo es mayor o igual que cero, gana el primero; si no, el segundo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_MetodoGenericoMayor_Resuelto {
    static <T extends Comparable<T>> T mayor(T primero, T segundo) {
        T resultado;

        if (primero.compareTo(segundo) >= 0) {
            resultado = primero;
        } else {
            resultado = segundo;
        }
        return resultado;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numeroUno;
        int numeroDos;
        String palabraUno;
        String palabraDos;

        System.out.print("Primer entero: ");
        numeroUno = Integer.parseInt(teclado.nextLine());
        System.out.print("Segundo entero: ");
        numeroDos = Integer.parseInt(teclado.nextLine());
        System.out.print("Primera palabra: ");
        palabraUno = teclado.nextLine();
        System.out.print("Segunda palabra: ");
        palabraDos = teclado.nextLine();

        System.out.println("Entero mayor: " + mayor(numeroUno, numeroDos));
        System.out.println("Palabra mayor: " + mayor(palabraUno, palabraDos));
    }
}
