package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

/**
 * OBJETIVO: Elimina de una lista de enteros todos los numeros pares recorriendola con un
 * Iterator. Explica en un comentario por que no se debe usar remove dentro de un for-each.
 *
 * SOLUCIÓN: iterator.next() lee el elemento y iterator.remove() lo borra de la lista de forma
 * segura. Con remove de la lista dentro de un for-each saltaria
 * ConcurrentModificationException.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E13_IteradorEliminarPares_Resuelto {

    public static void main(String[] args) {
        List<Integer> numeros;
        Iterator<Integer> iterador;
        int numero;

        numeros = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6, 7, 8));
        iterador = numeros.iterator();

        // Quitar con numeros.remove dentro de un for-each lanza ConcurrentModificationException.
        while (iterador.hasNext()) {
            numero = iterador.next();
            if (numero % 2 == 0) {
                iterador.remove();
            }
        }

        System.out.println("Solo impares: " + numeros);
    }
}
