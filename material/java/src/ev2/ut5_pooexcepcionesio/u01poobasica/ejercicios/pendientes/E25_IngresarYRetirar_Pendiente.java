package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.pendientes;

/**
 * OBJETIVO: Crea la clase {@code Cuenta} con {@code saldo} privado y los métodos
 * {@code ingresar(double)} y {@code retirar(double)}. No se admiten cantidades negativas
 * ni retirar más de lo que hay; {@code retirar} devuelve {@code true} si se realizó.
 * Ingresa 100, retira 30 e intenta retirar 500.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E25_IngresarYRetirar_Pendiente {

    static class Cuenta {
        private double saldo;

        public double getSaldo() {
            return saldo;
        }

        public void ingresar(double cantidad) {
            // TODO: sumar solo si cantidad > 0.
        }

        public boolean retirar(double cantidad) {
            // TODO: restar solo si cantidad > 0 y cantidad <= saldo.
            return false;
        }
    }

    public static void main(String[] args) {
        // TODO 1: crear una Cuenta.
        // TODO 2: ingresar 100, retirar 30 e intentar retirar 500.
        // TODO 3: mostrar si cada retirada se hizo y el saldo final.
    }
}
