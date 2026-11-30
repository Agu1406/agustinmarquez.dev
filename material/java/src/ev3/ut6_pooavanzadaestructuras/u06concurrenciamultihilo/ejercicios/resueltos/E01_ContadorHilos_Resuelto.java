package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Dos hilos incrementan 1000 veces un contador compartido. Protege el incremento para
 * que el resultado final sea siempre 2000 y muestralo tras esperar a ambos hilos.
 *
 * SOLUCIÓN: Un Runnable incrementa dentro de synchronized sobre un objeto cerrojo. Se lanzan
 * dos hilos con start y se espera con join antes de imprimir.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_ContadorHilos_Resuelto {

    private static int contador = 0;
    private static final Object CERROJO = new Object();

    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread hiloUno;
        Thread hiloDos;

        tarea = () -> {
            int paso;

            for (paso = 0; paso < 1000; paso++) {
                synchronized (CERROJO) {
                    contador++;
                }
            }
        };

        hiloUno = new Thread(tarea);
        hiloDos = new Thread(tarea);
        hiloUno.start();
        hiloDos.start();
        hiloUno.join();
        hiloDos.join();

        System.out.println("Contador final: " + contador);
    }
}
