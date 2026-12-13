package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * OBJETIVO: Con el entero 8, usa un switch expresion con flechas para guardar el mes del 1 al 12 en un String y mostrarlo. Otro valor: Mes invalido.
 *
 *
 * SOLUCIÓN: Cada {@code case} devuelve el nombre del mes. El {@code default} cubre cualquier numero fuera de 1 a 12.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E32_MesPorNumeroExpresion_Resuelto {
    public static void main(String[] args) {
        int mes;
        String nombre;

        mes = 8;
        nombre = switch (mes) {
            case 1 -> "Enero", 2 -> "Febrero", 3 -> "Marzo", 4 -> "Abril", 5 -> "Mayo", 6 -> "Junio", 7 -> "Julio", 8 -> "Agosto", 9 -> "Septiembre", 10 -> "Octubre", 11 -> "Noviembre", 12 -> "Diciembre";
            default -> "Mes invalido";
        };
        System.out.println(nombre);
    }
}
