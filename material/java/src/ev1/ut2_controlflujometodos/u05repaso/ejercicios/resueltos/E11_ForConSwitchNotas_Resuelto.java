package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Recorre con un for el array de notas {9, 7, 6, 4, 8} y muestra su letra con switch: 9 y 10 = A, 7 y 8 = B, 5 y 6 = C, resto = D.
 *
 * SOLUCIÓN: Un for recorre el array por posicion; un switch agrupa casos sin break para que varios valores compartan la misma letra.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E11_ForConSwitchNotas_Resuelto {

    public static void main(String[] args) {
        int[] notas;
        int posicion;
        int nota;

        notas = new int[] {9, 7, 6, 4, 8};

        for (posicion = 0; posicion < notas.length; posicion++) {
            nota = notas[posicion];
            switch (nota) {
                case 10:
                case 9:
                    System.out.println(nota + " -> A");
                    break;
                case 8:
                case 7:
                    System.out.println(nota + " -> B");
                    break;
                case 6:
                case 5:
                    System.out.println(nota + " -> C");
                    break;
                default:
                    System.out.println(nota + " -> D");
            }
        }
    }
}
