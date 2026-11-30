package ev3.ut7_persistenciajdbcapi.u04bdoo.ejercicios.resueltos;

/**
 * OBJETIVO: Simula store(objeto) en un mapa id -> objeto como haria db4o.
 *
 * SOLUCION: El repositorio guarda por clave numerica y confirma con println.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E03_PersistirObjetoIdea_Resuelto {
    static class Alumno {
        int id;
        String nombre;

        Alumno(int id, String nombre) {
            this.id = id;
            this.nombre = nombre;
        }
    }

    static class RepositorioBdooSimulado {
        private final java.util.Map<Integer, Alumno> objetos = new java.util.HashMap<>();

        void store(Alumno alumno) {
            objetos.put(alumno.id, alumno);
            System.out.println("store: objeto id " + alumno.id + " persistido");
        }
    }
    public static void main(String[] args) {
        RepositorioBdooSimulado repo;
        repo = new RepositorioBdooSimulado();
        repo.store(new Alumno(1, "Ana"));
    }
}
