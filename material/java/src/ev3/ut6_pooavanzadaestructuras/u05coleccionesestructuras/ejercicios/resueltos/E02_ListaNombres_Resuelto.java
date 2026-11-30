package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Crea un ArrayList de nombres con Ana, Luis, Marta y Pedro. Elimina a Luis, inserta
 * a Sara en la posicion 1 y muestra el tamano y cada nombre con su posicion.
 *
 * SOLUCIÓN: add para rellenar, remove por valor, add(1, ...) para insertar y un for con indice
 * que usa get y size para mostrar la lista.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_ListaNombres_Resuelto {

    public static void main(String[] args) {
        List<String> nombres;
        int indice;

        nombres = new ArrayList<>();
        nombres.add("Ana");
        nombres.add("Luis");
        nombres.add("Marta");
        nombres.add("Pedro");
        nombres.remove("Luis");
        nombres.add(1, "Sara");

        System.out.println("Total: " + nombres.size());
        for (indice = 0; indice < nombres.size(); indice++) {
            System.out.println(indice + " -> " + nombres.get(indice));
        }
    }
}
