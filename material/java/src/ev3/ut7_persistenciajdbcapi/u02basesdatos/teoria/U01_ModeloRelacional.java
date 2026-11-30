package ev3.ut7_persistenciajdbcapi.u02basesdatos.teoria;

import java.util.ArrayList;
import java.util.List;

/**
 * Teoria: modelo relacional (UT7). Tablas, filas, columnas, clave primaria y clave foranea. Demo
 * en memoria, sin base de datos.
 *
 * Objetivo: entender como se organizan los datos antes de escribir SQL.
 *
 * Una tabla es un conjunto de filas (registros) con las mismas columnas (campos). La clave
 * primaria (PK) identifica cada fila de forma unica y no se repite ni es nula. La clave foranea
 * (FK) es una columna que apunta a la PK de otra tabla y asi se relacionan las tablas.
 *
 * Integridad referencial: una FK solo puede tomar valores que existan en la tabla a la que apunta.
 * No puede haber un alumno del curso 9 si no existe el curso 9.
 *
 * El demo representa dos tablas, cursos y alumnos, con listas de Java. Imprime cada una y resuelve
 * la relacion a mano, que es lo que hace un JOIN en SQL.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_ModeloRelacional {

    static class Curso {
        int id;
        String nombre;

        Curso(int id, String nombre) {
            this.id = id;
            this.nombre = nombre;
        }
    }

    static class Alumno {
        int id;
        String nombre;
        int idCurso;

        Alumno(int id, String nombre, int idCurso) {
            this.id = id;
            this.nombre = nombre;
            this.idCurso = idCurso;
        }
    }

    public static void main(String[] args) {
        List<Curso> cursos;
        List<Alumno> alumnos;

        cursos = new ArrayList<>();
        cursos.add(new Curso(1, "DAM"));
        cursos.add(new Curso(2, "DAW"));

        alumnos = new ArrayList<>();
        alumnos.add(new Alumno(1, "Ana", 1));
        alumnos.add(new Alumno(2, "Luis", 2));
        alumnos.add(new Alumno(3, "Marta", 1));

        System.out.println("Tabla cursos (PK id)");
        for (Curso curso : cursos) {
            System.out.println("  " + curso.id + " | " + curso.nombre);
        }

        System.out.println("\nTabla alumnos (PK id, FK idCurso)");
        for (Alumno alumno : alumnos) {
            System.out.println("  " + alumno.id + " | " + alumno.nombre + " | " + alumno.idCurso);
        }

        System.out.println("\nJOIN a mano: alumno y nombre de su curso");
        for (Alumno alumno : alumnos) {
            for (Curso curso : cursos) {
                if (curso.id == alumno.idCurso) {
                    System.out.println("  " + alumno.nombre + " -> " + curso.nombre);
                }
            }
        }
    }
}
