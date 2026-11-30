package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.pendientes;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Implementa AlumnoDaoMemoria, que cumple la interface AlumnoDao guardando los alumnos
 * en una lista: insertar anade, buscarPorId devuelve el alumno o null y listar devuelve todos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_DaoEnMemoria_Pendiente {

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
        // TODO: declarar la lista que hace de tabla

        @Override
        public void insertar(Alumno alumno) {
            // TODO
        }

        @Override
        public Alumno buscarPorId(int id) {
            // TODO
            return null;
        }

        @Override
        public List<Alumno> listar() {
            // TODO
            return null;
        }
    }

    public static void main(String[] args) {
        AlumnoDao dao;

        dao = new AlumnoDaoMemoria();
        dao.insertar(new Alumno(1, "Ana"));
        dao.insertar(new Alumno(2, "Luis"));

        System.out.println("Total: " + dao.listar().size());
        System.out.println("Id 2: " + (dao.buscarPorId(2) == null ? "no existe" : dao.buscarPorId(2).nombre));
        System.out.println("Id 7: " + (dao.buscarPorId(7) == null ? "no existe" : dao.buscarPorId(7).nombre));
    }
}
