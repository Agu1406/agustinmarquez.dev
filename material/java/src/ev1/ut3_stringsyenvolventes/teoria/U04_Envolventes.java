package ev1.ut3_stringsyenvolventes.teoria;

import java.util.Scanner;

/**
 * Teoria 3.4: clases envolventes ({@link Integer}, {@link Double}, {@link Character}) y
 * conversion desde {@link String}.
 *
 * Objetivo: usar la libreria estandar de Java para convertir texto a numeros
 * ({@code Integer.parseInt}, {@code Double.parseDouble}), limpiar la entrada ({@code trim},
 * cambio de coma por punto), autoboxing y unboxing, constantes {@code MAX_VALUE} y
 * {@code MIN_VALUE}, metodos de {@code Character} y comparacion con {@code equals} frente a
 * {@code ==}.
 *
 * Los tipos envolventes ya se nombraron en UT1; aqui se aplican junto a cadenas.
 * Bloque anterior: {@link U03_StringBuilder}. Siguiente: {@link U05_CompararStringsEquals}.
 * Practica del bloque en {@code ejercicios/pendientes} y {@code ejercicios/resueltos},
 * del E31 al E40.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 08/08/2026
 * @see U01_StringInmutabilidad
 * @see U02_MetodosString
 * @see U03_StringBuilder
 * @see ev1.ut1_fundamentosjava.u02tiposvariablesconversion.teoria.U02_DatosEnvolventes
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_Envolventes {

    public static void main(String[] args) {
        String textoEntero = "42";
        String textoDecimal = "3.14";
        String cadena;
        int entero;
        int parteEntera;
        int primitivo = 10;
        double decimal;
        double leido;
        Integer envolvente;
        Integer otro;
        Integer caja;
        Scanner teclado = new Scanner(System.in);

        entero = Integer.parseInt(textoEntero);
        decimal = Double.parseDouble(textoDecimal);
        envolvente = entero;
        otro = Integer.valueOf("42");

        System.out.println("Entero: " + entero);
        System.out.println("Decimal: " + decimal);
        System.out.println("Autoboxing: " + envolvente);
        System.out.println("valueOf: " + otro);
        System.out.println("equals: " + envolvente.equals(otro));

        // Autoboxing (int a Integer) y unboxing (Integer a int)
        caja = primitivo;
        entero = caja + 5;
        System.out.println("Unboxing en la suma: " + entero);

        // Constantes de cada envolvente
        System.out.println("Integer.MAX_VALUE: " + Integer.MAX_VALUE);
        System.out.println("Integer.MIN_VALUE: " + Integer.MIN_VALUE);

        // Metodos de Character
        System.out.println("isDigit('7'): " + Character.isDigit('7'));
        System.out.println("isLetter('7'): " + Character.isLetter('7'));
        System.out.println("toUpperCase('a'): " + Character.toUpperCase('a'));

        // Cache de Integer: entre -128 y 127 == puede dar true; fuera no
        System.out.println("100 == 100: " + (Integer.valueOf(100) == Integer.valueOf(100)));
        System.out.println("1000 == 1000: " + (Integer.valueOf(1000) == Integer.valueOf(1000)));
        System.out.println("1000 equals 1000: " + Integer.valueOf(1000).equals(Integer.valueOf(1000)));

        // Entrada por teclado: limpiar antes de parsear
        System.out.print("Introduce un numero (usa . o ,) --> ");
        cadena = teclado.nextLine();
        cadena = cadena.replace(',', '.').trim();
        leido = Double.parseDouble(cadena);
        parteEntera = (int) leido;
        System.out.println("Double.parseDouble: " + leido);
        System.out.println("Casteo a int: " + parteEntera);
    }
}
