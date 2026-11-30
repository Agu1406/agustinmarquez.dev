package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Convierte con Boolean.parseBoolean los textos true, TRUE y si, y muestra el
 * resultado de cada uno. Convierte 9876543210 con Long.parseLong y explica en un comentario por
 * que no cabe en un int.
 *
 * SOLUCIÓN: parseBoolean devuelve true solo si el texto es true sin importar mayusculas;
 * cualquier otro texto da false. 9876543210 supera el maximo de int, asi que se usa Long.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E38_ParseBooleanYParseLong_Resuelto {
    public static void main(String[] args) {
        boolean primero;
        boolean segundo;
        boolean tercero;
        long grande;

        primero = Boolean.parseBoolean("true");
        segundo = Boolean.parseBoolean("TRUE");
        tercero = Boolean.parseBoolean("si");
        System.out.println("true -> " + primero);
        System.out.println("TRUE -> " + segundo);
        System.out.println("si -> " + tercero);
        // 9876543210 es mayor que Integer.MAX_VALUE, por eso no cabe en un int
        grande = Long.parseLong("9876543210");
        System.out.println("Long: " + grande);
    }
}
