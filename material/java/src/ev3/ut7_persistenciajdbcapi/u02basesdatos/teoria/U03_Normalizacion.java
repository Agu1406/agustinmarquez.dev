package ev3.ut7_persistenciajdbcapi.u02basesdatos.teoria;

import java.util.HashMap;
import java.util.Map;

/**
 * Teoria: normalizacion (UT7). De una tabla con datos repetidos a tablas relacionadas. Demo en
 * memoria.
 *
 * Objetivo: evitar duplicar informacion para que un dato se corrija en un solo sitio.
 *
 * Primera forma normal (1FN): cada celda contiene un solo valor, sin listas dentro de una columna.
 * Segunda forma normal (2FN): cada columna depende de toda la clave primaria. Tercera forma normal
 * (3FN): ninguna columna depende de otra que no sea la clave.
 *
 * Ejemplo: una tabla matriculas con alumno, curso y profesor repite el profesor en cada fila del
 * mismo curso. Si el profesor cambia hay que modificar muchas filas y es facil dejar alguna sin
 * tocar. La solucion es una tabla cursos con el profesor una sola vez y una FK desde matriculas.
 *
 * El demo cuenta cuantas veces se repite el profesor en la tabla sin normalizar y muestra la
 * version normalizada con un Map de curso a profesor.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_Normalizacion {

    public static void main(String[] args) {
        String[][] matriculas;
        Map<String, String> profesorPorCurso;
        int fila;
        int repeticiones;

        matriculas = new String[][] {
                {"Ana", "DAM", "Sr. Lopez"},
                {"Luis", "DAM", "Sr. Lopez"},
                {"Marta", "DAW", "Sra. Gil"},
                {"Pablo", "DAM", "Sr. Lopez"}
        };
        profesorPorCurso = new HashMap<>();
        repeticiones = 0;

        for (fila = 0; fila < matriculas.length; fila++) {
            if (matriculas[fila][2].equals("Sr. Lopez")) {
                repeticiones++;
            }
            profesorPorCurso.put(matriculas[fila][1], matriculas[fila][2]);
        }

        System.out.println("Sin normalizar: 'Sr. Lopez' aparece " + repeticiones + " veces");
        System.out.println("Normalizado, tabla cursos (curso -> profesor): " + profesorPorCurso);
        System.out.println("Cambiar de profesor ahora es un solo UPDATE sobre cursos.");
    }
}
