package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: Con una LinkedList de enteros, inserta al principio, al final y en la posicion 2.
 * Despues muestra el primero, el ultimo y la lista tras quitar ambos extremos.
 *
 * SOLUCIÓN: addFirst, addLast y add(2, ...) insertan. getFirst y getLast consultan. removeFirst
 * y removeLast quitan los extremos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E11_LinkedListExtremos_Resuelto {

    public static void main(String[] args) {
        LinkedList<Integer> numeros;

        numeros = new LinkedList<>();
        numeros.add(20);
        numeros.add(30);
        numeros.addFirst(10);
        numeros.addLast(50);
        numeros.add(3, 40);

        System.out.println("Lista: " + numeros);
        System.out.println("Primero: " + numeros.getFirst());
        System.out.println("Ultimo: " + numeros.getLast());
        numeros.removeFirst();
        numeros.removeLast();
        System.out.println("Sin extremos: " + numeros);
    }
}
