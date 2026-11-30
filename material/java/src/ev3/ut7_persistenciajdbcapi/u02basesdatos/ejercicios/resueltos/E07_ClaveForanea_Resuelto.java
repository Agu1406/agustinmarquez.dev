package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.resueltos;

import java.util.HashMap;
import java.util.Map;

/**
 * OBJETIVO: Cada alumno tiene un idCurso que es clave foranea hacia el Map de cursos. Imprime
 * nombre -> curso para cada alumno y, si el idCurso no existe en cursos, imprime nombre -> curso
 * inexistente.
 *
 * SOLUCIÓN: Un for por indice recorre los alumnos. containsKey comprueba la FK: si existe se
 * imprime el nombre del curso con get; si no, se avisa de que la integridad referencial esta rota.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_ClaveForanea_Resuelto {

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

        for (indice = 0; indice < nombres.length; indice++) {
            if (cursos.containsKey(idCursoDeAlumno[indice])) {
                System.out.println(nombres[indice] + " -> " + cursos.get(idCursoDeAlumno[indice]));
            } else {
                System.out.println(nombres[indice] + " -> curso inexistente");
            }
        }
    }
}
