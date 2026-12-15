package ev3.ut6_pooavanzadaestructuras.u04interfaces.ejercicios.resueltos;

/**
 * OBJETIVO: Array de Impuesto[] con dos implementaciones y total.
 *
 * SOLUCIÓN: Polimorfismo de interfaces.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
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
        Impuesto[] impuestos;
        double base, suma;
        int indice;
        impuestos = new Impuesto[] { new Iva(), new Igic() };
        base = 100;
        suma = 0;
        for (indice = 0; indice < impuestos.length; indice++) {
            suma += impuestos[indice].aplicar(base);
        }
        System.out.println("Impuesto total sobre " + base + ": " + suma);
    }
}
