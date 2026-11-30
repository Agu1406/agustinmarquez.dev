package ev3.ut7_persistenciajdbcapi.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Mini DAO en memoria con interfaz LibroDao.
 *
 * SOLUCION: Interfaz + implementacion lista.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E06_DaoPatron_Resuelto {
    interface LibroDao {
        void guardar(String titulo);

        int contar();
    }

    static class LibroDaoMemoria implements LibroDao {
        private final java.util.List<String> titulos = new java.util.ArrayList<>();

        @Override
        public void guardar(String titulo) {
            titulos.add(titulo);
        }

        @Override
        public int contar() {
            return titulos.size();
        }
    }
    public static void main(String[] args) {
        LibroDao dao;
        dao = new LibroDaoMemoria();
        dao.guardar("Java");
        System.out.println("Libros: " + dao.contar());
    }
}
