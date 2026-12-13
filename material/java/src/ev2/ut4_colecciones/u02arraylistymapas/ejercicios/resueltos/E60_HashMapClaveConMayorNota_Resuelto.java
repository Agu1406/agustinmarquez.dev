package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;
import java.util.Map;

/**
 * OBJETIVO: Encuentra el nombre con la nota mas alta: Ana 7.5, Luis 9.2 y Marta 6.8.
 *
 * SOLUCIÓN: entrySet compara las notas y se queda con la clave del maximo, que es Luis.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E60_HashMapClaveConMayorNota_Resuelto {

    public static void main(String[] args) {
            HashMap<String, Double> notas;
            String mejorAlumno;
            double mejorNota;
            notas = new HashMap<>();
            mejorAlumno = null;
            mejorNota = Double.MIN_VALUE;

            notas.put("Ana", 7.5);
            notas.put("Luis", 9.2);
            notas.put("Marta", 6.8);

            for (Map.Entry<String, Double> entrada : notas.entrySet()) {
                if (entrada.getValue() > mejorNota) {
                    mejorNota = entrada.getValue();
                    mejorAlumno = entrada.getKey();
                }
            }

            System.out.println("Mayor nota: " + mejorAlumno + " (" + mejorNota + ")");
        }
}
