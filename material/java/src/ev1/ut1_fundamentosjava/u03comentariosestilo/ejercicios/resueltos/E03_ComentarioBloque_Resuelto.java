package ev1.ut1_fundamentosjava.u03comentariosestilo.ejercicios.resueltos;

/**
 * OBJETIVO: Escribe al principio de {@code main} un comentario de bloque de varias lineas
 * que explique que hace el programa (nombre, descripcion y que muestra por pantalla).
 * Despues declara {@code nombrePrograma} con el valor "Bienvenida" y muestra
 * "Programa: Bienvenida".
 *
 * SOLUCIÓN: El comentario de bloque ocupa varias lineas y no se ejecuta. La variable
 * {@code nombrePrograma} se declara al inicio del metodo, justo debajo de la firma.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_ComentarioBloque_Resuelto {
    public static void main(String[] args) {
        String nombrePrograma = "Bienvenida";

        /*
         * Programa: Bienvenida.
         * Descripcion: guarda el nombre del programa en una variable.
         * Salida: una linea con el nombre del programa.
         */
        System.out.println("Programa: " + nombrePrograma);
    }
}
