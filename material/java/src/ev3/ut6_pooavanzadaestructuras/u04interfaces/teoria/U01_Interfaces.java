package ev3.ut6_pooavanzadaestructuras.u04interfaces.teoria;

/**
 * OBJETIVO: Interfaz y varias implementaciones polimorficas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Interfaces {
    interface Sonido { void emitir(); }
    static class Campana implements Sonido {
        public void emitir() { System.out.println("ding"); }
    }
    static class Alarma implements Sonido {
        public void emitir() { System.out.println("beep"); }
    }
    public static void main(String[] args) {
        Sonido[] cosas = { new Campana(), new Alarma() };
        int indice;
        for (indice = 0; indice < cosas.length; indice++) {
            cosas[indice].emitir();
        }
    }
}
