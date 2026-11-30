package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

/**
 * OBJETIVO: Explica IoC imprimiendo quien controla la creacion del objeto.
 *
 * SOLUCIÓN: Mensajes contrastando new manual vs contenedor.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_DefinirIoC_Resuelto {
    public static void main(String[] args) {
        System.out.println("Sin IoC: el cliente hace new Servicio()");
        System.out.println("Con IoC: el contenedor crea y entrega el Servicio");
    }
}
