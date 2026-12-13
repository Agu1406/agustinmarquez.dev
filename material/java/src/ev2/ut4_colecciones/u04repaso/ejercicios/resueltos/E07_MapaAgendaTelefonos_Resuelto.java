package ev2.ut4_colecciones.u04repaso.ejercicios.resueltos;

import java.util.HashMap;
import java.util.Scanner;

/**
 * OBJETIVO:Lee por teclado tres contactos (nombre y telefono) y guardalos en un HashMap<String,
 * String>. Despues pide un nombre y muestra su telefono o avisa de que no existe.
 *
 * SOLUCIÓN:El nombre es la clave y el telefono el valor. containsKey comprueba si existe antes
 * de pedir el valor con get, evitando mostrar null.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_MapaAgendaTelefonos_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        HashMap<String, String> agenda;
        teclado = new Scanner(System.in);
        agenda = new HashMap<>();
        String nombre, telefono, buscado;
        int contador;

        for (contador = 1; contador <= 3; contador++) {
            System.out.print("Nombre " + contador + ": ");
            nombre = teclado.nextLine();
            System.out.print("Telefono: ");
            telefono = teclado.nextLine();
            agenda.put(nombre, telefono);
        }

        System.out.print("Nombre a buscar: ");
        buscado = teclado.nextLine();

        if (agenda.containsKey(buscado)) {
            System.out.println("Telefono de " + buscado + ": " + agenda.get(buscado));
        } else {
            System.out.println(buscado + " no esta en la agenda");
        }
    }
}
