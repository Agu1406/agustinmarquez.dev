package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Recorre las palabras reconocer, java y anilina y comprueba con StringBuilder y
 * reverse cuales son palindromos. Muestra el resultado de cada una.
 *
 * SOLUCIÓN: Una palabra es palindromo si es igual a su inversa. Se invierte con reverse, se
 * pasa a String y se compara con equals.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E30_PalindromoConBuilder_Resuelto {
    public static void main(String[] args) {
        String[] palabras = {"reconocer", "java", "anilina"};
        String inversa;
        boolean esPalindromo;
        int posicion;

        for (posicion = 0; posicion < palabras.length; posicion++) {
            inversa = new StringBuilder(palabras[posicion]).reverse().toString();
            esPalindromo = palabras[posicion].equals(inversa);
            System.out.println(palabras[posicion] + " -> " + inversa + " -> palindromo: " + esPalindromo);
        }
    }
}
