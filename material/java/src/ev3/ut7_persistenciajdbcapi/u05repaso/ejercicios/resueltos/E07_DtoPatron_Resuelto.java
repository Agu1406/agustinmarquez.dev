package ev3.ut7_persistenciajdbcapi.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Crea LibroDto y lo imprime; sin logica en el DTO.
 *
 * SOLUCION: Campos finales y toString.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E07_DtoPatron_Resuelto {
    static class LibroDto {
        private final int id;
        private final String titulo;

        LibroDto(int id, String titulo) {
            this.id = id;
            this.titulo = titulo;
        }

        @Override
        public String toString() {
            return id + " | " + titulo;
        }
    }
    public static void main(String[] args) {
        LibroDto dto;
        dto = new LibroDto(1, "Persistencia");
        System.out.println(dto);
    }
}
