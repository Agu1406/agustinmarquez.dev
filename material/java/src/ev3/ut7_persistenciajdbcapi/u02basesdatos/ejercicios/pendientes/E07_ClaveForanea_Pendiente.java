package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.pendientes;

import java.util.HashMap;
import java.util.Map;

/**
 * OBJETIVO: Cada alumno tiene un idCurso que es clave foranea hacia el Map de cursos. Imprime
 * nombre -> curso para cada alumno y, si el idCurso no existe en cursos, imprime nombre -> curso
 * inexistente.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_ClaveForanea_Pendiente {

    public static void main(String[] args) {
        Map<Integer, String> cursos;
        int[] idCursoDeAlumno;
        String[] nombres;
        int indice;

        cursos = new HashMap<>();
        cursos.put(1, "DAM");
        cursos.put(2, "DAW");
        nombres = new String[] {"Ana", "Luis", "Eva"};
        idCursoDeAlumno = new int[] {1, 2, 9};

        // TODO: recorrer los alumnos con un for por indice
        // TODO: si cursos tiene la clave imprimir nombre -> curso
        // TODO: si no existe imprimir nombre -> curso inexistente (viola la integridad referencial)
    }
}
