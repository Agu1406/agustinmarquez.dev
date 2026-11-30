package ev3.ut6_pooavanzadaestructuras.u04interfaces.ejercicios.resueltos;

/**
 * OBJETIVO: Runnable con lambda que imprime mensaje; ejecuta en Thread.
 *
 * SOLUCIÓN: Interfaz funcional de un solo metodo abstracto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E05_FuncionalRunnable_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread hilo;

        tarea = () -> System.out.println("Hilo con lambda");
        hilo = new Thread(tarea);
        hilo.start();
        hilo.join();
    }
}
