package ev3.EX3.E02_ExamenRA3ev.E03_ExportarCsv;

import java.io.PrintWriter;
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
        int cantidad = teclado.nextInt();
        teclado.nextLine();
        try (PrintWriter escritor = new PrintWriter("salida.csv")) {
            int contador = 0;
            while (contador < cantidad) {
                escritor.println(teclado.nextLine());
                contador++;
            }
            System.out.println("Exportado");
        } catch (Exception error) {
            System.out.println("Error de escritura");
        }
    }
}
