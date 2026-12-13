package ev1.ut1_fundamentosjava.u02tiposvariablesconversion.teoria;

/**
 * OBJETIVO: Pasar entre primitivos y envolventes ({@code valueOf}, autoboxing y
 * unboxing) y convertir texto en numeros con {@code parseInt}, {@code parseDouble} y
 * {@code parseBoolean}. Tambien sacar el valor primitivo de una envolvente con
 * {@code intValue} y {@code doubleValue}.
 *
 * Aqui los textos son valores fijos escritos en el codigo. La lectura desde teclado y los
 * errores de formato ({@code NumberFormatException}) se ven mas adelante; el detalle de
 * {@code String} esta en UT3.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, E09 y E10.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_CasteoEnvolventes {
        public static void main(String[] args) {
                int numeroPrimitivo = 25;
                Integer numeroEnvuelto;
                Integer numeroAutoboxing;
                int numeroDesenvuelto;
                int numeroDesdeMetodo;
                double decimalDesdeMetodo;
                Double alturaEnvuelta = 1.76;
                String textoEntero = "123";
                String textoDecimal = "3.14";
                String textoLogico = "true";
                int enteroParseado;
                double decimalParseado;
                boolean logicoParseado;
                Integer enteroValueOf;

                /*
                 * valueOf crea la envolvente a partir de un primitivo.
                 */
                numeroEnvuelto = Integer.valueOf(numeroPrimitivo);

                /*
                 * Autoboxing: Java envuelve el primitivo solo, sin escribir valueOf.
                 * Unboxing: Java saca el primitivo de la envolvente, tambien solo.
                 */
                numeroAutoboxing = numeroPrimitivo;
                numeroDesenvuelto = numeroAutoboxing;
                System.out.print("" +
                                "\nPrimitivo <-> envolvente\n" +
                                "- valueOf: " + numeroEnvuelto + "\n" +
                                "- Autoboxing: " + numeroAutoboxing + "\n" +
                                "- Unboxing: " + numeroDesenvuelto + "\n" +
                                "");

                /*
                 * intValue y doubleValue devuelven el valor primitivo de una envolvente.
                 * intValue sobre un Double trunca los decimales igual que (int).
                 */
                numeroDesdeMetodo = alturaEnvuelta.intValue();
                decimalDesdeMetodo = alturaEnvuelta.doubleValue();
                System.out.print("" +
                                "\nintValue y doubleValue\n" +
                                "- Altura (Double): " + alturaEnvuelta + "\n" +
                                "- intValue: " + numeroDesdeMetodo + "\n" +
                                "- doubleValue: " + decimalDesdeMetodo + "\n" +
                                "");

                /*
                 * parseInt, parseDouble y parseBoolean convierten un texto en primitivo.
                 * Un String no se castea con (int): hay que usar parse.
                 */
                enteroParseado = Integer.parseInt(textoEntero);
                decimalParseado = Double.parseDouble(textoDecimal);
                logicoParseado = Boolean.parseBoolean(textoLogico);
                enteroValueOf = Integer.valueOf(textoEntero);
                System.out.print("" +
                                "\nTexto a numero\n" +
                                "- parseInt(\"123\"): " + enteroParseado + "\n" +
                                "- parseDouble(\"3.14\"): " + decimalParseado + "\n" +
                                "- parseBoolean(\"true\"): " + logicoParseado + "\n" +
                                "- Integer.valueOf(\"123\"): " + enteroValueOf + "\n" +
                                "");
        }
}
