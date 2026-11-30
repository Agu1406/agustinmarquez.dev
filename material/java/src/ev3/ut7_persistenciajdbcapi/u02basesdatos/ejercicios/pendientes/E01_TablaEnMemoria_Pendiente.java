package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.pendientes;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Con la clase Alumno y la lista tabla ya creada, imprime una cabecera id | nombre |
 * curso y despues una linea por alumno.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_TablaEnMemoria_Pendiente {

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

    public static void main(String[] args) {
        List<Alumno> tabla;

        tabla = new ArrayList<>();
        tabla.add(new Alumno(1, "Ana", 1));
        tabla.add(new Alumno(2, "Luis", 2));
        tabla.add(new Alumno(3, "Marta", 1));
        tabla.add(new Alumno(4, "Pablo", 3));

        // TODO: imprimir la cabecera id | nombre | curso
        // TODO: recorrer la lista e imprimir una linea por alumno
    }
}
