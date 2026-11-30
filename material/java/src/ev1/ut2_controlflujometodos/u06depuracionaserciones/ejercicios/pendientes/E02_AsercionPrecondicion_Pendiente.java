package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.pendientes;

/**
 * OBJETIVO: El método calcularMedia divide la suma entre la cantidad de notas. Añade dentro
 * del método una aserción (precondición) que compruebe que cantidad es mayor que cero, con
 * un mensaje claro. Después prueba con -ea llamando con cantidad 0.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_AsercionPrecondicion_Pendiente {

    public static double calcularMedia(int suma, int cantidad) {
        // TODO: precondicion con assert
        return (double) suma / cantidad;
    }

    public static void main(String[] args) {
        int sumaNotas = 24;
        int numeroNotas = 3;
        double media;

        media = calcularMedia(sumaNotas, numeroNotas);
        System.out.println("Media = " + media);
    }
}
