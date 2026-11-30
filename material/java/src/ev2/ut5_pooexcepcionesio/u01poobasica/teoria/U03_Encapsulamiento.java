package ev2.ut5_pooexcepcionesio.u01poobasica.teoria;

/**
 * Encapsular es ocultar los atributos con {@code private} y dejar que el resto del
 * programa los use solo a través de métodos públicos. Los getters leen el valor y los
 * setters lo modifican, y ahí es donde se valida que el dato tenga sentido.
 *
 * {@code private} solo es visible dentro de la propia clase. Los getters y setters
 * públicos son la puerta controlada hacia fuera.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, de E21 a E30.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_Encapsulamiento {

    static class Cuenta {
        private String titular;
        private double saldo;

        Cuenta(String titular, double saldo) {
            this.titular = titular;
            this.saldo = saldo;
        }

        public String getTitular() {
            return titular;
        }

        public double getSaldo() {
            return saldo;
        }

        public void setSaldo(double saldo) {
            if (saldo >= 0) {
                this.saldo = saldo;
            }
        }
    }

    public static void main(String[] args) {
        Cuenta cuenta1 = new Cuenta("Daniel", 123456.99);
        Cuenta cuenta2 = new Cuenta("Agustin", 2000.56);
        Cuenta cuenta3 = new Cuenta("Demo", 0);

        /*
         * No se puede: cuenta1.titular = "...";  (private)
         * Solo getters (y setters cuando existan).
         */
        imprimirDatosCuenta(cuenta1);
        imprimirDatosCuenta(cuenta2);

        cuenta3.setSaldo(100);
        cuenta3.setSaldo(-50);
        System.out.println("Saldo tras setSaldo(-50) rechazado: " + cuenta3.getSaldo());
    }

    public static void imprimirDatosCuenta(Cuenta cuenta) {
        System.out.println(
                "¡Datos de la cuenta!\n"
                        + "- Titular: " + cuenta.getTitular() + ".\n"
                        + "- Saldo: " + cuenta.getSaldo() + ".\n");
    }
}
