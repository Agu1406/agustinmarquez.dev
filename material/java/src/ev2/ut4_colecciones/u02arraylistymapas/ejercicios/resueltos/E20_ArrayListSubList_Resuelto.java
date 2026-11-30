package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Lista A,B,C,D,E. Crea subList del indice 1 al 4 exclusive y muestrala.
 *
 * SOLUCIÓN: subList devuelve una vista con B, C y D.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E20_ArrayListSubList_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> letras = new ArrayList<>();
                    letras.add("A");
                    letras.add("B");
                    letras.add("C");
                    letras.add("D");
                    letras.add("E");
                    System.out.println(letras.subList(1, 4));
        }
}
