package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: Agenda nombre->telefono con dos contactos. Busca uno con containsKey.
 *
 * SOLUCIÓN: Modelo tipico de mapa como diccionario.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E69_HashMapAgenda_Resuelto {

    public static void main(String[] args) {
            HashMap<String, String> agenda = new HashMap<>();
                    agenda.put("Ana", "600111222");
                    agenda.put("Luis", "600333444");
                    System.out.println(agenda.containsKey("Ana"));
                    System.out.println(agenda.get("Luis"));
        }
}
