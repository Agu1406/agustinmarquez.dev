package ev3.ut6_pooavanzadaestructuras.u03abstraccion.ejercicios.resueltos;

/**
 * OBJETIVO: Cuenta abstracta frente a interfaz Transferible con transferir; clase lo implementa.
 *
 * SOLUCIÓN: Abstracta puede tener estado; interfaz contrato.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E07_VsInterfaz_Resuelto {

    interface Transferible {
        void transferir(double cantidad);
    }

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

    static class CuentaCorriente extends Cuenta implements Transferible {
        CuentaCorriente(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad <= saldo) {
                saldo -= cantidad;
            }
        }

        @Override
        public void transferir(double cantidad) {
            retirar(cantidad);
            System.out.println("Transferido " + cantidad);
        }
    }

    public static void main(String[] args) {
        Transferible cuenta;

        cuenta = new CuentaCorriente("Ana", 100);
        cuenta.transferir(30);
        ((CuentaCorriente) cuenta).mostrar();
    }
}
