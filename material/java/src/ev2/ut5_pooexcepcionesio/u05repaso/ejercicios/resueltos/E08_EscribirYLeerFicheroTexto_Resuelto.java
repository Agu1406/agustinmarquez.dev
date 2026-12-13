package ev2.ut5_pooexcepcionesio.u05repaso.ejercicios.resueltos;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.util.Scanner;

/**
 * OBJETIVO:Crea un fichero temporal, escribe en el tres lineas leidas por teclado con
 * BufferedWriter y despues leelo con BufferedReader mostrando cada linea. Usa
 * try-with-resources, captura IOException y borra el fichero al final.
 *
 * SOLUCIÓN:File.createTempFile crea un fichero que no ensucia el proyecto. try-with-resources
 * cierra escritor y lector solos. readLine devuelve null al terminar, y el bloque finally borra
 * el temporal.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_EscribirYLeerFicheroTexto_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        File fichero;
        teclado = new Scanner(System.in);
        fichero = null;
        String linea;
        int contador;

        try {
            fichero = File.createTempFile("repaso_u05", ".txt");

            try (BufferedWriter escritor = new BufferedWriter(new FileWriter(fichero))) {
                for (contador = 1; contador <= 3; contador++) {
                    System.out.print("Linea " + contador + ": ");
                    linea = teclado.nextLine();
                    escritor.write(linea);
                    escritor.newLine();
                }
            }

            System.out.println("Contenido del fichero:");
            try (BufferedReader lector = new BufferedReader(new FileReader(fichero))) {
                linea = lector.readLine();
                while (linea != null) {
                    System.out.println(linea);
                    linea = lector.readLine();
                }
            }
        } catch (IOException error) {
            System.out.println("Error de entrada/salida: " + error.getMessage());
        } finally {
            if (fichero != null) {
                fichero.delete();
            }
        }
    }
}
