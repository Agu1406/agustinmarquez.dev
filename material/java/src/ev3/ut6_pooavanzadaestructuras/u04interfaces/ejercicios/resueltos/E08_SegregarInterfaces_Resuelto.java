package ev3.ut6_pooavanzadaestructuras.u04interfaces.ejercicios.resueltos;

/**
 * OBJETIVO: Imprimible y Escaneable en vez de una gigante.
 *
 * SOLUCIÓN: Interfaces pequenas (ISP).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E08_SegregarInterfaces_Resuelto {
    interface Imprimible { void imprimir(); }
    interface Escaneable { void escanear(); }
    static class Multifuncion implements Imprimible, Escaneable {
        public void imprimir() { System.out.println("Imprimiendo"); }
        public void escanear() { System.out.println("Escaneando"); }
    }
    public static void main(String[] args) {
        Multifuncion mf = new Multifuncion();
        mf.imprimir();
        mf.escanear();
    }
}
