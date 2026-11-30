package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Boton} con {@code pulsaciones} (de instancia) y
 * {@code pulsacionesTotales} (static). El método {@code pulsar} suma a ambos. Pulsa el
 * primer botón dos veces y el segundo una vez y muestra los tres valores.
 *
 * SOLUCIÓN: El atributo de instancia cuenta por botón y el estático cuenta entre todos.
 * Salen 2 y 1 por botón y 3 en total.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E35_StaticVsInstancia_Resuelto {

    static class Boton {
        int pulsaciones;
        static int pulsacionesTotales;

        void pulsar() {
            pulsaciones++;
            pulsacionesTotales++;
        }
    }

    public static void main(String[] args) {
        Boton boton1 = new Boton();
        Boton boton2 = new Boton();

        boton1.pulsar();
        boton1.pulsar();
        boton2.pulsar();

        System.out.println("Boton 1: " + boton1.pulsaciones);
        System.out.println("Boton 2: " + boton2.pulsaciones);
        System.out.println("Total: " + Boton.pulsacionesTotales);
    }
}
