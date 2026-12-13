package ev2.ut5_pooexcepcionesio.u05repaso.teoria;

import java.util.ArrayList;
import java.util.Scanner;

/**
 * Teoria: repaso de POO basica y excepciones de la UT5.
 *
 * Objetivo: unir en un solo programa clases, encapsulacion, static, herencia,
 * polimorfismo y excepciones propias con try, catch y finally.
 *
 * Resumen:
 *   - Encapsulacion: atributos {@code private} y acceso mediante metodos.
 *   - {@code static}: pertenece a la clase (contadores compartidos).
 *   - Herencia: {@code extends}, {@code super} y {@code @Override}.
 *   - Polimorfismo: una lista del tipo padre guarda objetos de las subclases.
 *   - {@code try / catch / finally}: captura de errores; {@code finally} se ejecuta siempre.
 *   - Excepcion propia: clase que hereda de {@code Exception}, lanzada con {@code throw}.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E01 al E10.
 * Sigue en {@link U02_RepasoFicherosIO}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_RepasoPooYExcepciones {

    static class SaldoInsuficienteException extends Exception {
        public SaldoInsuficienteException(String mensaje) {
            super(mensaje);
        }
    }

    static class Cuenta {
        private static int totalCuentas = 0;
        private final String titular;
        private double saldo;

        public Cuenta(String titular, double saldo) {
            this.titular = titular;
            this.saldo = saldo;
            totalCuentas++;
        }

        public static int getTotalCuentas() {
            return totalCuentas;
        }

        public void ingresar(double cantidad) {
            if (cantidad > 0) {
                saldo += cantidad;
            }
        }

        public void retirar(double cantidad) throws SaldoInsuficienteException {
            if (cantidad > saldo) {
                throw new SaldoInsuficienteException("Faltan " + (cantidad - saldo) + " euros");
            }
            saldo -= cantidad;
        }

        public String describir() {
            return "Cuenta de " + titular + " con " + saldo + " euros";
        }
    }

    static class CuentaJoven extends Cuenta {
        public CuentaJoven(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        public String describir() {
            return "Cuenta joven. " + super.describir();
        }
    }

    private static void demoPooYPolimorfismo() {
        ArrayList<Cuenta> cuentas = new ArrayList<>();

        System.out.println("\nClases, herencia y polimorfismo");
        cuentas.add(new Cuenta("Ana", 200));
        cuentas.add(new CuentaJoven("Luis", 50));

        for (Cuenta cuenta : cuentas) {
            System.out.println(cuenta.describir());
        }
        System.out.println("Cuentas creadas (static): " + Cuenta.getTotalCuentas());
    }

    private static void demoExcepcionPropia(Scanner teclado) {
        Cuenta cuenta = new Cuenta("Marta", 100);
        double retirada;

        System.out.println("\nExcepcion propia y try/catch/finally");
        System.out.print("Cuanto quieres retirar de 100 euros?: ");
        try {
            retirada = Double.parseDouble(teclado.nextLine());
            cuenta.retirar(retirada);
            System.out.println("Retirada correcta");
        } catch (SaldoInsuficienteException error) {
            System.out.println("Rechazada: " + error.getMessage());
        } catch (NumberFormatException error) {
            System.out.println("Eso no es un numero");
        } finally {
            System.out.println(cuenta.describir());
        }
    }

    private static void demoExcepcionesDelSistema() {
        int[] datos;
        String texto;
        datos = {10, 20, 30};
        texto = "abc";
        int resultado;

        System.out.println("\nExcepciones del sistema");
        try {
            resultado = datos[3];
            System.out.println(resultado);
        } catch (ArrayIndexOutOfBoundsException error) {
            System.out.println("Indice fuera de rango: " + error.getMessage());
        }

        try {
            resultado = Integer.parseInt(texto);
            System.out.println(resultado);
        } catch (NumberFormatException error) {
            System.out.println("No es un entero: " + texto);
        }

        try {
            resultado = datos[0] / (datos[1] - 20);
            System.out.println(resultado);
        } catch (ArithmeticException error) {
            System.out.println("Division entre cero");
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        demoPooYPolimorfismo();
        demoExcepcionPropia(teclado);
        demoExcepcionesDelSistema();
    }
}
