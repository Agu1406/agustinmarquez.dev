package ev2.ut5_pooexcepcionesio.u04guieventosbasico.ejercicios.resueltos;

/**
 * OBJETIVO: Sujeto observable que notifica a varios observadores.
 *
 * SOLUCION: Lista de Runnable como observadores.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E06_ListaObservadores_Resuelto {
    static class Termometro {
        private final java.util.List<Runnable> observadores = new java.util.ArrayList<>();

        void agregarObservador(Runnable observador) {
            observadores.add(observador);
        }

        void setTemperatura(int grados) {
            Runnable obs;
            System.out.println("Temperatura: " + grados);
            for (Runnable elemento : observadores) {
                obs = elemento;
                obs.run();
            }
        }
    }
    public static void main(String[] args) {
        Termometro termometro;
        termometro = new Termometro();
        termometro.agregarObservador(() -> System.out.println("Observador A: aviso"));
        termometro.agregarObservador(() -> System.out.println("Observador B: aviso"));
        termometro.setTemperatura(38);
    }
}
