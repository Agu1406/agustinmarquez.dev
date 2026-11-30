package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la excepcion comprobada SaldoInsuficienteException. En una clase Cuenta,
 * retirar debe lanzarla si no hay saldo. Prueba dos retiradas con try, catch y finally.
 *
 * SOLUCIÓN: La excepcion extiende Exception con un mensaje. retirar declara throws y la lanza
 * con throw new. En main el catch muestra el mensaje y el finally escribe el saldo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_ExcepcionSaldoInsuficiente_Resuelto {

    static class SaldoInsuficienteException extends Exception {
        SaldoInsuficienteException(String mensaje) {
            super(mensaje);
        }
    }

    static class Cuenta {
        private double saldo;

        Cuenta(double saldo) {
            this.saldo = saldo;
        }

        void retirar(double cantidad) throws SaldoInsuficienteException {
            if (cantidad > saldo) {
                throw new SaldoInsuficienteException("Saldo " + saldo + " insuficiente para retirar " + cantidad);
            }
            saldo -= cantidad;
        }

        double getSaldo() {
            return saldo;
        }
    }

    public static void main(String[] args) {
        Cuenta cuenta;

        cuenta = new Cuenta(100);

        try {
            cuenta.retirar(40);
            System.out.println("Retirada de 40 correcta");
            cuenta.retirar(100);
            System.out.println("Esta linea no se alcanza");
        } catch (SaldoInsuficienteException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            System.out.println("Saldo final: " + cuenta.getSaldo());
        }
    }
}
