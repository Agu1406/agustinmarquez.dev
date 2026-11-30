package ev3.EX3.E01_ExamenRA3ev.E03_NotasFichero;

import java.io.BufferedReader;
import java.io.FileReader;
import java.util.Locale;
import java.util.Scanner;

/**
 * Ver enunciado.md E01 EX3.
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
        String ruta = teclado.nextLine();
        int cantidad = 0;
        double suma = 0;
        try (BufferedReader lector = new BufferedReader(new FileReader(ruta))) {
            String linea = lector.readLine();
            while (linea != null) {
                String[] partes = linea.split(";");
                if (partes.length == 2) {
                    suma += Double.parseDouble(partes[1].trim());
                    cantidad++;
                }
                linea = lector.readLine();
            }
        } catch (Exception error) {
            System.out.println("Error de lectura");
            return;
        }
        if (cantidad == 0) {
            System.out.println("Sin notas");
        } else {
            System.out.printf(Locale.US, "Media: %.2f%n", suma / cantidad);
        }
    }
}
