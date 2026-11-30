package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Variable static compartida incrementada por dos hilos con cerrojo.
 *
 * SOLUCIÓN: Cerrojo comun protege el contador.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E08_ContadorCompartido_Resuelto {
    static int valor = 0;
    static final Object CERROJO = new Object();

    public static void main(String[] args) throws InterruptedException {
        Runnable sumar;
        Thread t1;
        Thread t2;

        sumar = () -> {
            int paso;
            for (paso = 0; paso < 500; paso++) {
                synchronized (CERROJO) {
                    valor++;
                }
            }
        };
        t1 = new Thread(sumar);
        t2 = new Thread(sumar);
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        System.out.println("Valor: " + valor);
    }
}
