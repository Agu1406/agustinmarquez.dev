package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: Cuenta cuantas notas son mayores o iguales que 5: Ana 8.0, Luis 4.5, Marta 6.0 y
 * Pedro
 *
 * SOLUCIÓN: Se recorren los values. Ana y Marta aprueban, asi que el contador queda en 2.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E59_HashMapContarAprobados_Resuelto {

    public static void main(String[] args) {
            HashMap<String, Double> notas;
            int aprobados;
            notas = new HashMap<>();
            aprobados = 0;

            notas.put("Ana", 8.0);
            notas.put("Luis", 4.5);
            notas.put("Marta", 6.0);
            notas.put("Pedro", 3.0);

            for (double nota : notas.values()) {
                if (nota >= 5.0) {
                    aprobados++;
                }
            }
            System.out.println("Aprobados: " + aprobados);
        }
}
