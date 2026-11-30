package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Recorre con un for el array de notas {4, 5, 7, 3, 9} y muestra APTO si la nota es 5 o mas, o NO APTO si no, con if-else.
 *
 * SOLUCIÓN: Un for recorre las notas por posicion; un if-else compara nota >= 5.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E23_ForConIfElseNota_Resuelto {

    public static void main(String[] args) {
        int[] notas;
        int posicion;

        notas = new int[] {4, 5, 7, 3, 9};

        for (posicion = 0; posicion < notas.length; posicion++) {
            if (notas[posicion] >= 5) {
                System.out.println(notas[posicion] + " APTO");
            } else {
                System.out.println(notas[posicion] + " NO APTO");
            }
        }
    }
}
