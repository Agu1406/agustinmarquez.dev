package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: Texto a a b: cuenta frecuencia de cada letra en un HashMap.
 *
 * SOLUCIÓN: putIfAbsent y merge para acumular.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E70_HashMapFrecuencia_Resuelto {

    public static void main(String[] args) {
            HashMap<Character, Integer> frecuencia = new HashMap<>();
                    String texto;
                    int posicion;
                    char letra;
                    texto = "a a b";
                    for (posicion = 0; posicion < texto.length(); posicion++) {
                        letra = texto.charAt(posicion);
                        if (letra == ' ') {
                            continue;
                        }
                        frecuencia.merge(letra, 1, Integer::sum);
                    }
                    System.out.println(frecuencia);
        }
}
