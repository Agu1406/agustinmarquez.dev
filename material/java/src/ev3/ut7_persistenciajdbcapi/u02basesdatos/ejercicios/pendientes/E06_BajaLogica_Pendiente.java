package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.pendientes;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Completa darDeBaja para marcar activo = false en el alumno con ese id sin quitarlo de
 * la lista (la D de CRUD inactiva, no borra). Despues cuenta e imprime cuantos alumnos siguen
 * activos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_BajaLogica_Pendiente {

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

    static boolean darDeBaja(List<Alumno> tabla, int id) {
        // TODO: poner activo = false en el alumno con ese id
        return false;
    }

    static int contarActivos(List<Alumno> tabla) {
        // TODO: contar los alumnos con activo = true
        return 0;
    }

    public static void main(String[] args) {
        List<Alumno> tabla;

        tabla = new ArrayList<>();
        tabla.add(new Alumno(1, "Ana", 1));
        tabla.add(new Alumno(2, "Luis", 2));
        tabla.add(new Alumno(3, "Marta", 1));
        tabla.add(new Alumno(4, "Pablo", 3));

        // TODO: dar de baja el id 3 e imprimir filas totales y activas
    }
}
