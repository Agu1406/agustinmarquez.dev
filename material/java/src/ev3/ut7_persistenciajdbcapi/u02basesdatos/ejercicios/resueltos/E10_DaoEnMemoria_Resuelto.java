package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Implementa AlumnoDaoMemoria, que cumple la interface AlumnoDao guardando los alumnos
 * en una lista: insertar anade, buscarPorId devuelve el alumno o null y listar devuelve todos.
 *
 * SOLUCIÓN: La clase implementa los tres metodos sobre un ArrayList. main solo conoce la
 * interface, asi se podria cambiar la implementacion por JDBC sin tocarlo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_DaoEnMemoria_Resuelto {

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
        dao.insertar(new Alumno(2, "Luis"));

        System.out.println("Total: " + dao.listar().size());
        System.out.println("Id 2: " + (dao.buscarPorId(2) == null ? "no existe" : dao.buscarPorId(2).nombre));
        System.out.println("Id 7: " + (dao.buscarPorId(7) == null ? "no existe" : dao.buscarPorId(7).nombre));
    }
}
