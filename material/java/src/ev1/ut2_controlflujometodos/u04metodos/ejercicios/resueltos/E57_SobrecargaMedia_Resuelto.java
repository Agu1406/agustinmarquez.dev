package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea dos versiones del metodo double media: una con dos numeros y otra con tres. En
 * main lee tres notas y calcula las dos medias.
 *
 * SOLUCIÓN: Se suma y se divide entre la cantidad de parametros de cada version.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E57_SobrecargaMedia_Resuelto {
    public static double media(double primero, double segundo) {
        return (primero + segundo) / 2;
    }

    public static double media(double primero, double segundo, double tercero) {
        return (primero + segundo + tercero) / 3;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double notaUno;
        double notaDos;
        double notaTres;
        System.out.print("Nota 1: ");
        notaUno = teclado.nextDouble();
        System.out.print("Nota 2: ");
        notaDos = teclado.nextDouble();
        System.out.print("Nota 3: ");
        notaTres = teclado.nextDouble();
        System.out.println("Media de dos: " + media(notaUno, notaDos));
        System.out.println("Media de tres: " + media(notaUno, notaDos, notaTres));
    }
}
