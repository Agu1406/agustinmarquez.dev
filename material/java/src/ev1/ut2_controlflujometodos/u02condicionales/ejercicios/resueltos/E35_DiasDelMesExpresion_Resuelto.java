package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con el mes 2, usa un switch expresion para guardar en un entero los dias del mes (31, 30 o 28) y mostrar Dias: seguido del valor. Febrero se queda en 28. Otro mes: guarda -1.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Tres ramas con valores agrupados y un {@code default} que devuelve -1. El resultado es un {@code int}, no un texto.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E35_DiasDelMesExpresion_Resuelto {
    public static void main(String[] args) {
        int mes;
        int dias;

        mes = 2;
        dias = switch (mes) {
            case 1, 3, 5, 7, 8, 10, 12 -> 31;
            case 4, 6, 9, 11 -> 30;
            case 2 -> 28;
            default -> -1;
        };
        System.out.println("Dias: " + dias);
    }
}
