package ev3.ut6_pooavanzadaestructuras.u04interfaces.ejercicios.resueltos;

/**
 * OBJETIVO: Interfaz Volador con volar(); Pajaro y Avion.
 *
 * SOLUCIÓN: Contrato volar distinto por implementacion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E06_VolableDemo_Resuelto {
    interface Volador { void volar(); }
    static class Pajaro implements Volador {
        public void volar() { System.out.println("Aleteo"); }
    }
    static class Avion implements Volador {
        public void volar() { System.out.println("Reactor"); }
    }
    public static void main(String[] args) {
        Volador[] cosas = { new Pajaro(), new Avion() };
        int indice;
        for (indice = 0; indice < cosas.length; indice++) {
            cosas[indice].volar();
        }
    }
}
