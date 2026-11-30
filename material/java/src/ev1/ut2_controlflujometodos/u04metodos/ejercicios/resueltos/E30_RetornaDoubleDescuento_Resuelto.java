package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo double aplicarDescuento, que reciba un precio y un porcentaje y
 * devuelva el precio final. En main lee ambos datos e imprime Precio final:.
 *
 * SOLUCIÓN: El precio final es precio - precio * porcentaje / 100. El metodo devuelve el valor y
 * main lo imprime.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E30_RetornaDoubleDescuento_Resuelto {
    public static double aplicarDescuento(double precio, double porcentaje) {
        return precio - precio * porcentaje / 100;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double precio;
        double porcentaje;
        double precioFinal;
        System.out.print("Precio: ");
        precio = teclado.nextDouble();
        System.out.print("Descuento (%): ");
        porcentaje = teclado.nextDouble();
        precioFinal = aplicarDescuento(precio, porcentaje);
        System.out.println("Precio final: " + precioFinal);
    }
}
