package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.teoria;

import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.Set;
import java.util.TreeSet;

/**
 * Teoria: conjuntos con HashSet, LinkedHashSet y TreeSet.
 *
 * Un conjunto (Set) no admite elementos repetidos. HashSet no garantiza orden, LinkedHashSet
 * respeta el orden de insercion y TreeSet ordena de forma natural. El metodo add devuelve false
 * si el elemento ya estaba. Demo con operaciones de conjuntos: union (addAll), interseccion
 * (retainAll) y diferencia (removeAll).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_Conjuntos {

    public static void main(String[] args) {
        Set<String> etiquetas;
        Set<Integer> pares;
        Set<Integer> multiplosTres;
        Set<Integer> union;
        Set<Integer> interseccion;
        Set<Integer> diferencia;
        boolean nuevo;
        int numero;

        etiquetas = new LinkedHashSet<>();
        etiquetas.add("java");
        etiquetas.add("sql");
        nuevo = etiquetas.add("java");
        System.out.println("Etiquetas: " + etiquetas + " (java repetida se anade: " + nuevo + ")");

        pares = new TreeSet<>();
        multiplosTres = new TreeSet<>();
        for (numero = 1; numero <= 12; numero++) {
            if (numero % 2 == 0) {
                pares.add(numero);
            }
            if (numero % 3 == 0) {
                multiplosTres.add(numero);
            }
        }

        union = new TreeSet<>(pares);
        union.addAll(multiplosTres);
        interseccion = new TreeSet<>(pares);
        interseccion.retainAll(multiplosTres);
        diferencia = new TreeSet<>(pares);
        diferencia.removeAll(multiplosTres);

        System.out.println("\nPares: " + pares);
        System.out.println("Multiplos de 3: " + multiplosTres);
        System.out.println("Union: " + union);
        System.out.println("Interseccion: " + interseccion);
        System.out.println("Pares que no son multiplo de 3: " + diferencia);
        System.out.println("HashSet vacio: " + new HashSet<String>().isEmpty());
    }
}
