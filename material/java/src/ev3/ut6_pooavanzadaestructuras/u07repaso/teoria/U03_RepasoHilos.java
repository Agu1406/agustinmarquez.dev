package ev3.ut6_pooavanzadaestructuras.u07repaso.teoria;

/**
 * Teoria: repaso de hilos y sincronizacion (UT6).
 *
 * Receta minima para un programa con hilos: definir la tarea (Runnable), crear los Thread,
 * lanzar con start, esperar con join y proteger todo dato compartido con synchronized o con una
 * clase atomica. Ejemplo: dos hilos acumulan en una cuenta compartida y el principal comprueba el
 * total.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_RepasoHilos {

    static class Cuenta {
        private int saldo;

        synchronized void ingresar(int cantidad) {
            saldo += cantidad;
        }

        synchronized int getSaldo() {
            return saldo;
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Cuenta cuenta;
        Runnable tarea;
        Thread hiloUno;
        Thread hiloDos;

        cuenta = new Cuenta();
        tarea = () -> {
            int paso;

            for (paso = 0; paso < 500; paso++) {
                cuenta.ingresar(2);
            }
        };

        hiloUno = new Thread(tarea, "Hilo-1");
        hiloDos = new Thread(tarea, "Hilo-2");
        hiloUno.start();
        hiloDos.start();
        hiloUno.join();
        hiloDos.join();

        System.out.println("Saldo esperado: 2000");
        System.out.println("Saldo obtenido: " + cuenta.getSaldo());
    }
}
