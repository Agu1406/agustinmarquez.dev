package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Interruptor} con {@code encendido} privado (boolean). El
 * getter de un booleano se llama {@code isEncendido}. Añade {@code pulsar} que invierte
 * el estado y púlsalo tres veces mostrando el estado cada vez.
 *
 * SOLUCIÓN: Por convención los getters de booleanos empiezan por {@code is}.
 * {@code pulsar} invierte el atributo privado. Los estados mostrados son true, false y
 * true.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E26_BooleanoIs_Resuelto {

    static class Interruptor {
        private boolean encendido;

        public boolean isEncendido() {
            return encendido;
        }

        public void pulsar() {
            encendido = !encendido;
        }
    }

    public static void main(String[] args) {
        Interruptor interruptor = new Interruptor();

        interruptor.pulsar();
        System.out.println("Pulsacion 1: " + interruptor.isEncendido());
        interruptor.pulsar();
        System.out.println("Pulsacion 2: " + interruptor.isEncendido());
        interruptor.pulsar();
        System.out.println("Pulsacion 3: " + interruptor.isEncendido());
    }
}
