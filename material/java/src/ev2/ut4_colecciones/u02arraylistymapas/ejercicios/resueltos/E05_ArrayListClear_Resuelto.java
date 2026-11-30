package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Rellena un ArrayList con tres textos, muestra size, llama a clear y comprueba que
 * queda vacia.
 *
 * SOLUCIÓN: clear elimina todos los elementos pero la lista sigue existiendo con size 0.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_ArrayListClear_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> palabras = new ArrayList<>();
                    palabras.add("hola");
                    palabras.add("mundo");
                    palabras.add("java");
                    System.out.println("Antes: " + palabras.size());
                    palabras.clear();
                    System.out.println("Despues: " + palabras.size());
        }
}
