package ev3.ut6_pooavanzadaestructuras.u04interfaces.ejercicios.resueltos;

/**
 * OBJETIVO: Objeto concreto guardado como Interfaz y cast de vuelta.
 *
 * SOLUCIÓN: Referencia de interfaz polimorfica.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E09_CastAInterfaz_Resuelto {
    interface Pagable { void pagar(double importe); }
    static class Tarjeta implements Pagable {
        public void pagar(double importe) {
            System.out.println("Pagado " + importe);
        }
    }
    public static void main(String[] args) {
        Pagable medio;
        Tarjeta tarjeta;

        medio = new Tarjeta();
        medio.pagar(19.99);
        tarjeta = (Tarjeta) medio;
        System.out.println("Cast OK: " + (tarjeta != null));
    }
}
