package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Con un StringBuilder que contenga Programacion muestra length, el primer caracter
 * con charAt y la posicion de ram con indexOf. Despues recorta a 4 caracteres con setLength.
 *
 * SOLUCIÓN: StringBuilder tiene length, charAt e indexOf como String. setLength(4) deja solo
 * los cuatro primeros caracteres.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E27_LengthCharAtEIndexOf_Resuelto {
    public static void main(String[] args) {
        StringBuilder texto = new StringBuilder("Programacion");

        System.out.println("length: " + texto.length());
        System.out.println("charAt(0): " + texto.charAt(0));
        System.out.println("indexOf(\"ram\"): " + texto.indexOf("ram"));
        texto.setLength(4);
        System.out.println("Tras setLength(4): " + texto);
    }
}
