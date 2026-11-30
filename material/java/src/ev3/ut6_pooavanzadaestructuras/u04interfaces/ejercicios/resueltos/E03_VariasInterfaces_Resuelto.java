package ev3.ut6_pooavanzadaestructuras.u04interfaces.ejercicios.resueltos;

/**
 * OBJETIVO: Impuesto y Formateable en la misma clase.
 *
 * SOLUCIÓN: Una clase puede implementar varias interfaces.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E03_VariasInterfaces_Resuelto {
    interface Impuesto { double aplicar(double base); }
    interface Etiquetable { String etiqueta(); }
    static class Producto implements Impuesto, Etiquetable {
        public double aplicar(double base) { return base * 1.10; }
        public String etiqueta() { return "Producto"; }
    }
    public static void main(String[] args) {
        Producto p = new Producto();
        System.out.println(p.etiqueta() + " " + p.aplicar(50));
    }
}
