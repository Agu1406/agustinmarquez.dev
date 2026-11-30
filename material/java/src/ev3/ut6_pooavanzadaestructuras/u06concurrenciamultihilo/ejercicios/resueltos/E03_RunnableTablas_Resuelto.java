package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Implementa Runnable en una clase TablaMultiplicar que muestre la tabla de un numero
 * del 1 al 5. Lanza dos hilos, uno para la tabla del 2 y otro para la del 5.
 *
 * SOLUCIÓN: La clase implementa run con un for de factor 1 a 5 y se pasa a new Thread junto con
 * un nombre. Ambos hilos se esperan con join.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_RunnableTablas_Resuelto {

    static class TablaMultiplicar implements Runnable {
        private final int numero;

        TablaMultiplicar(int numero) {
            this.numero = numero;
        }

        @Override
        public void run() {
            int factor;

            for (factor = 1; factor <= 5; factor++) {
                System.out.println(Thread.currentThread().getName() + ": " + numero + " x " + factor + " = " + (numero * factor));
            }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Thread hiloDos;
        Thread hiloCinco;

        hiloDos = new Thread(new TablaMultiplicar(2), "Tabla-2");
        hiloCinco = new Thread(new TablaMultiplicar(5), "Tabla-5");
        hiloDos.start();
        hiloCinco.start();
        hiloDos.join();
        hiloCinco.join();
    }
}
