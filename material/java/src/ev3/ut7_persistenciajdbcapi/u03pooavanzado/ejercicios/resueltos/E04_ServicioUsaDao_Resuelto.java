/**
 * OBJETIVO: Servicio que valida y usa DAO.
 *
 * SOLUCION: Nombre no vacio antes de insertar.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

package ev3.ut7_persistenciajdbcapi.u03pooavanzado.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;

public class E04_ServicioUsaDao_Resuelto {
    static class Alumno {
        int id;
        String nombre;
        Alumno(int id, String nombre) { this.id = id; this.nombre = nombre; }
    }
    interface AlumnoDao {
        void insertar(Alumno alumno);
        Alumno buscarPorId(int id);
    }
    static class AlumnoDaoMemoria implements AlumnoDao {
        private final List<Alumno> tabla = new ArrayList<>();
        public void insertar(Alumno a) { tabla.add(a); }
        public Alumno buscarPorId(int id) {
            for (Alumno f : tabla) if (f.id == id) return f;
            return null;
        }
    }
    static class AlumnoServicio {
        private final AlumnoDao dao;
        AlumnoServicio(AlumnoDao dao) { this.dao = dao; }
        void darDeAlta(int id, String nombre) {
            if (nombre == null || nombre.isBlank()) {
                System.out.println("Nombre vacio: no se inserta");
                return;
            }
            dao.insertar(new Alumno(id, nombre.trim()));
            System.out.println("Alta OK: " + nombre.trim());
        }
        void mostrar(int id) {
            Alumno a = dao.buscarPorId(id);
            System.out.println(a == null ? "No hay alumno" : "Encontrado: " + a.nombre);
        }
    }
    public static void main(String[] args) {
        AlumnoServicio s = new AlumnoServicio(new AlumnoDaoMemoria());
        s.darDeAlta(1, "Ana");
        s.darDeAlta(2, "   ");
        s.mostrar(1);
    }
}
