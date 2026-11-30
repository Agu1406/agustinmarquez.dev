package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Crea ServicioCuentas con saldo, ingresar y retirar. Ingresar y retirar deben rechazar importes menores o iguales que cero, y retirar tambien debe rechazar si no hay saldo. Usa IllegalArgumentException e IllegalStateException y captura los errores en main.
 *
 * SOLUCIÓN: Las reglas viven en el servicio, no en main. Un importe invalido lanza IllegalArgumentException; retirar mas de lo disponible lanza IllegalStateException. main prueba tres casos y captura los dos tipos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_ReglasDeNegocio_Resuelto {
    static class ServicioCuentas {
        private double saldo;

        void ingresar(double importe) {
            if (importe <= 0) {
                throw new IllegalArgumentException("El importe debe ser mayor que cero");
            }
            saldo += importe;
        }

        void retirar(double importe) {
            if (importe <= 0) {
                throw new IllegalArgumentException("El importe debe ser mayor que cero");
            }
            if (importe > saldo) {
                throw new IllegalStateException("Saldo insuficiente: hay " + saldo);
            }
            saldo -= importe;
        }

        double getSaldo() {
            return saldo;
        }
    }

    public static void main(String[] args) {
        ServicioCuentas servicio;

        servicio = new ServicioCuentas();

        servicio.ingresar(100);
        System.out.println("Saldo tras ingresar: " + servicio.getSaldo());

        try {
            servicio.ingresar(-5);
        } catch (IllegalArgumentException ex) {
            System.out.println("Rechazado: " + ex.getMessage());
        }

        try {
            servicio.retirar(500);
        } catch (IllegalStateException ex) {
            System.out.println("Rechazado: " + ex.getMessage());
        }

        System.out.println("Saldo final: " + servicio.getSaldo());
    }
}
