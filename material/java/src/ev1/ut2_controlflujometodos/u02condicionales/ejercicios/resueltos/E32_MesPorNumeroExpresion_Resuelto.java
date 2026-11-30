package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con el entero 8, usa un switch expresion con flechas para guardar el mes del 1 al 12 en un String y mostrarlo. Otro valor: Mes invalido.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Cada {@code case} devuelve el nombre del mes. El {@code default} cubre cualquier numero fuera de 1 a 12.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E32_MesPorNumeroExpresion_Resuelto {
    public static void main(String[] args) {
        int mes;
        String nombre;

        mes = 8;
        nombre = switch (mes) {
            case 1 -> "Enero";
            case 2 -> "Febrero";
            case 3 -> "Marzo";
            case 4 -> "Abril";
            case 5 -> "Mayo";
            case 6 -> "Junio";
            case 7 -> "Julio";
            case 8 -> "Agosto";
            case 9 -> "Septiembre";
            case 10 -> "Octubre";
            case 11 -> "Noviembre";
            case 12 -> "Diciembre";
            default -> "Mes invalido";
        };
        System.out.println(nombre);
    }
}
