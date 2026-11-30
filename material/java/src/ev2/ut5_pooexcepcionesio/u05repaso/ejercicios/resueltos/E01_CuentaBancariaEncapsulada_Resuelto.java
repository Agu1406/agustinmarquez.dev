package ev2.ut5_pooexcepcionesio.u05repaso.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO:Crea una clase CuentaBancaria con titular y saldo privados, constructor, getters y
 * los metodos ingresar(double) y retirar(double) (este devuelve false si no hay saldo). Lee por
 * teclado titular, saldo inicial, un ingreso y una retirada, y muestra el saldo final.
 *
 * SOLUCIÓN:Los campos son privados y solo se modifican desde ingresar y retirar, que validan la
 * cantidad. retirar devuelve un boolean para que main sepa si la operacion se hizo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_CuentaBancariaEncapsulada_Resuelto {
    static class CuentaBancaria {
        private final String titular;
        private double saldo;

        public CuentaBancaria(String titular, double saldo) {
            this.titular = titular;
            this.saldo = saldo;
        }

        public void ingresar(double cantidad) {
            if (cantidad > 0) {
                saldo += cantidad;
            }
        }

        public boolean retirar(double cantidad) {
            boolean hecho = false;

            if (cantidad > 0 && cantidad <= saldo) {
                saldo -= cantidad;
                hecho = true;
            }
            return hecho;
        }

        public String getTitular() {
            return titular;
        }

        public double getSaldo() {
            return saldo;
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        CuentaBancaria cuenta;
        String titular;
        double saldoInicial;
        double ingreso;
        double retirada;
        boolean retirado;

        System.out.print("Titular: ");
        titular = teclado.nextLine();
        System.out.print("Saldo inicial: ");
        saldoInicial = Double.parseDouble(teclado.nextLine());
        System.out.print("Ingreso: ");
        ingreso = Double.parseDouble(teclado.nextLine());
        System.out.print("Retirada: ");
        retirada = Double.parseDouble(teclado.nextLine());

        cuenta = new CuentaBancaria(titular, saldoInicial);
        cuenta.ingresar(ingreso);
        retirado = cuenta.retirar(retirada);

        System.out.println(retirado ? "Retirada realizada" : "Saldo insuficiente");
        System.out.println(cuenta.getTitular() + " tiene " + cuenta.getSaldo() + " euros");
    }
}
