package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: En Programacion en Java busca la primera a, la palabra Java y la z con indexOf, y
 * comprueba contains de Java y de Python.
 *
 * SOLUCIÓN: indexOf devuelve la posicion de la primera aparicion o -1 si no existe. contains
 * devuelve true o false segun encuentre el texto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/06/2025
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E14_IndexOfYContains_Resuelto {
    public static void main(String[] args) {
        String texto = "Programacion en Java";

        System.out.println("indexOf('a'): " + texto.indexOf('a'));
        System.out.println("indexOf(\"Java\"): " + texto.indexOf("Java"));
        System.out.println("indexOf('z'): " + texto.indexOf('z'));
        System.out.println("contains(\"Java\"): " + texto.contains("Java"));
        System.out.println("contains(\"Python\"): " + texto.contains("Python"));
    }
}
