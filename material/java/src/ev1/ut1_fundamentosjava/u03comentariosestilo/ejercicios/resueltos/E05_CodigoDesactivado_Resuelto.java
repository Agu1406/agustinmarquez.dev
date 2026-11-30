package ev1.ut1_fundamentosjava.u03comentariosestilo.ejercicios.resueltos;

/**
 * OBJETIVO: Escribe tres {@code println} con los textos "Uno", "Dos" y "Tres". Desactiva
 * el segundo con un comentario de linea {@code //} y el tercero con un comentario de
 * bloque. Al ejecutar solo debe verse "Uno".
 *
 * SOLUCIÓN: Un comentario delante de una instruccion la convierte en texto que Java
 * ignora. {@code //} desactiva una linea y el bloque desactiva todas las lineas que
 * encierra.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_CodigoDesactivado_Resuelto {
    public static void main(String[] args) {
        System.out.println("Uno");
        // System.out.println("Dos");
        /*
        System.out.println("Tres");
        */
    }
}
