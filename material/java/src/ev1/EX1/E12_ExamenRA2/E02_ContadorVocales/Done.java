package ev1.EX1.E12_ExamenRA2.E02_ContadorVocales;

import java.util.Locale;
import java.util.Scanner;

/**
 * Ver enunciado.md del examen E12.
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
        int vocales = 0;
        int lecturas = 0;
        int codigo = teclado.nextInt();
        while (codigo != -1) {
            lecturas++;
            char letra = (char) codigo;
            if (letra == 'a' || letra == 'e' || letra == 'i' || letra == 'o' || letra == 'u'
                    || letra == 'A' || letra == 'E' || letra == 'I' || letra == 'O' || letra == 'U') {
                vocales++;
            }
            codigo = teclado.nextInt();
        }
        if (lecturas == 0) {
            System.out.println("Sin datos");
        } else {
            System.out.println("Vocales: " + vocales);
        }
    }
}
