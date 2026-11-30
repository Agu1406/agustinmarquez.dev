package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Con el String Programacion muestra el primer caracter, el ultimo, la subcadena de 0
 * a 4 y el texto desde la posicion 4.
 *
 * SOLUCIÓN: charAt(0) es el primero y charAt(length() - 1) el ultimo. substring(0, 4) excluye
 * la posicion 4 y substring(4) llega hasta el final.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/06/2025
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E12_CharAtYSubstring_Resuelto {
    public static void main(String[] args) {
        String texto = "Programacion";

        System.out.println("Primero: " + texto.charAt(0));
        System.out.println("Ultimo: " + texto.charAt(texto.length() - 1));
        System.out.println("substring(0, 4): " + texto.substring(0, 4));
        System.out.println("substring(4): " + texto.substring(4));
    }
}
