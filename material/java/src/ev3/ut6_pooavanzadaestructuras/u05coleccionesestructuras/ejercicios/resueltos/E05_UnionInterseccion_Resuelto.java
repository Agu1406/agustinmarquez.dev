package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

import java.util.Set;
import java.util.TreeSet;

/**
 * OBJETIVO: Con los numeros del 1 al 12, crea el conjunto de pares y el de multiplos de 3.
 * Muestra la union, la interseccion y los pares que no son multiplo de 3.
 *
 * SOLUCIÓN: Se copian los conjuntos en TreeSet y se aplican addAll (union), retainAll
 * (interseccion) y removeAll (diferencia).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_UnionInterseccion_Resuelto {

    public static void main(String[] args) {
        Set<Integer> pares;
        Set<Integer> multiplosTres;
        Set<Integer> union;
        Set<Integer> interseccion;
        Set<Integer> diferencia;
        int numero;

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

        System.out.println("Union: " + union);
        System.out.println("Interseccion: " + interseccion);
        System.out.println("Diferencia: " + diferencia);
    }
}
