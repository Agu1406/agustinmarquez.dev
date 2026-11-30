package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con la nota 6, usa un switch expresion para guardar en un char A (9-10), B (7-8), C (5-6) o D, y mostrarlo.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> El resultado del switch es un {@code char}. Cada rama agrupa las notas que dan la misma letra.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E39_LetraCalificacionExpresion_Resuelto {
    public static void main(String[] args) {
        int nota;
        char letra;

        nota = 6;
        letra = switch (nota) {
            case 10, 9 -> 'A';
            case 8, 7 -> 'B';
            case 6, 5 -> 'C';
            default -> 'D';
        };
        System.out.println(letra);
    }
}
