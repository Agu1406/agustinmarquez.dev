package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.pendientes;

import java.util.Map;
import java.util.TreeMap;

/**
 * OBJETIVO: Simula SELECT id_curso, COUNT(*) FROM alumnos GROUP BY id_curso: cuenta cuantos
 * alumnos hay por curso con un Map y muestra el resultado ordenado por curso.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_ContarPorCurso_Pendiente {

    public static void main(String[] args) {
        int[] idCursoDeAlumno;
        Map<Integer, Integer> alumnosPorCurso;

        idCursoDeAlumno = new int[] {1, 2, 1, 3, 1, 2};
        alumnosPorCurso = new TreeMap<>();

        // TODO: recorrer idCursoDeAlumno con for-each
        // TODO: sumar 1 al contador de cada curso (getOrDefault)
        // TODO: imprimir curso -> numero de alumnos (equivale a GROUP BY id_curso con COUNT)
    }
}
