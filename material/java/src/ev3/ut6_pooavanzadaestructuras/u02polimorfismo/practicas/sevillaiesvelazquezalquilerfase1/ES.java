package ev3.ut6_pooavanzadaestructuras.u02polimorfismo.practicas.sevillaiesvelazquezalquilerfase1;

import java.util.Scanner;

public class ES {
    private static final Scanner teclado = new Scanner(System.in);

    public static int leerEntero(String mensaje, int minimo) {
        int valor;
        boolean valido = false;
        do {
            System.out.print(mensaje);
            if (teclado.hasNextInt()) {
                valor = teclado.nextInt();
                teclado.nextLine();
                if (valor >= minimo) {
                    valido = true;
                } else {
                    System.out.println("El valor debe ser mayor o igual que " + minimo);
                }
            } else {
                System.out.println("Debe introducir un numero entero");
                teclado.nextLine();
                valor = minimo;
            }
        } while (!valido);
        return valor;
    }

    public static double leerReal(String mensaje, double minimo) {
        double valor;
        boolean valido = false;
        do {
            System.out.print(mensaje);
            if (teclado.hasNextDouble()) {
                valor = teclado.nextDouble();
                teclado.nextLine();
                if (valor >= minimo) {
                    valido = true;
                } else {
                    System.out.println("El valor debe ser mayor o igual que " + minimo);
                }
            } else {
                System.out.println("Debe introducir un numero real");
                teclado.nextLine();
                valor = minimo;
            }
        } while (!valido);
        return valor;
    }

    public static String leerCadena(String mensaje) {
        System.out.print(mensaje);
        return teclado.nextLine();
    }
}

