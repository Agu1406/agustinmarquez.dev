package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.resueltos;

import java.util.Map;
import java.util.TreeMap;

/**
 * OBJETIVO: Simula SELECT id_curso, COUNT(*) FROM alumnos GROUP BY id_curso: cuenta cuantos
 * alumnos hay por curso con un Map y muestra el resultado ordenado por curso.
 *
 * SOLUCIÓN: Un TreeMap mantiene las claves ordenadas. Por cada alumno se suma 1 al contador de su
 * curso con getOrDefault y al final se imprime cada pareja.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_ContarPorCurso_Resuelto {

    public static void main(String[] args) {
        int[] idCursoDeAlumno;
        int total;
        Map<Integer, Integer> alumnosPorCurso;

        idCursoDeAlumno = new int[] {1, 2, 1, 3, 1, 2};
        alumnosPorCurso = new TreeMap<>();

        for (int idCurso : idCursoDeAlumno) {
            total = alumnosPorCurso.getOrDefault(idCurso, 0);
            alumnosPorCurso.put(idCurso, total + 1);
        }

        for (Map.Entry<Integer, Integer> grupo : alumnosPorCurso.entrySet()) {
            System.out.println("curso " + grupo.getKey() + " -> " + grupo.getValue() + " alumnos");
        }
    }
}
