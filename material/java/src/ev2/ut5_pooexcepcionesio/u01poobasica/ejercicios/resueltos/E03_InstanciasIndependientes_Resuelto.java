package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Comprueba que dos instancias de {@code ContadorSimple} mantienen estado
 * independiente. Incrementa solo el primero dos veces y muestra el valor de ambos
 * contadores.
 *
 * SOLUCIÓN: El método {@code incrementar} actúa sobre el objeto que lo llama. El primer
 * contador queda en 2 y el segundo sigue en 0 porque cada objeto guarda su propio
 * {@code valor}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_InstanciasIndependientes_Resuelto {

    static class ContadorSimple {
        int valor;

        void incrementar() {
            valor++;
        }
    }

    public static void main(String[] args) {
        ContadorSimple contador1 = new ContadorSimple();
        ContadorSimple contador2 = new ContadorSimple();

        contador1.incrementar();
        contador1.incrementar();

        System.out.println("Contador 1: " + contador1.valor);
        System.out.println("Contador 2: " + contador2.valor);
    }
}
