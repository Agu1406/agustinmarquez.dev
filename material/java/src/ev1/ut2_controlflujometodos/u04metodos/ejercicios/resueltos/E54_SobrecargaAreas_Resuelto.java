package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea dos versiones del metodo double calcularArea: una con un lado (cuadrado) y otra
 * con base y altura (rectangulo). En main lee los datos y llama a ambas.
 *
 * SOLUCIÓN: Un parametro calcula el area de un cuadrado y dos parametros la de un rectangulo: es
 * la misma idea con distintos datos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E54_SobrecargaAreas_Resuelto {
    public static double calcularArea(double lado) {
        return lado * lado;
    }

    public static double calcularArea(double base, double altura) {
        return base * altura;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double lado;
        double base;
        double altura;
        System.out.print("Lado del cuadrado: ");
        lado = teclado.nextDouble();
        System.out.print("Base del rectangulo: ");
        base = teclado.nextDouble();
        System.out.print("Altura del rectangulo: ");
        altura = teclado.nextDouble();
        System.out.println("Area cuadrado: " + calcularArea(lado));
        System.out.println("Area rectangulo: " + calcularArea(base, altura));
    }
}
