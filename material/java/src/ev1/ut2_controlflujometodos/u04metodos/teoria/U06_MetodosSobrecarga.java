package ev1.ut2_controlflujometodos.u04metodos.teoria;

/**
 * Teoria: sobrecarga de metodos (overload) en Java.
 *
 * Objetivo: definir varios metodos con el mismo nombre pero distintos parametros.
 *
 * Java distingue las versiones por la firma: numero y tipo de parametros. El tipo de retorno
 * por si solo no basta para sobrecargar.
 *
 * Java elige la version segun los argumentos de la llamada: {@code maximo(3, 7)} usa la version
 * con {@code int} y {@code maximo(3.5, 2.1)} la version con {@code double}.
 *
 * Cuando usar sobrecarga: la misma operacion con distintos tipos o cantidades de datos
 * ({@code imprimir}, {@code calcular}, {@code formatear}) sin inventar nombres distintos
 * ({@code maximoEntero}, {@code maximoDecimal}).
 *
 * Ejercicios en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}: del E51 al E60.
 * Bloque anterior: {@link U05_MetodosEstructuras}. Siguiente: {@link U07_MetodosComparacion}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U06_MetodosSobrecarga {

    public static int maximo(int primero, int segundo) {
        return primero >= segundo ? primero : segundo;
    }

    public static double maximo(double primero, double segundo) {
        return primero >= segundo ? primero : segundo;
    }

    public static int maximo(int primero, int segundo, int tercero) {
        int mayor;
        mayor = maximo(primero, segundo);
        return maximo(mayor, tercero);
    }

    public static void imprimir(String texto) {
        System.out.println("[INFO] " + texto);
    }

    public static void imprimir(String texto, int veces) {
        int contador;
        for (contador = 0; contador < veces; contador++) {
            System.out.println("[INFO] " + texto);
        }
    }

    public static void main(String[] args) {
        System.out.println("Max int: " + maximo(3, 7));
        System.out.println("Max double: " + maximo(3.5, 2.1));
        System.out.println("Max tres: " + maximo(3, 7, 5));
        imprimir("Hola");
        imprimir("Repetido", 3);
    }
}
