package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedList;

/**
 * OBJETIVO: Mini demo: lista con duplicados, set unicos, mapa tamano, linked copia.
 *
 * SOLUCIÓN: Repaso final alineado con U12_Repaso en teoria.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E120_RepasoIntegral_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> nombres = new ArrayList<>();
                    HashSet<String> unicos = new HashSet<>();
                    HashMap<String, Integer> longitudes = new HashMap<>();
                    LinkedList<String> copia;
                    nombres.add("Ana");
                    nombres.add("Luis");
                    nombres.add("Ana");
                    unicos.addAll(nombres);
                    for (String nombre : unicos) {
                        longitudes.put(nombre, nombre.length());
                    }
                    copia = new LinkedList<>(nombres);
                    System.out.println("lista=" + nombres.size() + " unicos=" + unicos + " mapa=" + longitudes + " linked=" + copia.size());
        }
}
