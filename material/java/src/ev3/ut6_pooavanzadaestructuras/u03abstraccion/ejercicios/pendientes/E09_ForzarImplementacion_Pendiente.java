package ev3.ut6_pooavanzadaestructuras.u03abstraccion.ejercicios.pendientes;

/**
 * OBJETIVO: Nueva subclase debe implementar retirar o no compila (comentario en pendiente).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E09_ForzarImplementacion_Pendiente {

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
        // TODO: constructor y retirar
    }
    public static void main(String[] args) {
        // TODO
    }
}
