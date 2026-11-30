package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.Scanner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Teoria: expresiones regulares con {@code Pattern} y {@code Matcher}.
 *
 * Objetivo: validar, buscar, extraer y reemplazar texto describiendo su forma con
 * un patron en lugar de recorrerlo caracter a caracter.
 *
 * Ideas clave:
 *   - {@code Pattern.compile(regex)} crea el patron; {@code patron.matcher(texto)} crea el Matcher.
 *   - {@code matches()} exige que TODO el texto cumpla el patron.
 *   - {@code find()} busca la siguiente coincidencia dentro del texto.
 *   - {@code group()} devuelve lo encontrado; {@code group(n)} un grupo entre parentesis.
 *   - En un String de Java la barra se duplica: la regex \d se escribe {@code "\\d"}.
 *
 * Piezas basicas del patron:
 *   - {@code \d} digito, {@code \w} letra, digito o guion bajo, {@code \s} espacio en blanco.
 *   - {@code [abc]} una de esas letras, {@code [a-z]} un rango, {@code [^abc]} cualquiera menos esas.
 *   - {@code *} cero o mas, {@code +} una o mas, {@code ?} opcional, {@code {n}} exactamente n.
 *   - {@code ( )} agrupa y captura, {@code |} alternativa, {@code \b} limite de palabra.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E11 al E20.
 * Antes: {@link U01_Genericos}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_PatternMatcher {

    private static void demoMatches() {
        Pattern patronCodigo = Pattern.compile("\\d{5}");
        Matcher comprobador;
        String[] codigos = {"28013", "2801", "28O13"};
        int posicion;

        System.out.println("--- matches(): el texto completo cumple el patron ---");
        for (posicion = 0; posicion < codigos.length; posicion++) {
            comprobador = patronCodigo.matcher(codigos[posicion]);
            System.out.println(codigos[posicion] + " -> " + comprobador.matches());
        }

        /*
         * Atajo para una sola comprobacion, sin guardar el Pattern.
         * Si se valida muchas veces, compilar el Pattern una vez es mas eficiente.
         */
        System.out.println("Pattern.matches: " + Pattern.matches("[a-z]+", "java"));
        System.out.println("String.matches: " + "Java".matches("[a-z]+"));
    }

    private static void demoFind() {
        Pattern patronNumero = Pattern.compile("\\d+");
        Matcher buscador;
        String texto = "Pedido 15: 3 cafes y 12 tostadas";
        int contador = 0;

        System.out.println("\n--- find(): coincidencias dentro del texto ---");
        buscador = patronNumero.matcher(texto);
        while (buscador.find()) {
            contador++;
            System.out.println("Coincidencia " + contador + ": " + buscador.group()
                    + " (posicion " + buscador.start() + " a " + buscador.end() + ")");
        }
    }

    private static void demoGrupos() {
        Pattern patronFecha = Pattern.compile("(\\d{2})/(\\d{2})/(\\d{4})");
        Matcher comprobador;
        String fecha = "25/12/2026";

        System.out.println("\n--- Grupos de captura ---");
        comprobador = patronFecha.matcher(fecha);
        if (comprobador.matches()) {
            System.out.println("Todo: " + comprobador.group(0));
            System.out.println("Dia: " + comprobador.group(1));
            System.out.println("Mes: " + comprobador.group(2));
            System.out.println("Anio: " + comprobador.group(3));
        }
    }

    private static void demoFlagsReemplazoYSplit() {
        Pattern patronJava = Pattern.compile("java", Pattern.CASE_INSENSITIVE);
        Matcher buscador;
        String frase = "Java, JAVA y java";
        String sinEspacios = "uno   dos    tres";
        String[] partes;
        int posicion;

        System.out.println("\n--- Flags, replaceAll y split ---");
        buscador = patronJava.matcher(frase);
        System.out.println("Sin distinguir mayusculas: " + buscador.replaceAll("LENGUAJE"));
        System.out.println("Espacios normalizados: " + sinEspacios.replaceAll("\\s+", " "));

        partes = "pan, leche;huevos".split("\\s*[,;]\\s*");
        for (posicion = 0; posicion < partes.length; posicion++) {
            System.out.println("Parte " + posicion + ": " + partes[posicion]);
        }
    }

    private static void demoValidacionTeclado(Scanner teclado) {
        Pattern patronEmail = Pattern.compile("[\\w.]+@\\w+(\\.\\w+)+");
        String email;

        System.out.println("\n--- Validacion por teclado ---");
        System.out.print("Escribe un email: ");
        email = teclado.nextLine();

        if (patronEmail.matcher(email).matches()) {
            System.out.println("Formato de email valido");
        } else {
            System.out.println("Formato de email no valido");
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        demoMatches();
        demoFind();
        demoGrupos();
        demoFlagsReemplazoYSplit();
        demoValidacionTeclado(teclado);
    }
}
