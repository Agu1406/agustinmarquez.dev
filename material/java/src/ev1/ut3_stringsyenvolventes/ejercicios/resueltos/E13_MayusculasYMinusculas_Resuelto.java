package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Convierte Programacion en Java a mayusculas y a minusculas, y comprueba que el
 * original no cambia.
 *
 * SOLUCIÓN: toUpperCase y toLowerCase devuelven Strings nuevos. El original se muestra al final
 * y sigue igual.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/06/2025
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E13_MayusculasYMinusculas_Resuelto {
    public static void main(String[] args) {
        String texto = "Programacion en Java";
        String mayusculas;
        String minusculas;

        mayusculas = texto.toUpperCase();
        minusculas = texto.toLowerCase();
        System.out.println("Mayusculas: " + mayusculas);
        System.out.println("Minusculas: " + minusculas);
        System.out.println("Original: " + texto);
    }
}
