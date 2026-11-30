package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Con un StringBuilder que contenga Programacion en Java, borra con delete la parte '
 * en' y despues borra con deleteCharAt el ultimo caracter. Muestra cada paso.
 *
 * SOLUCIÓN: delete(inicio, fin) borra desde inicio hasta fin sin incluirlo. deleteCharAt borra
 * una sola posicion; length() - 1 es la ultima.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E24_DeleteYDeleteCharAt_Resuelto {
    public static void main(String[] args) {
        StringBuilder texto = new StringBuilder("Programacion en Java");

        texto.delete(12, 15);
        System.out.println("Tras delete: " + texto);
        texto.deleteCharAt(texto.length() - 1);
        System.out.println("Tras deleteCharAt: " + texto);
    }
}
