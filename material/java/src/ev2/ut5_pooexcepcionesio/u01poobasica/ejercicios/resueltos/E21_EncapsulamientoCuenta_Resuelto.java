package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Usa un atributo privado {@code saldo} con getter y setter en la clase
 * {@code Cuenta}. El setter solo debe aceptar valores mayores o iguales que 0. Llama a
 * {@code setSaldo} con un valor válido y otro inválido y muestra el saldo final.
 *
 * SOLUCIÓN: Con {@code private} nadie toca el saldo desde fuera. El setter valida antes
 * de asignar y rechaza el negativo, así que el saldo final es el último valor válido.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E21_EncapsulamientoCuenta_Resuelto {

    static class Cuenta {
        private double saldo;

        public double getSaldo() {
            return saldo;
        }

        public void setSaldo(double saldo) {
            if (saldo >= 0) {
                this.saldo = saldo;
            } else {
                System.out.println("No se admiten saldos negativos.");
            }
        }
    }

    public static void main(String[] args) {
        Cuenta cuenta = new Cuenta();

        cuenta.setSaldo(150.50);
        cuenta.setSaldo(-30);

        System.out.println("Saldo final: " + cuenta.getSaldo());
    }
}
