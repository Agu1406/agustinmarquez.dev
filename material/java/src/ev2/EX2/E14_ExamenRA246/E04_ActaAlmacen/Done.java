package ev2.EX2.E14_ExamenRA246.E04_ActaAlmacen;

import java.util.Locale;
import java.util.Scanner;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: leer n productos y mostrar acta + mas caro.
 *
 * SOLUCION: array Producto; validar; max por precio con empate al primero.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad;
        int posicion;
        int indiceMaximo;
        String nombre;
        double precio;
        ProductoActa[] lista;

        cantidad = teclado.nextInt();
        teclado.nextLine();
        if (cantidad < 1 || cantidad > 5) {
            System.out.println("Datos no validos");
            return;
        }

        lista = new ProductoActa[cantidad];
        for (posicion = 0; posicion < cantidad; posicion++) {
            nombre = teclado.nextLine();
            if (!teclado.hasNextDouble()) {
                System.out.println("Datos no validos");
                return;
            }
            precio = teclado.nextDouble();
            teclado.nextLine();
            if (nombre == null || nombre.strip().isEmpty() || precio < 0) {
                System.out.println("Datos no validos");
                return;
            }
            lista[posicion] = new ProductoActa(nombre.strip(), precio);
        }

        indiceMaximo = 0;
        for (posicion = 0; posicion < cantidad; posicion++) {
            System.out.println(lista[posicion]);
            if (lista[posicion].precio > lista[indiceMaximo].precio) {
                indiceMaximo = posicion;
            }
        }
        System.out.println("Mas caro: " + lista[indiceMaximo].nombre);
    }
}

class ProductoActa {
    String nombre;
    double precio;

    ProductoActa(String nombre, double precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    @Override
    public String toString() {
        return String.format(Locale.US, "%s:%.2f", nombre, precio);
    }
}
