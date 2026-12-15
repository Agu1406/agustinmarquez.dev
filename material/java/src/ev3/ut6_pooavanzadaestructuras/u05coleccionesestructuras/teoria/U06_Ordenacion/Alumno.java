package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.teoria.U06_Ordenacion;

/**
 * Alumno comparable por nombre.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Alumno implements Comparable<Alumno> {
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
