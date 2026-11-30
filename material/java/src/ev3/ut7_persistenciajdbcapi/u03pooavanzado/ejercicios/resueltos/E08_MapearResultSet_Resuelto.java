/**
 * OBJETIVO: Map simula ResultSet.
 *
 * SOLUCION: Metodo mapearFila a DTO.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

package ev3.ut7_persistenciajdbcapi.u03pooavanzado.ejercicios.resueltos;

import java.util.LinkedHashMap;
import java.util.Map;

public class E08_MapearResultSet_Resuelto {
    static class AlumnoDto {
        int id;
        String nombre;
        AlumnoDto(int id, String nombre) { this.id = id; this.nombre = nombre; }
    }
    static AlumnoDto mapearFila(Map<String, Object> fila) {
        int id;
        String nombre;
        id = (Integer) fila.get("id");
        nombre = (String) fila.get("nombre");
        return new AlumnoDto(id, nombre);
    }
    public static void main(String[] args) {
        Map<String, Object> fila;
        AlumnoDto dto;
        fila = new LinkedHashMap<>();
        fila.put("id", 2);
        fila.put("nombre", "Luis");
        dto = mapearFila(fila);
        System.out.println("Mapeo: " + dto.id + " -> " + dto.nombre);
    }
}
