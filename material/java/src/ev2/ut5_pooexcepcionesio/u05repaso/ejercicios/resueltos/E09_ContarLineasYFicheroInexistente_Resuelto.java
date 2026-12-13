package ev2.ut5_pooexcepcionesio.u05repaso.ejercicios.resueltos;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileReader;
import java.io.IOException;
import java.nio.file.Files;
import java.util.Arrays;
import java.util.Scanner;

/**
 * OBJETIVO:Crea un fichero temporal con tres lineas de texto fijas y cuenta cuantas lineas y
 * cuantas palabras tiene leyendolo con BufferedReader. Despues pide por teclado la ruta de otro
 * fichero e intentalo abrir: si no existe, captura FileNotFoundException y avisa.
 *
 * SOLUCIÓN:Cada linea suma uno al contador de lineas y trim().split("\\s+").length suma sus
 * palabras. Al abrir una ruta inexistente FileReader lanza FileNotFoundException, que se
 * captura antes que IOException por ser mas especifica.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_ContarLineasYFicheroInexistente_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        File fichero;
        teclado = new Scanner(System.in);
        fichero = null;
        String linea, ruta;
        int lineas = 0, palabras = 0;

        try {
            fichero = File.createTempFile("repaso_u05", ".txt");
            Files.write(fichero.toPath(), Arrays.asList("Java es potente", "Los ficheros guardan datos", "Fin"));

            try (BufferedReader lector = new BufferedReader(new FileReader(fichero))) {
                linea = lector.readLine();
                while (linea != null) {
                    lineas++;
                    palabras += linea.trim().split("\\s+").length;
                    linea = lector.readLine();
                }
            }
            System.out.println("Lineas: " + lineas + ", palabras: " + palabras);
        } catch (IOException error) {
            System.out.println("Error con el fichero temporal: " + error.getMessage());
        } finally {
            if (fichero != null) {
                fichero.delete();
            }
        }

        System.out.print("Ruta de otro fichero: ");
        ruta = teclado.nextLine();
        try (BufferedReader lector = new BufferedReader(new FileReader(ruta))) {
            System.out.println("Primera linea: " + lector.readLine());
        } catch (FileNotFoundException error) {
            System.out.println("El fichero no existe: " + ruta);
        } catch (IOException error) {
            System.out.println("Error de lectura: " + error.getMessage());
        }
    }
}
