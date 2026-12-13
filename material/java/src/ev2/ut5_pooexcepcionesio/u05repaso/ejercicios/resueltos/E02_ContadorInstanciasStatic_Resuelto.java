package ev2.ut5_pooexcepcionesio.u05repaso.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO:Crea una clase Producto con nombre, precio y un atributo static totalCreados que
 * aumente en el constructor. Lee tres productos por teclado, guardalos en un array, muestralos
 * y escribe cuantos se han creado usando el metodo static.
 *
 * SOLUCIÓN:totalCreados pertenece a la clase y no a cada objeto, por eso se incrementa en el
 * constructor y se consulta con Producto.getTotalCreados() sin necesidad de una instancia.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_ContadorInstanciasStatic_Resuelto {
    static class Producto {
        private static int totalCreados = 0;
        private final String nombre;
        private final double precio;

        public Producto(String nombre, double precio) {
            this.nombre = nombre;
            this.precio = precio;
            totalCreados++;
        }

        public static int getTotalCreados() {
            return totalCreados;
        }

        @Override
        public String toString() {
            return nombre + " (" + precio + " euros)";
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        Producto[] productos;
        teclado = new Scanner(System.in);
        productos = new Producto[3];
        String nombre;
        double precio;
        int indice;

        for (indice = 0; indice < productos.length; indice++) {
            System.out.print("Nombre del producto " + (indice + 1) + ": ");
            nombre = teclado.nextLine();
            System.out.print("Precio: ");
            precio = Double.parseDouble(teclado.nextLine());
            productos[indice] = new Producto(nombre, precio);
        }

        for (indice = 0; indice < productos.length; indice++) {
            System.out.println(productos[indice]);
        }
        System.out.println("Productos creados: " + Producto.getTotalCreados());
    }
}
