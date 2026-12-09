package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.teoria;

/**
 * Teoria: tareas con Runnable y expresiones lambda.
 *
 * Runnable separa la tarea (que hacer) del hilo (quien lo ejecuta). Es la opcion preferida
 * porque la clase puede heredar de otra. Como Runnable tiene un solo metodo, tambien se puede
 * escribir como lambda. Ejemplo: una clase Runnable con parametros y una tarea lambda.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_Runnable {

    static class TablaMultiplicar implements Runnable {
        private final int numero;

        TablaMultiplicar(int numero) {
            this.numero = numero;
        }

        @Override
        public void run() {
            int factor;

            for (factor = 1; factor <= 3; factor++) {
                System.out.println(Thread.currentThread().getName() + ": " + numero + " x " + factor + " = " + (numero * factor));
            }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Thread hiloTabla;
        Thread hiloLambda;
        Runnable tareaLambda;

        hiloTabla = new Thread(new TablaMultiplicar(7), "Tabla-7");
        tareaLambda = () -> System.out.println(Thread.currentThread().getName() + ": tarea escrita como lambda");
        hiloLambda = new Thread(tareaLambda, "Lambda");

        hiloTabla.start();
        hiloLambda.start();
        hiloTabla.join();
        hiloLambda.join();
    }
}
