package ev2.EX2.E01_ExamenRA246.E02_CifradoCesar;

import java.util.Scanner;

/**
 * César — pendiente.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int desplazamiento, cambiadas, posicion, indice, nuevo;
        String cadena, cadenaCifrada, minusculas, mayusculas;
        char caracter;

        minusculas = "abcdefghijklmnopqrstuvwxyz";
        mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        cadenaCifrada = "";
        cambiadas = 0;

        desplazamiento = teclado.nextInt();
        teclado.nextLine();
        cadena = teclado.nextLine();

        // TODO: normalizar desplazamiento a 0..25
        // TODO: recorrer cadena; cifrar letras; contar cambiadas
        // TODO: imprimir "Cifrado: " y "Letras cambiadas: "
    }
}
