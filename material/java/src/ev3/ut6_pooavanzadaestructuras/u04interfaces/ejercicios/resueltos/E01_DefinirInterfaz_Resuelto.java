package ev3.ut6_pooavanzadaestructuras.u04interfaces.ejercicios.resueltos;

/**
 * OBJETIVO: Define interfaz Impuesto con double aplicar(double base). Sin implementar aun en main.
 *
 * SOLUCIÓN: La interfaz declara el contrato sin cuerpo.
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

    public static void main(String[] args) {
        System.out.println("Interfaz Impuesto lista para implementar");
    }
}
