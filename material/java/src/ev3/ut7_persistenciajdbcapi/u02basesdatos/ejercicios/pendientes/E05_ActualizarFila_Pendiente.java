package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.pendientes;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Completa actualizarNombre para cambiar el nombre del alumno con el id indicado
 * (equivale a UPDATE ... WHERE id = ?). Devuelve true si encontro la fila y false si no. Imprime
 * la tabla despues de actualizar el id 2.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_ActualizarFila_Pendiente {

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

    static boolean actualizarNombre(List<Alumno> tabla, int id, String nuevoNombre) {
        // TODO: buscar el alumno por id y cambiar su nombre
        return false;
    }

    public static void main(String[] args) {
        List<Alumno> tabla;

        tabla = new ArrayList<>();
        tabla.add(new Alumno(1, "Ana", 1));
        tabla.add(new Alumno(2, "Luis", 2));
        tabla.add(new Alumno(3, "Marta", 1));
        tabla.add(new Alumno(4, "Pablo", 3));

        // TODO: actualizar el id 2 a "Luis Garcia" e imprimir el resultado y la tabla
    }
}
