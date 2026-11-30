package ev3.ut6_pooavanzadaestructuras.u03abstraccion.ejercicios.pendientes;

/**
 * OBJETIVO: Cuenta abstracta frente a interfaz Transferible con transferir; clase lo implementa.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E07_VsInterfaz_Pendiente {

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

    interface Transferible {
        void transferir(double cantidad);
    }
    // TODO: CuentaCorriente implements Transferible
    public static void main(String[] args) {
    }
}
