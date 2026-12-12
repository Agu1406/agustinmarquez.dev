package ev2.EX2.E01_ExamenRA246.E02_CifradoCesar;

import java.util.Scanner;

/**
 * César — pendiente.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String minusculas = "abcdefghijklmnopqrstuvwxyz";
        String mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        String cadena;
        String cadenaCifrada;
        int desplazamiento;
        int cambiadas;
        int posicion;
        int indice;
        int nuevo;
        char caracter;

        System.out.println("Introduce el desplazamiento (numeros -26 o 26 no recomendados): ");
        desplazamiento = teclado.nextInt();
        teclado.nextLine();
        System.out.println("Introduce la cadena a cifrar: ");
        cadena = teclado.nextLine();

        if (desplazamiento > 26) {
            desplazamiento -= 26;
        } else if (desplazamiento < -26) {
            desplazamiento += 26;
        }

        // TODO: normalizar negativos a 0..25 si hace falta (ver Done)
        // TODO: recorrer con posicion; indexOf en minusculas/mayusculas; wrap; contar
        // TODO: imprimir "Cifrado: " y "Letras cambiadas: "
    }
}
