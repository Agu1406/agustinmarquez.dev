package ev3.ut6_pooavanzadaestructuras.u04interfaces.ejercicios.resueltos;

/**
 * OBJETIVO: Array de Impuesto[] con dos implementaciones y total.
 *
 * SOLUCIÓN: Polimorfismo de interfaces.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E10_RepasoInterfaces_Resuelto {
    interface Impuesto { double aplicar(double base); }
    static class Iva implements Impuesto {
        public double aplicar(double base) { return base * 0.21; }
    }
    static class Igic implements Impuesto {
        public double aplicar(double base) { return base * 0.07; }
    }
    public static void main(String[] args) {
        Impuesto[] impuestos = { new Iva(), new Igic() };
        double base = 100;
        double suma = 0;
        int indice;
        for (indice = 0; indice < impuestos.length; indice++) {
            suma += impuestos[indice].aplicar(base);
        }
        System.out.println("Impuesto total sobre " + base + ": " + suma);
    }
}
