package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un do-while repite 3 veces: parte del precio 80 y suma 15 en cada vuelta. Si el precio supera 50, muestra el precio con un 10% de descuento con if.
 *
 * SOLUCIÓN: Un do-while ejecuta 3 intentos. Un if comprueba precio > 50: si es cierto aplica precio * 0.9; si no, muestra el precio sin cambios. Al final de cada vuelta suma 15 al precio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E28_DoWhileConIfDescuento_Resuelto {

    public static void main(String[] args) {
        double precio;
        int intento;

        precio = 80;
        intento = 1;

        do {
            if (precio > 50) {
                System.out.println("Precio " + precio + " con 10% descuento: " + (precio * 0.9));
            } else {
                System.out.println("Precio " + precio + " sin descuento");
            }
            precio += 15;
            intento++;
        } while (intento <= 3);
    }
}
