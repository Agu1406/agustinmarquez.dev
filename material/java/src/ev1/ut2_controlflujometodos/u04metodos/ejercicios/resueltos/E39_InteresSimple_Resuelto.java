package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo double calcularInteres, que reciba capital, tasa anual en porcentaje y
 * anios, y devuelva el interes simple. En main lee los tres datos.
 *
 * SOLUCIÓN: El interes simple es capital * tasa / 100 * anios. Tres parametros de tipos distintos:
 * double, double e int.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E39_InteresSimple_Resuelto {
    public static double calcularInteres(double capital, double tasa, int anios) {
        return capital * tasa / 100 * anios;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double capital;
        double tasa;
        int anios;
        System.out.print("Capital: ");
        capital = teclado.nextDouble();
        System.out.print("Tasa anual (%): ");
        tasa = teclado.nextDouble();
        System.out.print("Anios: ");
        anios = teclado.nextInt();
        System.out.println("Interes: " + calcularInteres(capital, tasa, anios));
    }
}
