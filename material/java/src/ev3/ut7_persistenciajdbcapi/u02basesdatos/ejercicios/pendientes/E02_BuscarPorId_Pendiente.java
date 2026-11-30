package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.pendientes;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Completa buscarPorId para que devuelva el alumno con la clave primaria indicada o null
 * si no existe (equivale a SELECT ... WHERE id = ?). Imprime el resultado para el id 3 y para el
 * id 9.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_BuscarPorId_Pendiente {

    static class Alumno {
        int id;
        String nombre;
        int idCurso;
        boolean activo;

        Alumno(int id, String nombre, int idCurso) {
            this.id = id;
            this.nombre = nombre;
            this.idCurso = idCurso;
            this.activo = true;
        }
    }

    static Alumno buscarPorId(List<Alumno> tabla, int id) {
        // TODO: devolver el alumno con ese id o null
        return null;
    }

    public static void main(String[] args) {
        List<Alumno> tabla;

        tabla = new ArrayList<>();
        tabla.add(new Alumno(1, "Ana", 1));
        tabla.add(new Alumno(2, "Luis", 2));
        tabla.add(new Alumno(3, "Marta", 1));
        tabla.add(new Alumno(4, "Pablo", 3));

        System.out.println("id 3: " + buscarPorId(tabla, 3));
        System.out.println("id 9: " + buscarPorId(tabla, 9));
    }
}
