package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.pendientes;

/**
 * OBJETIVO: Crea la clase {@code Producto} con {@code precio} privado. El constructor
 * debe llamar a {@code setPrecio} para que la validación (precio mayor o igual que 0, si
 * no se deja en 0) se aplique también al crear el objeto. Crea un producto con precio
 * válido y otro con precio negativo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E27_ConstructorUsaSetter_Pendiente {

    static class Producto {
        private String nombre;
        private double precio;

        Producto(String nombre, double precio) {
            // TODO: asignar nombre y llamar a setPrecio(precio).
        }

        public double getPrecio() {
            return precio;
        }

        public void setPrecio(double precio) {
            // TODO: si precio >= 0 guardarlo; si no, dejar 0.
        }
    }

    public static void main(String[] args) {
        // TODO 1: crear un Producto con precio 2.5 y otro con precio -3.
        // TODO 2: mostrar el precio de ambos.
    }
}
