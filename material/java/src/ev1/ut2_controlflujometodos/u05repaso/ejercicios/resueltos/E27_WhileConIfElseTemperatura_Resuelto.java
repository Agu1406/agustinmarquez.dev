package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un while recorre el array de temperaturas {2, 15, 28, 5, 31} y clasifica cada una como frio (menos de 15) o calor con if-else.
 *
 * SOLUCIÓN: Un while recorre las temperaturas por posicion; un if-else compara con 15 y muestra frio o calor.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E27_WhileConIfElseTemperatura_Resuelto {

    public static void main(String[] args) {
        int[] temperaturas;
        int posicion;

        temperaturas = new int[] {2, 15, 28, 5, 31};
        posicion = 0;

        while (posicion < temperaturas.length) {
            if (temperaturas[posicion] < 15) {
                System.out.println(temperaturas[posicion] + " grados frio");
            } else {
                System.out.println(temperaturas[posicion] + " grados calor");
            }
            posicion++;
        }
    }
}
