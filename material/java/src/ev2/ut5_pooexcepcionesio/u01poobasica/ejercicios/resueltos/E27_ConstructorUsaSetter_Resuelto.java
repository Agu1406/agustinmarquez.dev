package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Producto} con {@code precio} privado. El constructor
 * debe llamar a {@code setPrecio} para que la validación (precio mayor o igual que 0, si
 * no se deja en 0) se aplique también al crear el objeto. Crea un producto con precio
 * válido y otro con precio negativo.
 *
 * SOLUCIÓN: Si el constructor asignara el atributo directamente se saltaría la
 * validación. Llamando al setter la regla vale siempre. El producto con -3 se queda en
 * 0.0.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E27_ConstructorUsaSetter_Resuelto {

    static class Producto {
        private String nombre;
        private double precio;

        Producto(String nombre, double precio) {
            this.nombre = nombre;
            setPrecio(precio);
        }

        public double getPrecio() {
            return precio;
        }

        public void setPrecio(double precio) {
            if (precio >= 0) {
                this.precio = precio;
            } else {
                this.precio = 0;
            }
        }
    }

    public static void main(String[] args) {
        Producto cuaderno = new Producto("Cuaderno", 2.5);
        Producto error = new Producto("Error", -3);

        System.out.println("Precio cuaderno: " + cuaderno.getPrecio());
        System.out.println("Precio error: " + error.getPrecio());
    }
}
