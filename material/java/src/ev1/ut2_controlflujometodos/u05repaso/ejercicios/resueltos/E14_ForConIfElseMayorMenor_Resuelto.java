package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Recorre con un for el array {2, 9, 5, 11, 4} y compara cada valor con el umbral 6: indica si es mayor o igual, o menor, con if-else.
 *
 * SOLUCIÓN: Un for recorre el array por posicion; un if-else compara el valor con el umbral y muestra la relacion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E14_ForConIfElseMayorMenor_Resuelto {

    public static void main(String[] args) {
        int[] datos;
        int umbral;
        int posicion;

        datos = new int[] {2, 9, 5, 11, 4};
        umbral = 6;

        for (posicion = 0; posicion < datos.length; posicion++) {
            if (datos[posicion] >= umbral) {
                System.out.println(datos[posicion] + " >= " + umbral);
            } else {
                System.out.println(datos[posicion] + " < " + umbral);
            }
        }
    }
}
