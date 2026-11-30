package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.pendientes;

import java.util.HashMap;
import java.util.Map;

/**
 * OBJETIVO: Simula la restriccion de clave primaria: insertar(tabla, id, nombre) debe devolver
 * false y no tocar nada si el id ya existe, y true si lo guarda. El Map hace de tabla (clave =
 * id).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_ClavePrimariaUnica_Pendiente {

    static boolean insertar(Map<Integer, String> tabla, int id, String nombre) {
        // TODO: devolver false si la clave primaria ya existe; si no, guardar y devolver true
        return false;
    }

    public static void main(String[] args) {
        Map<Integer, String> tabla;

        tabla = new HashMap<>();
        System.out.println("Insertar 1 Ana: " + insertar(tabla, 1, "Ana"));
        System.out.println("Insertar 2 Luis: " + insertar(tabla, 2, "Luis"));
        System.out.println("Insertar 1 Eva (duplicado): " + insertar(tabla, 1, "Eva"));
        System.out.println("Filas: " + tabla.size());
    }
}
