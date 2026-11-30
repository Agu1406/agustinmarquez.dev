package ev2.ut5_pooexcepcionesio.u02excepciones.teoria.U06_Repaso;

import java.util.Scanner;

/**
 * Teoria: repaso final del subtema excepciones (UT5).
 *
 * OBJETIVO: repasar con un menu ({@code boolean continuar} mas {@code do-while} mas
 * {@code switch}) todo lo visto en U02 a U05: excepciones habituales, varios {@code catch},
 * {@code finally}, {@code throw} unchecked, {@code throws} checked con excepcion propia y
 * validacion de negocio en una clase.
 *
 * Cada opcion llama a un metodo con su truco de examen. Salir pone {@code continuar} a
 * {@code false}. Practica: ejercicios {@code E01} a {@code E14} de {@code ejercicios/}.
 *
 * Indice: {@link U01_Excepciones}. Anterior: {@link U05_ExcepcionesYPooDemo}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see U01_Excepciones
 * @see U05_ExcepcionesYPooDemo
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        boolean continuar;
        int opcion;

        continuar = true;
        do {
            System.out.println(""
                    + "\nOpciones del menu de repaso\n"
                    + "[1] - Excepciones habituales.\n"
                    + "[2] - Varios catch: de concreto a general.\n"
                    + "[3] - Finally: siempre se ejecuta.\n"
                    + "[4] - Throw unchecked (IllegalArgumentException).\n"
                    + "[5] - Throws checked con excepcion propia.\n"
                    + "[6] - Excepciones y POO (Cuenta).\n"
                    + "[0] - Salir.\n");
            System.out.print("Opcion: ");

            if (!teclado.hasNextInt()) {
                System.out.println("Escribe un numero de opcion.");
                teclado.next();
                opcion = -1;
            } else {
                opcion = teclado.nextInt();
            }

            switch (opcion) {
                case 1:
                    repasoExcepcionesHabituales();
                    break;
                case 2:
                    repasoVariosCatch();
                    break;
                case 3:
                    repasoFinally();
                    break;
                case 4:
                    repasoThrowUnchecked();
                    break;
                case 5:
                    repasoThrowsChecked();
                    break;
                case 6:
                    repasoExcepcionesYPoo();
                    break;
                case 0:
                    System.out.println("Listo. Suerte con las excepciones.");
                    continuar = false;
                    break;
                default:
                    System.out.println("Opcion no valida.");
                    break;
            }
        } while (continuar);
    }

    /**
     * U02: los cuatro tipos mas habituales.
     */
    public static void repasoExcepcionesHabituales() {
        String texto;
        int[] numeros;

        System.out.println("--- 1. Excepciones habituales ---");
        texto = null;
        numeros = new int[] {10, 20};

        try {
            Integer.parseInt("abc");
        } catch (NumberFormatException e) {
            System.out.println("parseInt(\"abc\") -> " + e.getClass().getSimpleName());
        }
        try {
            System.out.println(10 / 0);
        } catch (ArithmeticException e) {
            System.out.println("10 / 0 -> " + e.getClass().getSimpleName());
        }
        try {
            System.out.println(texto.length());
        } catch (NullPointerException e) {
            System.out.println("null.length() -> " + e.getClass().getSimpleName());
        }
        try {
            System.out.println(numeros[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("numeros[5] -> " + e.getClass().getSimpleName());
        }
        System.out.println("TRUCO: compila bien, falla al ejecutar (tiempo de ejecucion).");
    }

    /**
     * U03: el primer catch que coincide gana.
     */
    public static void repasoVariosCatch() {
        String[] entradas;
        int numero;
        int indice;

        System.out.println("--- 2. Varios catch ---");
        entradas = new String[] {"5", "0", "x"};
        for (indice = 0; indice < entradas.length; indice++) {
            try {
                numero = 100 / Integer.parseInt(entradas[indice]);
                System.out.println("100 / " + entradas[indice] + " = " + numero);
            } catch (NumberFormatException e) {
                System.out.println("\"" + entradas[indice] + "\" no es un numero.");
            } catch (ArithmeticException e) {
                System.out.println("\"" + entradas[indice] + "\" provoca division entre cero.");
            }
        }
        System.out.println("TRUCO: de lo mas concreto a lo mas general (Exception al final).");
    }

    /**
     * U03: finally se ejecuta con o sin error.
     */
    public static void repasoFinally() {
        System.out.println("--- 3. Finally ---");
        intentarDividir(10, 2);
        intentarDividir(10, 0);
        System.out.println("TRUCO: finally cierra recursos y mensajes de fin de operacion.");
    }

    private static void intentarDividir(int dividendo, int divisor) {
        System.out.println("Dividir " + dividendo + " entre " + divisor);
        try {
            System.out.println("Resultado: " + dividendo / divisor);
        } catch (ArithmeticException e) {
            System.out.println("Error: division entre cero.");
        } finally {
            System.out.println("finally: fin del intento.");
        }
    }

    /**
     * U04: throw con RuntimeException; no obliga a capturar.
     */
    public static void repasoThrowUnchecked() {
        System.out.println("--- 4. Throw unchecked ---");
        try {
            validarDescuento(150);
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
        System.out.println("TRUCO: throw lanza el objeto; throws solo avisa en la cabecera.");
    }

    private static void validarDescuento(int descuento) {
        if (descuento < 0 || descuento > 100) {
            throw new IllegalArgumentException("El descuento debe estar entre 0 y 100.");
        }
    }

    /**
     * U04: excepcion propia comprobada; el compilador obliga a gestionarla.
     */
    public static void repasoThrowsChecked() {
        System.out.println("--- 5. Throws checked ---");
        try {
            validarEdad(-3);
        } catch (EdadInvalidaException e) {
            System.out.println("Error: " + e.getMessage());
        }
        System.out.println("TRUCO: extends Exception = checked (try-catch o throws obligatorio).");
        System.out.println("TRUCO: extends RuntimeException = unchecked.");
    }

    private static void validarEdad(int edad) throws EdadInvalidaException {
        if (edad < 0 || edad > 120) {
            throw new EdadInvalidaException("Edad fuera de rango (0-120).");
        }
    }

    /**
     * U05: la regla de negocio vive en la clase; main solo orquesta.
     */
    public static void repasoExcepcionesYPoo() {
        Cuenta cuenta;

        System.out.println("--- 6. Excepciones y POO ---");
        cuenta = new Cuenta(100);
        try {
            cuenta.retirar(40);
            System.out.println("Saldo tras retirar 40: " + cuenta.getSaldo());
            cuenta.retirar(200);
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            System.out.println("finally: operacion cerrada. Saldo: " + cuenta.getSaldo());
        }
        System.out.println("TRUCO: el atributo es private; solo retirar() lo cambia.");
    }

    /** Excepcion propia comprobada. */
    static class EdadInvalidaException extends Exception {

        public EdadInvalidaException(String mensaje) {
            super(mensaje);
        }
    }

    /** Cuenta minima con saldo encapsulado. */
    static class Cuenta {
        private double saldo;

        Cuenta(double saldoInicial) {
            this.saldo = saldoInicial;
        }

        public double getSaldo() {
            return saldo;
        }

        public void retirar(double importe) {
            if (importe <= 0) {
                throw new IllegalArgumentException("El importe debe ser positivo.");
            }
            if (importe > saldo) {
                throw new IllegalArgumentException("Saldo insuficiente.");
            }
            saldo -= importe;
        }
    }
}
