package ev2.EX2.E12_ExamenRA246.E02_ValidadorClave;

import java.util.Scanner;

/**
 * Validador de clave — resuelto.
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
        String clave = teclado.nextLine();
        int indice = 0;
        char letra;
        boolean corta = clave.length() < 10;
        boolean faltaDigito = true;
        boolean faltaSimbolo = true;
        boolean tieneVocal = false;
        boolean tieneEspacio = false;
        boolean valida;

        while (indice < clave.length()) {
            letra = clave.charAt(indice);
            if (Character.isDigit(letra)) {
                faltaDigito = false;
            }
            if (letra == '@' || letra == '#' || letra == '$' || letra == '%' || letra == '&') {
                faltaSimbolo = false;
            }
            if (letra == 'a' || letra == 'e' || letra == 'i' || letra == 'o' || letra == 'u'
                    || letra == 'A' || letra == 'E' || letra == 'I' || letra == 'O' || letra == 'U') {
                tieneVocal = true;
            }
            if (Character.isWhitespace(letra)) {
                tieneEspacio = true;
            }
            indice++;
        }

        valida = !corta && !faltaDigito && !faltaSimbolo && !tieneVocal && !tieneEspacio;
        if (valida) {
            System.out.println("Clave válida");
        } else {
            System.out.println("Clave inválida:");
            if (corta) {
                System.out.println("- Tiene menos de 10 caracteres");
            }
            if (faltaDigito) {
                System.out.println("- Le falta un dígito");
            }
            if (faltaSimbolo) {
                System.out.println("- Le falta un símbolo @#$%&");
            }
            if (tieneVocal) {
                System.out.println("- Tiene vocales");
            }
            if (tieneEspacio) {
                System.out.println("- Tiene espacios");
            }
        }
    }
}
