/**
 * OBJETIVO: Repaso DAO servicio DTO.
 *
 * SOLUCION: Listado y mensaje JDBC.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

package ev3.ut7_persistenciajdbcapi.u03pooavanzado.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;

public class E10_RepasoPooAvanzado_Resuelto {
    static class AlumnoDto {
        int id;
        String nombre;
        AlumnoDto(int id, String nombre) { this.id = id; this.nombre = nombre; }
    }
    interface AlumnoDao {
        void insertar(AlumnoDto dto);
        List<AlumnoDto> listar();
    }
    static class AlumnoDaoMemoria implements AlumnoDao {
        private final List<AlumnoDto> tabla = new ArrayList<>();
        public void insertar(AlumnoDto d) { tabla.add(d); }
        public List<AlumnoDto> listar() { return new ArrayList<>(tabla); }
    }
    static class AlumnoServicio {
        private final AlumnoDao dao;
        AlumnoServicio(AlumnoDao dao) { this.dao = dao; }
        void alta(int id, String nombre) { dao.insertar(new AlumnoDto(id, nombre)); }
        void listar() {
            for (AlumnoDto dto : dao.listar()) {
                System.out.println(dto.id + " | " + dto.nombre);
            }
        }
    }
    public static void main(String[] args) {
        AlumnoServicio servicio;
        servicio = new AlumnoServicio(new AlumnoDaoMemoria());
        servicio.alta(1, "Ana");
        servicio.alta(2, "Luis");
        servicio.listar();
        System.out.println("try-with-resources cerraria Connection y PreparedStatement");
    }
}
