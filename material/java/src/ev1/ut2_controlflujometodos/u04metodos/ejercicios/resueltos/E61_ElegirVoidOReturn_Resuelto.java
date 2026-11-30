package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo double calcularPrecioConIva (devuelve) y el metodo void mostrarPrecio
 * (imprime). En main lee un precio sin IVA, calcula con IVA del 21% y muestralo. Justifica por que
 * uno devuelve y el otro no.
 *
 * SOLUCIÓN: Calcular produce un dato que main necesita, asi que devuelve. Mostrar solo hace una
 * accion visible, asi que es void.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E61_ElegirVoidOReturn_Resuelto {
    public static double calcularPrecioConIva(double precio) {
        return precio * 1.21;
    }

    public static void mostrarPrecio(double precioFinal) {
        System.out.println("Precio con IVA: " + precioFinal);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double precio;
        double precioFinal;
        System.out.print("Precio sin IVA: ");
        precio = teclado.nextDouble();
        precioFinal = calcularPrecioConIva(precio);
        mostrarPrecio(precioFinal);
    }
}
