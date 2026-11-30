package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.resueltos;

/**
 * OBJETIVO: El método calcularMedia divide la suma entre la cantidad de notas. Añade dentro
 * del método una aserción (precondición) que compruebe que cantidad es mayor que cero, con
 * un mensaje claro. Después prueba con -ea llamando con cantidad 0.
 *
 * SOLUCIÓN: La precondición {@code assert cantidad > 0} va al principio del método, antes
 * de dividir. Con cantidad 3 pasa y la media es 8.0. Con cantidad 0 y -ea salta
 * AssertionError con el mensaje, que apunta al error del que llama al método.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_AsercionPrecondicion_Resuelto {

    public static double calcularMedia(int suma, int cantidad) {
        assert cantidad > 0 : "La cantidad de notas debe ser mayor que cero";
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
