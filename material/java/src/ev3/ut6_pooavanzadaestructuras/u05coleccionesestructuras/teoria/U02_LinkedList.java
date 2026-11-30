package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.teoria;

import java.util.LinkedList;

/**
 * Teoria: lista enlazada con LinkedList.
 *
 * LinkedList guarda cada elemento enlazado al siguiente. Es comoda para insertar o quitar en
 * los extremos con addFirst, addLast, removeFirst y removeLast. Para leer por posicion con get,
 * ArrayList suele ser mejor. La misma clase sirve como cola (Queue) y como lista (List).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_LinkedList {

    public static void main(String[] args) {
        LinkedList<String> vagones;
        String primero;
        String ultimo;

        vagones = new LinkedList<>();
        vagones.add("Mercancias");
        vagones.addFirst("Locomotora");
        vagones.addLast("Cola");
        vagones.add(2, "Pasajeros");

        System.out.println("Tren: " + vagones);
        primero = vagones.getFirst();
        ultimo = vagones.getLast();
        System.out.println("Primero: " + primero + " | Ultimo: " + ultimo);

        vagones.removeFirst();
        vagones.removeLast();
        System.out.println("Tras quitar extremos: " + vagones);
        System.out.println("Tamano: " + vagones.size());
    }
}
