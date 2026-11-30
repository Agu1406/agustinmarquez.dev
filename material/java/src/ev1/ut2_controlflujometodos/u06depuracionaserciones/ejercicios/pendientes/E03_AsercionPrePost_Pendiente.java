package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.pendientes;

/**
 * OBJETIVO: El método aplicarDescuento calcula el precio final. Añade una precondición
 * (precio mayor que cero y porcentaje entre 0 y 100) y una postcondición (el precio final
 * no es negativo ni supera al precio original). Usa mensajes claros en cada aserción.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_AsercionPrePost_Pendiente {

    public static double aplicarDescuento(double precio, int porcentaje) {
        double precioFinal;

        // TODO: precondicion
        precioFinal = precio - precio * porcentaje / 100;
        // TODO: postcondicion
        return precioFinal;
    }

    public static void main(String[] args) {
        double precioOriginal = 80.0;
        int porcentajeDescuento = 25;
        double precioFinal;

        precioFinal = aplicarDescuento(precioOriginal, porcentajeDescuento);
        System.out.println("Precio final = " + precioFinal);
    }
}
