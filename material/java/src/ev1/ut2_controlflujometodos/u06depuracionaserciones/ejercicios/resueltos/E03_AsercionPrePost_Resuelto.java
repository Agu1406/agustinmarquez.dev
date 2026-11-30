package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.resueltos;

/**
 * OBJETIVO: El método aplicarDescuento calcula el precio final. Añade una precondición
 * (precio mayor que cero y porcentaje entre 0 y 100) y una postcondición (el precio final
 * no es negativo ni supera al precio original). Usa mensajes claros en cada aserción.
 *
 * SOLUCIÓN: La precondición se escribe antes del cálculo y la postcondición justo antes
 * del return. Con precio 80.0 y descuento 25 ambas se cumplen y el resultado es 60.0.
 * Con un porcentaje de 150 y -ea saltaría la precondición.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_AsercionPrePost_Resuelto {

    public static double aplicarDescuento(double precio, int porcentaje) {
        double precioFinal;

        assert precio > 0 : "El precio debe ser mayor que cero";
        assert porcentaje >= 0 && porcentaje <= 100 : "El porcentaje debe estar entre 0 y 100";
        precioFinal = precio - precio * porcentaje / 100;
        assert precioFinal >= 0 && precioFinal <= precio : "El precio final no tiene sentido";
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
