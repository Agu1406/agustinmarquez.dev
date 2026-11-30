package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Crea una clase CuentaBanco con un saldo y un metodo synchronized ingresar. Cuatro
 * hilos ingresan 1000 veces 1 euro cada uno. El saldo final debe ser 4000.
 *
 * SOLUCIÓN: El metodo ingresar es synchronized, asi solo un hilo modifica el saldo a la vez. Se
 * guardan los hilos en un array y se espera a todos con join.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_SynchronizedCuenta_Resuelto {

    static class CuentaBanco {
        private int saldo;

        synchronized void ingresar(int cantidad) {
            saldo += cantidad;
        }

        int getSaldo() {
            return saldo;
        }
    }

    public static void main(String[] args) throws InterruptedException {
        CuentaBanco cuenta;
        Thread[] hilos;
        int indice;

        cuenta = new CuentaBanco();
        hilos = new Thread[4];

        for (indice = 0; indice < hilos.length; indice++) {
            hilos[indice] = new Thread(() -> {
                int paso;

                for (paso = 0; paso < 1000; paso++) {
                    cuenta.ingresar(1);
                }
            });
            hilos[indice].start();
        }
        for (indice = 0; indice < hilos.length; indice++) {
            hilos[indice].join();
        }

        System.out.println("Saldo final: " + cuenta.getSaldo());
    }
}
