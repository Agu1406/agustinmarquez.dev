package ev2.EX2.E02_ExamenRA246.E01_NotasGrupo;

import java.util.Arrays;
import java.util.Locale;
import java.util.Scanner;
/**
 * Notas — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int cantidad = teclado.nextInt();
        int indice;
        int suma = 0;
        int maxima;
        int minima;
        double media;
        int porEncima = 0;
        int[] notas;

        if (cantidad == 0) {
            System.out.println("Sin notas");
            return;
        }

        notas = new int[cantidad];
        indice = 0;
        while (indice < cantidad) {
            notas[indice] = teclado.nextInt();
            suma += notas[indice];
            indice++;
        }
        media = suma / (double) cantidad;
        maxima = notas[0];
        minima = notas[0];
        indice = 0;
        while (indice < cantidad) {
            if (notas[indice] > maxima) {
                maxima = notas[indice];
            }
            if (notas[indice] < minima) {
                minima = notas[indice];
            }
            if (notas[indice] > media) {
                porEncima++;
            }
            indice++;
        }
        Arrays.sort(notas);
        System.out.printf(Locale.US, "Media: %.1f%n", media);
        System.out.println("Máxima: " + maxima);
        System.out.println("Mínima: " + minima);
        System.out.println("Por encima de la media: " + porEncima);
        System.out.print("Ordenadas:");
        indice = 0;
        while (indice < cantidad) {
            System.out.print(" " + notas[indice]);
            indice++;
        }
        System.out.println();
    }
}
