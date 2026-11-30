package ev1.EX1.E07_ExamenRA2.E03_SimplificarFracciones;
import java.util.Scanner;
/**
 * Fracciones — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    static int mcd(int a, int b) {
        int x = a;
        int y = b;
        int resto;
        while (y != 0) {
            resto = x % y;
            x = y;
            y = resto;
        }
        return x;
    }

    static int mcm(int a, int b) {
        return a * b / mcd(a, b);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numerador = teclado.nextInt();
        int denominador = teclado.nextInt();
        int divisor;
        int numSimp;
        int denSimp;

        if (denominador == 0) {
            System.out.println("El denominador no puede ser 0.");
            return;
        }

        divisor = mcd(numerador, denominador);
        numSimp = numerador / divisor;
        denSimp = denominador / divisor;
        System.out.println("MCD: " + divisor);
        System.out.println("MCM: " + mcm(numerador, denominador));
        if (denSimp == 1) {
            System.out.println(numerador + "/" + denominador + " = " + numSimp);
        } else {
            System.out.println(numerador + "/" + denominador + " = " + numSimp + "/" + denSimp);
        }
    }
}
