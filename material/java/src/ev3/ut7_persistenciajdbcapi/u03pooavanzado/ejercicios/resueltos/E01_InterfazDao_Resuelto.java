/**
 * OBJETIVO: Declara la interfaz AlumnoDao con insertar, buscarPorId y listar. Crea AlumnoDaoMemoria.
 *
 * SOLUCION: La interfaz fija el contrato; main solo usa AlumnoDao.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

package ev3.ut7_persistenciajdbcapi.u03pooavanzado.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;

public class E01_InterfazDao_Resuelto {

    static class Alumno {
        int id;
        String nombre;

        Alumno(int id, String nombre) {
            this.id = id;
            this.nombre = nombre;
        }
    }

    interface AlumnoDao {
        void insertar(Alumno alumno);

        Alumno buscarPorId(int id);

        List<Alumno> listar();
    }

    static class AlumnoDaoMemoria implements AlumnoDao {
        private final List<Alumno> tabla = new ArrayList<>();

        @Override
        public void insertar(Alumno alumno) {
            tabla.add(alumno);
        }

        @Override
        public Alumno buscarPorId(int id) {
            for (Alumno fila : tabla) {
                if (fila.id == id) {
                    return fila;
                }
            }
            return null;
        }

        @Override
        public List<Alumno> listar() {
            return new ArrayList<>(tabla);
        }
    }

    public static void main(String[] args) {
        AlumnoDao dao;

        dao = new AlumnoDaoMemoria();
        dao.insertar(new Alumno(1, "Ana"));
        System.out.println("Contrato AlumnoDao: " + dao.listar().size() + " fila(s)");
    }
}
