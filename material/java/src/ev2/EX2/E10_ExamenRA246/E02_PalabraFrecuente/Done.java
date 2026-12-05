package ev2.EX2.E10_ExamenRA246.E02_PalabraFrecuente;

import java.util.Arrays;
import java.util.Scanner;

/**
 * Palabra frecuente — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();
        String[] palabras;
        String[] distintas;
        String[] ordenadas;
        int indice;
        int indiceComparacion;
        int veces;
        int maxVeces;
        String masFrecuente;
        int numDistintas;
        boolean yaVista;
        int indiceDistinta;

        if (cantidad == 0) {
            System.out.println("Sin palabras");
            return;
        }

        palabras = new String[cantidad];
        indice = 0;
        while (indice < cantidad) {
            palabras[indice] = teclado.next();
            indice++;
        }

        maxVeces = 0;
        masFrecuente = palabras[0];
        indice = 0;
        while (indice < cantidad) {
            veces = 0;
            indiceComparacion = 0;
            while (indiceComparacion < cantidad) {
                if (palabras[indice].equals(palabras[indiceComparacion])) {
                    veces++;
                }
                indiceComparacion++;
            }
            if (veces > maxVeces) {
                maxVeces = veces;
                masFrecuente = palabras[indice];
            }
            indice++;
        }

        distintas = new String[cantidad];
        numDistintas = 0;
        indice = 0;
        while (indice < cantidad) {
            yaVista = false;
            indiceDistinta = 0;
            while (indiceDistinta < numDistintas) {
                if (distintas[indiceDistinta].equals(palabras[indice])) {
                    yaVista = true;
                }
                indiceDistinta++;
            }
            if (!yaVista) {
                distintas[numDistintas] = palabras[indice];
                numDistintas++;
            }
            indice++;
        }

        ordenadas = Arrays.copyOf(distintas, numDistintas);
        Arrays.sort(ordenadas);

        System.out.println("Más frecuente: " + masFrecuente);
        System.out.println("Veces: " + maxVeces);
        System.out.println("Distintas: " + numDistintas);
        System.out.print("Ordenadas:");
        indice = 0;
        while (indice < ordenadas.length) {
            System.out.print(" " + ordenadas[indice]);
            indice++;
        }
        System.out.println();
    }
}
