package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Crea el String Programacion en Java y muestra su longitud con length(). Muestra
 * tambien el indice de su ultimo caracter.
 *
 * SOLUCIÓN: length cuenta todos los caracteres, espacios incluidos. El ultimo indice es
 * length() - 1 porque se empieza a contar en 0.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/06/2025
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E11_LongitudString_Resuelto {
    public static void main(String[] args) {
        String texto = "Programacion en Java";
        int longitud;

        longitud = texto.length();
        System.out.println("Texto: " + texto);
        System.out.println("Longitud: " + longitud);
        System.out.println("Ultimo indice: " + (longitud - 1));
    }
}
