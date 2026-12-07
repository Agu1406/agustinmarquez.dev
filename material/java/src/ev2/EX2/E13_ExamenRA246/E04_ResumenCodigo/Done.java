package ev2.EX2.E13_ExamenRA246.E04_ResumenCodigo;

import java.util.Scanner;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: leer texto y codigo; mostrar vocales, limpio y codigo.
 *
 * SOLUCION: countVowels + cleanLetters + Codigo strip/mayusculas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    public static int countVowels(String text) {
        int total;
        int posicion;
        char letra;

        if (text == null) {
            return 0;
        }
        total = 0;
        for (posicion = 0; posicion < text.length(); posicion++) {
            letra = Character.toLowerCase(text.charAt(posicion));
            if (letra == 'a' || letra == 'e' || letra == 'i'
                    || letra == 'o' || letra == 'u') {
                total++;
            }
        }
        return total;
    }

    public static String cleanLetters(String text) {
        StringBuilder limpio;
        int posicion;
        char letra;

        if (text == null) {
            return "";
        }
        limpio = new StringBuilder();
        for (posicion = 0; posicion < text.length(); posicion++) {
            letra = text.charAt(posicion);
            if (Character.isLetter(letra)) {
                limpio.append(letra);
            }
        }
        return limpio.toString().toLowerCase();
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String linea;
        String bruto;
        String normalizado;

        linea = teclado.nextLine();
        System.out.println("Vocales: " + countVowels(linea));
        System.out.println("Limpio: " + cleanLetters(linea));

        bruto = teclado.nextLine();
        if (bruto == null) {
            System.out.println("Codigo no valido");
            return;
        }
        normalizado = bruto.strip().toUpperCase();
        if (normalizado.isEmpty()) {
            System.out.println("Codigo no valido");
        } else {
            System.out.println("Codigo: " + normalizado);
        }
    }
}
