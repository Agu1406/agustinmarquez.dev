package ev2.ut5_pooexcepcionesio.u05repaso.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO:Crea una excepcion propia SaldoInsuficienteException (hereda de Exception) y una
 * clase Monedero cuyo metodo retirar la lance si la cantidad supera el saldo. Lee por teclado
 * el saldo y una retirada, y captura la excepcion en main.
 *
 * SOLUCIÓN:El metodo declara throws SaldoInsuficienteException y la lanza con throw new cuando
 * falta saldo. main llama a retirar dentro de try y muestra el mensaje de la excepcion en el
 * catch.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_ExcepcionPropiaSaldo_Resuelto {
    static class SaldoInsuficienteException extends Exception {
        public SaldoInsuficienteException(String mensaje) {
            super(mensaje);
        }
    }

    static class Monedero {
        private double saldo;

        public Monedero(double saldo) {
            this.saldo = saldo;
        }

        public void retirar(double cantidad) throws SaldoInsuficienteException {
            if (cantidad > saldo) {
                throw new SaldoInsuficienteException("Faltan " + (cantidad - saldo) + " euros");
            }
            saldo -= cantidad;
        }

        public double getSaldo() {
            return saldo;
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Monedero monedero;
        double saldoInicial;
        double retirada;

        System.out.print("Saldo inicial: ");
        saldoInicial = Double.parseDouble(teclado.nextLine());
        System.out.print("Cantidad a retirar: ");
        retirada = Double.parseDouble(teclado.nextLine());
        monedero = new Monedero(saldoInicial);

        try {
            monedero.retirar(retirada);
            System.out.println("Retirada correcta. Saldo: " + monedero.getSaldo());
        } catch (SaldoInsuficienteException error) {
            System.out.println("Operacion rechazada: " + error.getMessage());
        }
    }
}
