package ev1.ut1_fundamentosjava.u03comentariosestilo.ejercicios.resueltos;

/**
 * OBJETIVO: Escribe un JavaDoc sobre {@code main} con una descripcion de una frase y la
 * etiqueta {@code @param args}. Dentro del texto cita el nombre del metodo con la
 * marca inline {@code {@code}}. El programa muestra "Documentado".
 *
 * SOLUCIÓN: El JavaDoc empieza con {@code /**} y va justo encima de la firma de
 * {@code main}. La primera frase describe el metodo y {@code @param args} explica
 * el unico parametro.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_JavaDocBasico_Resuelto {

    /**
     * Punto de entrada: {@code main} muestra un mensaje por pantalla.
     *
     * @param args argumentos de linea de comandos (no se usan)
     */
    public static void main(String[] args) {
        System.out.println("Documentado");
    }
}
