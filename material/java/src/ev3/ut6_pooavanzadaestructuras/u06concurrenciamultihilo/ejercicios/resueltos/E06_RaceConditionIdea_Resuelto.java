package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Dos hilos incrementan sin sincronizar; muestra contador impredecible.
 *
 * SOLUCIÓN: Condicion de carrera sin cerrojo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E06_RaceConditionIdea_Resuelto {
    static int contador = 0;

    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread a;
        Thread b;
        int paso;

        tarea = () -> {
            int pasoLocal;
            for (pasoLocal = 0; pasoLocal < 1000; pasoLocal++) {
                contador++;
            }
        };
        a = new Thread(tarea);
        b = new Thread(tarea);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("Contador (puede variar): " + contador);
    }
}
