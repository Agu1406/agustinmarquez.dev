package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo double calcularMedia, que reciba tres notas y devuelva su media. En
 * main lee las tres notas e imprime la media.
 *
 * SOLUCIÓN: Tres parametros del mismo tipo: se suman, se dividen entre 3.0 y se devuelve el
 * resultado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E33_MediaDeTresNotas_Resuelto {
    public static double calcularMedia(double notaUno, double notaDos, double notaTres) {
        double suma;
        suma = notaUno + notaDos + notaTres;
        return suma / 3.0;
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
        System.out.println("Media: " + calcularMedia(notaUno, notaDos, notaTres));
    }
}
