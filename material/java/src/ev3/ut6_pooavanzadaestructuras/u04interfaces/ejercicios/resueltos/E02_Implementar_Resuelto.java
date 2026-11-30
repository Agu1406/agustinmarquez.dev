package ev3.ut6_pooavanzadaestructuras.u04interfaces.ejercicios.resueltos;

/**
 * OBJETIVO: Clase IvaGeneral implements Impuesto con 21%.
 *
 * SOLUCIÓN: implements obliga a aplicar.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E02_Implementar_Resuelto {
    interface Impuesto { double aplicar(double base); }
    static class IvaGeneral implements Impuesto {
        public double aplicar(double base) { return base * 1.21; }
    }
    public static void main(String[] args) {
        Impuesto iva = new IvaGeneral();
        System.out.println(iva.aplicar(100));
    }
}
