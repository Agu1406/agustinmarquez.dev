package ev3.ut7_persistenciajdbcapi.u04bdoo.ejercicios.resueltos;

/**
 * OBJETIVO: Simula retrieve por id desde el mapa de objetos.
 *
 * SOLUCION: Tras store, get devuelve la misma referencia.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E04_ConsultarObjetoIdea_Resuelto {
    static class Curso {
        String nombre;

        Curso(String nombre) {
            this.nombre = nombre;
        }
    }

    static class Almacen {
        private final java.util.Map<Integer, Curso> datos = new java.util.HashMap<>();

        void store(int id, Curso curso) {
            datos.put(id, curso);
        }

        Curso retrieve(int id) {
            return datos.get(id);
        }
    }
    public static void main(String[] args) {
        Almacen almacen;
        Curso curso;
        almacen = new Almacen();
        almacen.store(10, new Curso("DAW"));
        curso = almacen.retrieve(10);
        System.out.println("retrieve(10): " + (curso == null ? "null" : curso.nombre));
    }
}
