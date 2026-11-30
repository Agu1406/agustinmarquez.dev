package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.HashMap;

/**
 * OBJETIVO: Mapa modulo->nota y lista de modulos aprobados (>=5).
 *
 * SOLUCIÓN: values y get en bucle.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E114_RepasoMapaLista_Resuelto {

    public static void main(String[] args) {
            HashMap<String, Integer> notas = new HashMap<>();
                    ArrayList<String> aprobados = new ArrayList<>();
                    notas.put("0483", 7);
                    notas.put("0485", 4);
                    notas.put("0487", 8);
                    for (String modulo : notas.keySet()) {
                        if (notas.get(modulo) >= 5) {
                            aprobados.add(modulo);
                        }
                    }
                    System.out.println(aprobados);
        }
}
