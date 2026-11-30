package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Completa darDeBaja para marcar activo = false en el alumno con ese id sin quitarlo de
 * la lista (la D de CRUD inactiva, no borra). Despues cuenta e imprime cuantos alumnos siguen
 * activos.
 *
 * SOLUCIÓN: darDeBaja busca la fila y pone activo a false. contarActivos recorre la lista y suma
 * solo las filas activas. La lista sigue teniendo 4 filas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_BajaLogica_Resuelto {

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
        for (Alumno fila : tabla) {
            if (fila.id == id) {
                fila.activo = false;
                return true;
            }
        }
        return false;
    }

    static int contarActivos(List<Alumno> tabla) {
        int total = 0;
        for (Alumno fila : tabla) {
            if (fila.activo) {
                total++;
            }
        }
        return total;
    }

    public static void main(String[] args) {
        List<Alumno> tabla;

        tabla = new ArrayList<>();
        tabla.add(new Alumno(1, "Ana", 1));
        tabla.add(new Alumno(2, "Luis", 2));
        tabla.add(new Alumno(3, "Marta", 1));
        tabla.add(new Alumno(4, "Pablo", 3));

        darDeBaja(tabla, 3);
        System.out.println("Filas totales: " + tabla.size());
        System.out.println("Filas activas: " + contarActivos(tabla));
    }
}
