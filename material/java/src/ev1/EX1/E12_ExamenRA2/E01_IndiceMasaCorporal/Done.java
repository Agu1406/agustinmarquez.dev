package ev1.EX1.E12_ExamenRA2.E01_IndiceMasaCorporal;

import java.util.Locale;
import java.util.Scanner;

/**
 * IMC — resuelto.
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
        double peso = teclado.nextDouble();
        double altura = teclado.nextDouble();
        double imc;
        String categoria;

        if (peso <= 0 || altura <= 0) {
            System.out.println("Datos no válidos");
            return;
        }

        imc = peso / (altura * altura);
        if (imc < 18.5) {
            categoria = "Bajo peso";
        } else if (imc < 25) {
            categoria = "Normal";
        } else if (imc < 30) {
            categoria = "Sobrepeso";
        } else {
            categoria = "Obesidad";
        }

        System.out.printf(Locale.US, "IMC: %.1f%n", imc);
        System.out.println("Categoría: " + categoria);
    }
}
