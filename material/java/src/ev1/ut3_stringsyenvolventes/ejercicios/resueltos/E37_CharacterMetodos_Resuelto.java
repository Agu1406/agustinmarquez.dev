package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Recorre los caracteres a, Z, 7, un espacio y ! y muestra de cada uno si es letra,
 * digito, mayuscula o espacio en blanco con los metodos de Character.
 *
 * SOLUCIÓN: Character.isLetter, isDigit, isUpperCase e isWhitespace reciben un char y devuelven
 * un boolean. El for recorre el array con el indice posicion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E37_CharacterMetodos_Resuelto {
    public static void main(String[] args) {
        char[] caracteres = {'a', 'Z', '7', ' ', '!'};
        char actual;
        int posicion;

        for (posicion = 0; posicion < caracteres.length; posicion++) {
            actual = caracteres[posicion];
            System.out.println("[" + actual + "] letra: " + Character.isLetter(actual)
                    + ", digito: " + Character.isDigit(actual)
                    + ", mayuscula: " + Character.isUpperCase(actual)
                    + ", espacio: " + Character.isWhitespace(actual));
        }
    }
}
