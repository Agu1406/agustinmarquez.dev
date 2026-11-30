package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con la nota 8, usa un switch expresion con varios valores por rama para guardar y mostrar Sobresaliente (9-10), Notable (7-8), Aprobado (5-6) o Suspenso.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Los valores que comparten resultado se agrupan en la misma rama separados por comas: {@code case 10, 9 ->}.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E34_NotaPorTramoExpresion_Resuelto {
    public static void main(String[] args) {
        int nota;
        String calificacion;

        nota = 8;
        calificacion = switch (nota) {
            case 10, 9 -> "Sobresaliente";
            case 8, 7 -> "Notable";
            case 6, 5 -> "Aprobado";
            default -> "Suspenso";
        };
        System.out.println(calificacion);
    }
}
