package ev1.ut3_stringsyenvolventes.teoria;

import java.util.Scanner;

/**
 * Teoria: envolventes y conversion desde {@link String}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_Envolventes {

    public static void main(String[] args) {
        String textoEntero;
        String textoDecimal;
        String cadena;
        int entero;
        int parteEntera;
        int primitivo;
        double decimal;
        double leido;
        Integer envolvente;
        Integer otro;
        Integer caja;
        Scanner teclado;

        textoEntero = "42";
        textoDecimal = "3.14";
        primitivo = 10;
        teclado = new Scanner(System.in);

        entero = Integer.parseInt(textoEntero);
        decimal = Double.parseDouble(textoDecimal);
        envolvente = entero;
        otro = Integer.valueOf("42");
        System.out.println("Entero: " + entero + " Decimal: " + decimal);

        caja = primitivo;
        entero = caja + 5;
        System.out.println("Unboxing: " + entero);
        System.out.println("MAX/MIN: " + Integer.MAX_VALUE + " / " + Integer.MIN_VALUE);
        System.out.println("isDigit: " + Character.isDigit('7'));

        System.out.print("Numero (. o ,): ");
        cadena = teclado.nextLine();
        cadena = cadena.replace(',', '.').trim();
        leido = Double.parseDouble(cadena);
        parteEntera = (int) leido;
        System.out.println("leido=" + leido + " parteEntera=" + parteEntera);
    }
}
