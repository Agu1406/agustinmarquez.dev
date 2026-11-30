package ev3.ut6_pooavanzadaestructuras.u03abstraccion.ejercicios.resueltos;

/**
 * OBJETIVO: Informe abstracto con plantilla generar() que llama a encabezado(), cuerpo(), pie().
 *
 * SOLUCIÓN: Plantilla: metodo final llama a pasos abstractos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E06_PlantillaMetodo_Resuelto {

    abstract static class Informe {
        final void generar() {
            encabezado();
            cuerpo();
            pie();
        }
        abstract void encabezado();
        abstract void cuerpo();
        abstract void pie();
    }
    static class VentasInforme extends Informe {
        @Override
        void encabezado() {
            System.out.println("=== Ventas ===");
        }

        @Override
        void cuerpo() {
            System.out.println("Linea 1");
            System.out.println("Linea 2");
        }

        @Override
        void pie() {
            System.out.println("=== Fin ===");
        }
    }

    public static void main(String[] args) {
        VentasInforme informe;

        informe = new VentasInforme();
        informe.generar();
    }
}
