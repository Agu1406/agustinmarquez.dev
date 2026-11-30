package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Lista A,B,C. Imprime del ultimo indice al 0.
 *
 * SOLUCIÓN: El for desciende desde size()-1 hasta 0.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E26_ArrayListImprimirInvertido_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> letras = new ArrayList<>();
                    int posicion;
                    letras.add("A");
                    letras.add("B");
                    letras.add("C");
                    for (posicion = letras.size() - 1; posicion >= 0; posicion--) {
                        System.out.println(letras.get(posicion));
                    }
        }
}
