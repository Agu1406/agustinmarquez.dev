package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

/**
 * OBJETIVO:Escribe un metodo static double sumar(List<? extends Number> lista) que sume
 * cualquier lista de numeros. Pide dos enteros y dos decimales por teclado y muestra la suma de
 * la lista de Integer y la de Double.
 *
 * SOLUCIÓN:El comodin ? extends Number acepta List<Integer> y List<Double>. Cada elemento se
 * trata como Number y doubleValue lo convierte para acumular en un double.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_ComodinSumaNumeros_Resuelto {
    static double sumar(List<? extends Number> lista) {
        double suma = 0;

        for (Number numero : lista) {
            suma += numero.doubleValue();
        }
        return suma;
    }

    public static void main(String[] args) {
        Scanner teclado;
        List<Integer> enteros;
        List<Double> decimales;
        teclado = new Scanner(System.in);
        enteros = new ArrayList<>();
        decimales = new ArrayList<>();
        int contador;

        for (contador = 1; contador <= 2; contador++) {
            System.out.print("Entero " + contador + ": ");
            enteros.add(Integer.parseInt(teclado.nextLine()));
        }
        for (contador = 1; contador <= 2; contador++) {
            System.out.print("Decimal " + contador + ": ");
            decimales.add(Double.parseDouble(teclado.nextLine()));
        }

        System.out.println("Suma de enteros: " + sumar(enteros));
        System.out.println("Suma de decimales: " + sumar(decimales));
    }
}
