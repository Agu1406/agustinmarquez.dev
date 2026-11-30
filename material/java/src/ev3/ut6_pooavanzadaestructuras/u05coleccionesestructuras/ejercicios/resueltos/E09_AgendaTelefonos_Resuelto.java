package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

import java.util.Map;
import java.util.TreeMap;

/**
 * OBJETIVO: Crea una agenda con un TreeMap nombre-telefono. Anade tres contactos, busca uno,
 * actualiza el telefono de otro, borra uno y recorre la agenda con entrySet.
 *
 * SOLUCIÓN: put guarda y actualiza, containsKey y get buscan, remove borra y un for-each sobre
 * entrySet muestra los pares ordenados por nombre.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_AgendaTelefonos_Resuelto {

    public static void main(String[] args) {
        Map<String, String> agenda;

        agenda = new TreeMap<>();
        agenda.put("Marta", "600111222");
        agenda.put("Ana", "600333444");
        agenda.put("Luis", "600555666");

        if (agenda.containsKey("Ana")) {
            System.out.println("Telefono de Ana: " + agenda.get("Ana"));
        }
        agenda.put("Luis", "699000111");
        agenda.remove("Marta");

        for (Map.Entry<String, String> contacto : agenda.entrySet()) {
            System.out.println(contacto.getKey() + " -> " + contacto.getValue());
        }
    }
}
