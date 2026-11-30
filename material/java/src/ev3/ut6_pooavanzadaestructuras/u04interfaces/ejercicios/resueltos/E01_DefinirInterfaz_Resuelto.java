package ev3.ut6_pooavanzadaestructuras.u04interfaces.ejercicios.resueltos;

/**
 * OBJETIVO: Define la interfaz Impuesto con double aplicar(double base). Implementa una clase
 * Iva21 y calcula el importe sobre 100 euros en main.
 *
 * SOLUCIÓN: La interfaz fija el contrato sin cuerpo. Iva21 lo cumple con un 21 por ciento. El
 * metodo main crea el objeto y muestra base, tipo y resultado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_DefinirInterfaz_Resuelto {

    interface Impuesto {
        double aplicar(double baseImponible);
    }

    static class Iva21 implements Impuesto {

        @Override
        public double aplicar(double baseImponible) {
            return baseImponible * 0.21;
        }
    }

    public static void main(String[] args) {
        Impuesto iva;
        double base;
        double cuota;

        iva = new Iva21();
        base = 100.0;
        cuota = iva.aplicar(base);

        System.out.println("Base: " + base + " €");
        System.out.println("IVA 21%: " + cuota + " €");
        System.out.println("Total: " + (base + cuota) + " €");
    }
}