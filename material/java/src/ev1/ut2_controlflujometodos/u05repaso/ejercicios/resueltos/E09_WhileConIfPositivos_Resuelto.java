package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un while recorre el array {3, -1, 0, 7, -4, 2} y muestra solo los valores positivos con if.
 *
 * SOLUCIÓN: Un while recorre el array por posicion; un if imprime el valor solo si es mayor que 0. La posicion sube al final de cada vuelta.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_WhileConIfPositivos_Resuelto {

    public static void main(String[] args) {
        int[] valores;
        int posicion;

        valores = new int[] {3, -1, 0, 7, -4, 2};
        posicion = 0;

        while (posicion < valores.length) {
            if (valores[posicion] > 0) {
                System.out.println(valores[posicion]);
            }
            posicion++;
        }
    }
}
