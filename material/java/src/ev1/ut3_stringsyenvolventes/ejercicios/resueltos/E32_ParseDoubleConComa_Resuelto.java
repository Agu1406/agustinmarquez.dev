package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Pide un numero decimal por teclado (con punto o con coma), limpialo con trim y
 * cambia la coma por punto antes de convertirlo con Double.parseDouble. Muestra el numero y su
 * doble.
 *
 * SOLUCIÓN: El texto leido se limpia con trim y replace antes de convertirse. Si la coma no se
 * cambia, parseDouble lanza NumberFormatException.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E32_ParseDoubleConComa_Resuelto {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String cadena;
        double numero;

        System.out.print("Introduce un numero (usa . o ,) --> ");
        cadena = teclado.nextLine();
        cadena = cadena.trim().replace(',', '.');
        numero = Double.parseDouble(cadena);
        System.out.println("Numero: " + numero);
        System.out.println("Doble: " + (numero * 2));
    }
}
