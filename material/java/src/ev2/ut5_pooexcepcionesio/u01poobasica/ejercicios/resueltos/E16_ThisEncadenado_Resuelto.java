package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Producto} con {@code nombre}, {@code precio} y
 * {@code stock}. Escribe un constructor completo y otro solo con el nombre que llame al
 * completo con {@code this(...)} (precio 0.0 y stock 0). Crea un producto con cada uno y
 * muéstralos.
 *
 * SOLUCIÓN: {@code this(...)} en la primera línea de un constructor reutiliza otro
 * constructor y evita repetir asignaciones. El de un solo parámetro delega en el completo
 * con valores por defecto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E16_ThisEncadenado_Resuelto {

    static class Producto {
        String nombre;
        double precio;
        int stock;

        Producto(String nombre, double precio, int stock) {
            this.nombre = nombre;
            this.precio = precio;
            this.stock = stock;
        }

        Producto(String nombre) {
            this(nombre, 0.0, 0);
        }
    }

    public static void main(String[] args) {
        Producto cuaderno = new Producto("Cuaderno", 2.5, 40);
        Producto boligrafo = new Producto("Boligrafo");

        System.out.println(cuaderno.nombre + " | " + cuaderno.precio + " | " + cuaderno.stock);
        System.out.println(boligrafo.nombre + " | " + boligrafo.precio + " | " + boligrafo.stock);
    }
}
