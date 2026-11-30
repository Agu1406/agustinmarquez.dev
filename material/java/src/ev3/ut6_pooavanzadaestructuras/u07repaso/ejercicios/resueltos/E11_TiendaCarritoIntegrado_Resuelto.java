package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

/**
 * OBJETIVO: Crea la clase abstracta Producto con precioFinal() y las subclases Libro (IVA 4 por
 * ciento) y Camiseta (IVA 21 por ciento). Con un carrito calcula el total, el total por tipo
 * con un TreeMap y ordena de mayor a menor precio final.
 *
 * SOLUCIÓN: Cada subclase aplica su IVA en precioFinal. Un for-each acumula el total y, con
 * merge, el total por tipo. list.sort con Comparator.comparingDouble(...).reversed() ordena el
 * carrito.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E11_TiendaCarritoIntegrado_Resuelto {

    abstract static class Producto {
        protected final String nombre;
        protected final double precioBase;

        Producto(String nombre, double precioBase) {
            this.nombre = nombre;
            this.precioBase = precioBase;
        }

        abstract double precioFinal();

        abstract String tipo();
    }

    static class Libro extends Producto {
        Libro(String nombre, double precioBase) {
            super(nombre, precioBase);
        }

        @Override
        double precioFinal() {
            return precioBase * 1.04;
        }

        @Override
        String tipo() {
            return "Libro";
        }
    }

    static class Camiseta extends Producto {
        Camiseta(String nombre, double precioBase) {
            super(nombre, precioBase);
        }

        @Override
        double precioFinal() {
            return precioBase * 1.21;
        }

        @Override
        String tipo() {
            return "Camiseta";
        }
    }

    public static void main(String[] args) {
        List<Producto> carrito;
        Map<String, Double> totalPorTipo;
        double total;

        carrito = new ArrayList<>();
        carrito.add(new Libro("Java basico", 30));
        carrito.add(new Camiseta("Camiseta negra", 15));
        carrito.add(new Libro("Estructuras de datos", 45));
        carrito.add(new Camiseta("Camiseta blanca", 12));
        totalPorTipo = new TreeMap<>();
        total = 0;

        for (Producto producto : carrito) {
            total += producto.precioFinal();
            totalPorTipo.merge(producto.tipo(), producto.precioFinal(), Double::sum);
        }
        System.out.println("Total del carrito: " + String.format("%.2f", total));
        for (Map.Entry<String, Double> entrada : totalPorTipo.entrySet()) {
            System.out.println("  " + entrada.getKey() + ": " + String.format("%.2f", entrada.getValue()));
        }

        carrito.sort(Comparator.comparingDouble(Producto::precioFinal).reversed());
        System.out.println("\nDe mayor a menor precio final:");
        for (Producto producto : carrito) {
            System.out.println("  " + producto.nombre + " - " + String.format("%.2f", producto.precioFinal()));
        }
    }
}
