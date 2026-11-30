package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Cuenta atras con Thread.sleep.
 *
 * SOLUCIÓN: bucle con sleep 200ms.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_SleepCuentaAtras_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        int contador = 3;
        while (contador >= 1) {
            System.out.println(contador);
            Thread.sleep(200);
            contador--;
        }
        System.out.println("ya");
    }
}
