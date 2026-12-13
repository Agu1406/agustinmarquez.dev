package ev1.ut1_fundamentosjava.u02tiposvariablesconversion.teoria;

/**
 * OBJETIVO: Convertir un tipo primitivo en otro con casteo {@code (tipo)} y ver que
 * ocurre (agregar decimales, truncar, desbordar o pasar de {@code char} a su codigo numerico).
 *
 * Debes conocer ya los ocho primitivos ({@code U01_DatosPrimitivos}) y las envolventes
 * ({@code U02_DatosEnvolventes}).
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, E06, E07 y E08.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_CasteoPrimitivos {
        public static void main(String[] args) {
                int edadProfesorEntero = 26;
                int alturaProfesorEntera;
                int letraEntera;
                int numeroGrande = 300;
                double alturaProfesorDecimal = 1.76;
                double edadProfesorDecimal;
                double letraDecimal;
                char letraCaracter = 'A';
                char siguienteLetra;
                byte numeroGrandeEnByte;
                byte edadProfesorByte;
                float alturaProfesorFloat;
                boolean esHumano = true;

                /*
                * Se lee de derecha a izquierda:
                * "Transforma edadProfesorEntero a double y guarda el resultado en
                * edadProfesorDecimal".
                */
                edadProfesorDecimal = (double) edadProfesorEntero;
                System.out.print("" +
                                "\nConversion de INT a DOUBLE\n" +
                                "- Edad profesor (int): " + edadProfesorEntero + "\n" +
                                "- Edad profesor (double): " + edadProfesorDecimal + "\n" +
                                "");

                /*
                * Cuando Java convierte un decimal en un entero NO redondea: ignora los
                * decimales y se queda solo con la parte entera.
                */
                alturaProfesorEntera = (int) alturaProfesorDecimal;
                System.out.print("" +
                                "\nConversion de DOUBLE a INT\n" +
                                "- Altura profesor (double): " + alturaProfesorDecimal + "\n" +
                                "- Altura profesor (int): " + alturaProfesorEntera + "\n" +
                                "");

                /*
                * Cada char tiene un numero asociado (codigo ASCII/Unicode).
                * https://elcodigoascii.com.ar
                */
                letraEntera = (int) letraCaracter;
                System.out.print("" +
                                "\nConversion de CHAR a INT\n" +
                                "- Letra (char): " + letraCaracter + "\n" +
                                "- Letra (int): " + letraEntera + "\n" +
                                "");

                /*
                * Al reves: un numero entero se convierte en el char de ese codigo.
                * Si a 'A' le sumas 1, el resultado es un int; hay que castear a char.
                */
                siguienteLetra = (char) (letraCaracter + 1);
                System.out.print("" +
                                "\nConversion de INT a CHAR\n" +
                                "- Letra (char): " + letraCaracter + "\n" +
                                "- Siguiente letra (char): " + siguienteLetra + "\n" +
                                "");

                /*
                * Letra a double: el mismo codigo, pero con .0 al final.
                */
                letraDecimal = (double) letraCaracter;
                System.out.print("" +
                                "\nConversion de CHAR a DOUBLE\n" +
                                "- Letra (double): " + letraDecimal + "\n" +
                                "");

                /*
                * Casteo a un tipo mas pequeno (byte, float...). Si el valor cabe, no pasa
                * nada. Si no cabe (300 no entra en un byte: -128 a 127), el resultado se
                * desborda y da un numero inesperado.
                */
                edadProfesorByte = (byte) edadProfesorEntero;
                alturaProfesorFloat = (float) alturaProfesorDecimal;
                numeroGrandeEnByte = (byte) numeroGrande;
                System.out.print("" +
                                "\nConversion a BYTE y a FLOAT\n" +
                                "- Edad profesor (byte): " + edadProfesorByte + "\n" +
                                "- Altura profesor (float): " + alturaProfesorFloat + "\n" +
                                "- 300 (int) a byte: " + numeroGrandeEnByte + "\n" +
                                "");

                /*
                * boolean NO se puede castear a numero ni a char (ni al reves).
                */
                System.out.print("" +
                                "\nBoolean no admite casteo\n" +
                                "- Es humano? (boolean): " + esHumano + "\n" +
                                "");
        }
}
