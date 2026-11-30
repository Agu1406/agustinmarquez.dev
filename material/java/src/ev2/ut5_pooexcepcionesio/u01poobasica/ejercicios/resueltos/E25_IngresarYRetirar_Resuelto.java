package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Cuenta} con {@code saldo} privado y los métodos
 * {@code ingresar(double)} y {@code retirar(double)}. No se admiten cantidades negativas
 * ni retirar más de lo que hay; {@code retirar} devuelve {@code true} si se realizó.
 * Ingresa 100, retira 30 e intenta retirar 500.
 *
 * SOLUCIÓN: Los métodos son la única vía de cambiar el saldo y cada uno valida.
 * {@code retirar} devuelve un booleano para avisar de si funcionó. El saldo final es 70.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E25_IngresarYRetirar_Resuelto {

    static class Cuenta {
        private double saldo;

        public double getSaldo() {
            return saldo;
        }

        public void ingresar(double cantidad) {
            if (cantidad > 0) {
                saldo += cantidad;
            }
        }

        public boolean retirar(double cantidad) {
            if (cantidad > 0 && cantidad <= saldo) {
                saldo -= cantidad;
                return true;
            }
            return false;
        }
    }

    public static void main(String[] args) {
        Cuenta cuenta = new Cuenta();
        boolean primeraRetirada;
        boolean segundaRetirada;

        cuenta.ingresar(100);
        primeraRetirada = cuenta.retirar(30);
        segundaRetirada = cuenta.retirar(500);

        System.out.println("Retirar 30: " + primeraRetirada);
        System.out.println("Retirar 500: " + segundaRetirada);
        System.out.println("Saldo final: " + cuenta.getSaldo());
    }
}
