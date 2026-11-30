package ev3.ut6_pooavanzadaestructuras.u03abstraccion.ejercicios.pendientes;

/**
 * OBJETIVO: Informe abstracto con plantilla generar() que llama a encabezado(), cuerpo(), pie().
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E06_PlantillaMetodo_Pendiente {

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
    public static void main(String[] args) {
        // TODO: subclase VentasInforme
    }
}
