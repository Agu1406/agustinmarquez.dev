package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Convierte el entero 2026 a texto de tres formas: Integer.toString, String.valueOf y
 * concatenando con una cadena vacia. Muestra el texto y su length() en cada caso. Haz tambien
 * String.valueOf con el double 3.5.
 *
 * SOLUCIÓN: Las tres formas dan el mismo String de cuatro caracteres. String.valueOf funciona
 * con cualquier tipo primitivo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E36_NumeroATexto_Resuelto {
    public static void main(String[] args) {
        int numero = 2026;
        double decimal = 3.5;
        String formaUno;
        String formaDos;
        String formaTres;
        String textoDecimal;

        formaUno = Integer.toString(numero);
        formaDos = String.valueOf(numero);
        formaTres = "" + numero;
        textoDecimal = String.valueOf(decimal);
        System.out.println("toString: " + formaUno + " (" + formaUno.length() + ")");
        System.out.println("valueOf: " + formaDos + " (" + formaDos.length() + ")");
        System.out.println("Concatenado: " + formaTres + " (" + formaTres.length() + ")");
        System.out.println("double a texto: " + textoDecimal);
    }
}
