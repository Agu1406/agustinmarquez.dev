package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con el mes 11, usa un switch expresion para guardar y mostrar Invierno, Primavera, Verano u Otono. Otro mes: Mes invalido.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Cada estacion agrupa tres meses en una sola rama. Diciembre, enero y febrero van juntos en {@code case 12, 1, 2 ->}.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E36_EstacionDelAnoExpresion_Resuelto {
    public static void main(String[] args) {
        int mes;
        String estacion;

        mes = 11;
        estacion = switch (mes) {
            case 12, 1, 2 -> "Invierno";
            case 3, 4, 5 -> "Primavera";
            case 6, 7, 8 -> "Verano";
            case 9, 10, 11 -> "Otono";
            default -> "Mes invalido";
        };
        System.out.println(estacion);
    }
}
