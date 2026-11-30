package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.pendientes;

/**
 * OBJETIVO: Usa un atributo privado {@code saldo} con getter y setter en la clase
 * {@code Cuenta}. El setter solo debe aceptar valores mayores o iguales que 0. Llama a
 * {@code setSaldo} con un valor válido y otro inválido y muestra el saldo final.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E21_EncapsulamientoCuenta_Pendiente {

    static class Cuenta {
        private double saldo;

        public double getSaldo() {
            return saldo;
        }

        public void setSaldo(double saldo) {
            // TODO: solo aceptar valores >= 0.
        }
    }

    public static void main(String[] args) {
        // TODO 1: crear una Cuenta.
        // TODO 2: llamar a setSaldo con un valor valido y otro invalido.
        // TODO 3: mostrar el saldo final con getSaldo().
    }
}
