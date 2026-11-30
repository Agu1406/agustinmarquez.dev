package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Completa filtrarPorCurso para que devuelva una lista nueva con los alumnos del curso
 * indicado (equivale a WHERE id_curso = ?). Imprime los nombres del curso 1.
 *
 * SOLUCIÓN: Se crea una lista vacia y se anaden solo las filas cuyo idCurso coincide. main recorre
 * el resultado e imprime los nombres.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_FiltrarPorCurso_Resuelto {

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

    static List<Alumno> filtrarPorCurso(List<Alumno> tabla, int idCurso) {
        List<Alumno> resultado = new ArrayList<>();
        for (Alumno fila : tabla) {
            if (fila.idCurso == idCurso) {
                resultado.add(fila);
            }
        }
        return resultado;
    }

    public static void main(String[] args) {
        List<Alumno> tabla;
        List<Alumno> delCursoUno;

        tabla = new ArrayList<>();
        tabla.add(new Alumno(1, "Ana", 1));
        tabla.add(new Alumno(2, "Luis", 2));
        tabla.add(new Alumno(3, "Marta", 1));
        tabla.add(new Alumno(4, "Pablo", 3));

        delCursoUno = filtrarPorCurso(tabla, 1);
        System.out.println("Alumnos del curso 1: " + delCursoUno.size());
        for (Alumno fila : delCursoUno) {
            System.out.println("  " + fila.nombre);
        }
    }
}
