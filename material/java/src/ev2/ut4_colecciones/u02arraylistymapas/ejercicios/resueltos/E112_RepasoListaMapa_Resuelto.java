package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;

/**
 * OBJETIVO: Recorre lista de nombres y guarda longitud en HashMap.
 *
 * SOLUCIÓN: Como U12 teoria: lista, set, mapa.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E112_RepasoListaMapa_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> nombres = new ArrayList<>();
                    HashSet<String> unicos = new HashSet<>();
                    HashMap<String, Integer> longitudes = new HashMap<>();
                    nombres.add("Ana");
                    nombres.add("Luis");
                    nombres.add("Ana");
                    unicos.addAll(nombres);
                    for (String nombre : unicos) {
                        longitudes.put(nombre, nombre.length());
                    }
                    System.out.println(longitudes);
        }
}
