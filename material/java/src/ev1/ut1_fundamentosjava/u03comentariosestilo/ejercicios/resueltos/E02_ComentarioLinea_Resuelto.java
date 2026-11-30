package ev1.ut1_fundamentosjava.u03comentariosestilo.ejercicios.resueltos;

/**
 * OBJETIVO: Declara tres enteros al inicio de {@code main}: {@code numeroA}, {@code numeroB}
 * y {@code sumaTotal}. Asigna 7 y 5 a los dos primeros, calcula la suma y muestra
 * "La suma es 12". Usa comentarios de una linea con {@code //} encima de cada paso
 * y uno al final de la linea de la suma.
 *
 * SOLUCIÓN: Las tres variables van juntas al inicio del metodo. Cada paso lleva un
 * comentario {@code //} encima y la linea de la suma termina con otro comentario
 * corto. {@code println} concatena el texto con {@code sumaTotal}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_ComentarioLinea_Resuelto {
    public static void main(String[] args) {
        int numeroA;
        int numeroB;
        int sumaTotal;

        // Asignamos los dos sumandos
        numeroA = 7;
        numeroB = 5;

        // Calculamos la suma
        sumaTotal = numeroA + numeroB; // 7 + 5

        // Mostramos el resultado
        System.out.println("La suma es " + sumaTotal);
    }
}
