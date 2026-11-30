package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo int aMinutos, que reciba horas y minutos y devuelva el total de
 * minutos, y el metodo void mostrarDuracion, que reciba minutos totales e imprima X h Y min. En
 * main lee horas y minutos.
 *
 * SOLUCIÓN: aMinutos multiplica horas por 60 y suma minutos. mostrarDuracion usa / y % para volver
 * a separar horas y minutos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E66_HorasYMinutos_Resuelto {
    public static int aMinutos(int horas, int minutos) {
        return horas * 60 + minutos;
    }

    public static void mostrarDuracion(int minutosTotales) {
        int horas;
        int minutos;
        horas = minutosTotales / 60;
        minutos = minutosTotales % 60;
        System.out.println(horas + " h " + minutos + " min");
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int horas;
        int minutos;
        int total;
        System.out.print("Horas: ");
        horas = teclado.nextInt();
        System.out.print("Minutos: ");
        minutos = teclado.nextInt();
        total = aMinutos(horas, minutos);
        System.out.println("Total de minutos: " + total);
        mostrarDuracion(total);
    }
}
