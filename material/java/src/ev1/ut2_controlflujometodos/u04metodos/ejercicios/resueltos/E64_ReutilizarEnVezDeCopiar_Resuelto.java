package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo double calcularAreaCirculo y, reutilizandolo, el metodo double
 * calcularAreaCorona, que reciba radio exterior e interior y devuelva la diferencia de areas. En
 * main lee ambos radios.
 *
 * SOLUCIÓN: calcularAreaCorona llama dos veces a calcularAreaCirculo en lugar de repetir la
 * formula: si cambia la formula, se cambia en un solo sitio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E64_ReutilizarEnVezDeCopiar_Resuelto {
    public static double calcularAreaCirculo(double radio) {
        return Math.PI * radio * radio;
    }

    public static double calcularAreaCorona(double radioExterior, double radioInterior) {
        return calcularAreaCirculo(radioExterior) - calcularAreaCirculo(radioInterior);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double radioExterior;
        double radioInterior;
        System.out.print("Radio exterior: ");
        radioExterior = teclado.nextDouble();
        System.out.print("Radio interior: ");
        radioInterior = teclado.nextDouble();
        System.out.println("Area de la corona: " + calcularAreaCorona(radioExterior, radioInterior));
    }
}
