package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashSet;

/**
 * OBJETIVO: Separa palabras de texto corto en HashSet para contar unicas.
 *
 * SOLUCIÓN: split y add cada token.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E88_SetPalabrasUnicas_Resuelto {

    public static void main(String[] args) {
            HashSet<String> unicas = new HashSet<>();
                    String texto;
                    String[] partes;
                    int posicion;
                    texto = "sol sol luna";
                    partes = texto.split(" ");
                    for (posicion = 0; posicion < partes.length; posicion++) {
                        unicas.add(partes[posicion]);
                    }
                    System.out.println("Unicas: " + unicas.size());
        }
}
