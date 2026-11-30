package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

import java.util.ArrayDeque;
import java.util.Deque;

/**
 * OBJETIVO: Simula el boton deshacer de un editor: guarda cada accion en una pila y deshaz las
 * dos ultimas mostrando cual se revierte y que acciones quedan.
 *
 * SOLUCIÓN: push guarda cada accion en un ArrayDeque, pop devuelve la ultima en orden LIFO y la
 * pila restante se muestra al final.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_PilaDeshacer_Resuelto {

    public static void main(String[] args) {
        Deque<String> historial;
        String deshecha;
        int paso;

        historial = new ArrayDeque<>();
        historial.push("Escribir titulo");
        historial.push("Anadir parrafo");
        historial.push("Poner negrita");
        historial.push("Insertar imagen");

        for (paso = 1; paso <= 2; paso++) {
            deshecha = historial.pop();
            System.out.println("Deshacer " + paso + ": " + deshecha);
        }
        System.out.println("Acciones que quedan: " + historial);
    }
}
