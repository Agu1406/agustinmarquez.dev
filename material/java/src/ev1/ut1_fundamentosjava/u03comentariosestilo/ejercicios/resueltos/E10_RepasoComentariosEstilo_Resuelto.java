package ev1.ut1_fundamentosjava.u03comentariosestilo.ejercicios.resueltos;

/**
 * OBJETIVO: Repaso del subtema. Escribe un JavaDoc sobre {@code main}, declara al inicio
 * {@code nombreCurso} con "Programacion" y {@code horasSemana} con 6, y usa un comentario
 * de bloque y uno de linea con sentido (sin comentar lo obvio). Muestra con un solo
 * {@code println} y saltos {@code \n}, sin banners de inicio ni fin:
 * una linea en blanco, "Curso: Programacion" y "Horas por semana: 6".
 *
 * SOLUCIÓN: El JavaDoc documenta {@code main}, las variables van juntas al inicio y
 * el bloque resume la idea del programa. El comentario de linea explica el uso de
 * {@code \n}. Un unico {@code println} sustituye a los banners.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_RepasoComentariosEstilo_Resuelto {

    /**
     * Muestra los datos de un curso en tres lineas.
     *
     * @param args argumentos de linea de comandos (no se usan)
     */
    public static void main(String[] args) {
        String nombreCurso = "Programacion";
        int horasSemana = 6;

        /*
         * Repaso: JavaDoc sobre main, variables al inicio, nombres descriptivos
         * y una sola salida con saltos de linea.
         */
        // El \n del principio deja una linea en blanco sin usar banners
        System.out.println("\nCurso: " + nombreCurso + "\nHoras por semana: " + horasSemana);
    }
}
