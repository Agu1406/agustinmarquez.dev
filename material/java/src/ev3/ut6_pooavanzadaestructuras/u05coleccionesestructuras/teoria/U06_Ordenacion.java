package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.teoria;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

/**
 * Teoria: ordenar colecciones con Collections.sort, Comparable y Comparator.
 *
 * Collections.sort ordena listas de tipos con orden natural (String, Integer). Para tus propias
 * clases hay dos caminos: implementar Comparable y definir compareTo, o pasar un Comparator
 * externo. Con Comparator se pueden encadenar criterios usando thenComparing.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U06_Ordenacion {

    static class Alumno implements Comparable<Alumno> {
        private final String nombre;
        private final int nota;

        Alumno(String nombre, int nota) {
            this.nombre = nombre;
            this.nota = nota;
        }

        String getNombre() {
            return nombre;
        }

        int getNota() {
            return nota;
        }

        @Override
        public int compareTo(Alumno otro) {
            return nombre.compareTo(otro.nombre);
        }

        @Override
        public String toString() {
            return nombre + "(" + nota + ")";
        }
    }

    public static void main(String[] args) {
        List<String> ciudades;
        List<Alumno> alumnos;

        ciudades = new ArrayList<>();
        ciudades.add("Sevilla");
        ciudades.add("Madrid");
        ciudades.add("Bilbao");
        Collections.sort(ciudades);
        System.out.println("Orden natural: " + ciudades);
        Collections.reverse(ciudades);
        System.out.println("Al reves: " + ciudades);

        alumnos = new ArrayList<>();
        alumnos.add(new Alumno("Marta", 8));
        alumnos.add(new Alumno("Ana", 8));
        alumnos.add(new Alumno("Luis", 5));

        Collections.sort(alumnos);
        System.out.println("\nComparable (por nombre): " + alumnos);

        alumnos.sort(Comparator.comparingInt(Alumno::getNota).reversed().thenComparing(Alumno::getNombre));
        System.out.println("Comparator (nota desc, nombre asc): " + alumnos);
    }
}
