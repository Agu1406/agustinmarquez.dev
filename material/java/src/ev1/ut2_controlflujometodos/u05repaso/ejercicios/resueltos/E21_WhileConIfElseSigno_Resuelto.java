package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un while recorre el array {4, -2, 0, 7, -5} y clasifica cada valor como positivo, negativo o cero con if-else if-else.
 *
 * SOLUCIÓN: Un while recorre el array por posicion; una cadena if-else if-else compara con 0 y muestra el signo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E21_WhileConIfElseSigno_Resuelto {

    public static void main(String[] args) {
        int[] numeros;
        int posicion;

        numeros = new int[] {4, -2, 0, 7, -5};
        posicion = 0;

        while (posicion < numeros.length) {
            if (numeros[posicion] > 0) {
                System.out.println(numeros[posicion] + " positivo");
            } else if (numeros[posicion] < 0) {
                System.out.println(numeros[posicion] + " negativo");
            } else {
                System.out.println("cero");
            }
            posicion++;
        }
    }
}
