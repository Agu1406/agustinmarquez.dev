/**
 * OBJETIVO: List de DTOs y for-each.
 *
 * SOLUCION: Cabecera id y nombre.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

package ev3.ut7_persistenciajdbcapi.u03pooavanzado.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;

public class E09_ListaDtos_Resuelto {
    static class AlumnoDto {
        int id;
        String nombre;
        AlumnoDto(int id, String nombre) { this.id = id; this.nombre = nombre; }
    }
    public static void main(String[] args) {
        List<AlumnoDto> lista;
        AlumnoDto dto;
        lista = new ArrayList<>();
        lista.add(new AlumnoDto(1, "Ana"));
        lista.add(new AlumnoDto(2, "Luis"));
        System.out.println("id | nombre");
        for (AlumnoDto elemento : lista) {
            dto = elemento;
            System.out.println(dto.id + " | " + dto.nombre);
        }
    }
}
