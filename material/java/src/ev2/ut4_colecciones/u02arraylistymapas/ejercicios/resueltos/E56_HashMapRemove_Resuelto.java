package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: Mapa de telefonos de Ana, Luis y Marta. Elimina a Luis, muestra el telefono quitado
 * y
 *
 * SOLUCIÓN: remove devuelve 600333444 y el mapa se queda con dos claves.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E56_HashMapRemove_Resuelto {

    public static void main(String[] args) {
            HashMap<String, String> telefonos = new HashMap<>();
            String eliminado;

            telefonos.put("Ana", "600111222");
            telefonos.put("Luis", "600333444");
            telefonos.put("Marta", "600555666");

            eliminado = telefonos.remove("Luis");
            System.out.println("Telefono eliminado: " + eliminado);
            System.out.println("Contactos restantes: " + telefonos.size());
            System.out.println(telefonos);
        }
}
