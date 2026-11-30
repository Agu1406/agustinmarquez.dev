package ev3.ut6_pooavanzadaestructuras.u03abstraccion.ejercicios.resueltos;

/**
 * OBJETIVO: Anade depositar concreto en Cuenta y usalo antes de retirar.
 *
 * SOLUCIÓN: Metodo concreto heredado se reutiliza sin reescribir.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E03_MetodoConcreto_Resuelto {

    abstract static class Cuenta {
        protected String titular;
        protected double saldo;

        Cuenta(String titular, double saldoInicial) {
            this.titular = titular;
            this.saldo = saldoInicial;
        }

        abstract void retirar(double cantidad);

        void mostrar() {
            System.out.println(titular + " saldo " + saldo);
        }
    }

    static class CuentaCorriente extends Cuenta {
        CuentaCorriente(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 0 && cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    static class CuentaAhorro extends Cuenta {
        CuentaAhorro(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 50) {
                System.out.println("Maximo 50 por operacion");
                return;
            }
            if (cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    public static void main(String[] args) {
        Cuenta corriente;
        Cuenta ahorro;

        corriente = new CuentaCorriente("Luis", 200);
        ahorro = new CuentaAhorro("Marta", 100);
        corriente.retirar(50);
        ahorro.retirar(60);
        corriente.mostrar();
        ahorro.mostrar();
    }
}
