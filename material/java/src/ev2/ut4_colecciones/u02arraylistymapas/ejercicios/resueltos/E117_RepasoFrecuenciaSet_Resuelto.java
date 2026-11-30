package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;
import java.util.HashSet;

/**
 * OBJETIVO: Cuenta letras unicas con set y frecuencia con mapa del mismo texto.
 *
 * SOLUCIÓN: Dos estructuras sobre mismos datos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E117_RepasoFrecuenciaSet_Resuelto {

    public static void main(String[] args) {
            String texto = "aba";
                    HashSet<Character> letras = new HashSet<>();
                    HashMap<Character, Integer> freq = new HashMap<>();
                    int posicion;
                    char letra;
                    for (posicion = 0; posicion < texto.length(); posicion++) {
                        letra = texto.charAt(posicion);
                        letras.add(letra);
                        freq.merge(letra, 1, Integer::sum);
                    }
                    System.out.println("unicas=" + letras.size() + " freq=" + freq);
        }
}
