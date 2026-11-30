package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Lista rojo,verde. Concatena en un String separado por comas con for-each.
 *
 * SOLUCIÓN: StringBuilder evita muchos + en cadena.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E28_ArrayListListaAString_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> colores = new ArrayList<>();
                    StringBuilder texto;
                    colores.add("rojo");
                    colores.add("verde");
                    texto = new StringBuilder();
                    for (String color : colores) {
                        if (texto.length() > 0) {
                            texto.append(", ");
                        }
                        texto.append(color);
                    }
                    System.out.println(texto);
        }
}
