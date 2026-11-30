package ev1.ut1_fundamentosjava.u02tiposvariablesconversion.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con el {@code double} 9.99, el {@code int} 300 y el {@code double} 2.5
 * ya declarados, convierte el 9.99 a {@code int}, el 300 a {@code byte} y el 2.5 a
 * {@code float}. Imprime los tres resultados e indica en un comentario cual pierde
 * informacion y por que.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code (int) 9.99} se queda en 9 (los decimales se ignoran, no se
 * redondean). {@code (byte) 300} da 44 porque 300 no cabe en un {@code byte} (-128 a 127)
 * y se desborda. {@code (float) 2.5} no pierde nada.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E07_CasteoEstrechamiento_Resuelto {
    public static void main(String[] args) {
        double precioConDecimales = 9.99;
        int numeroGrande = 300;
        double mediaDecimal = 2.5;
        int precioTruncado;
        byte numeroEnByte;
        float mediaEnFloat;

        precioTruncado = (int) precioConDecimales;
        numeroEnByte = (byte) numeroGrande;
        mediaEnFloat = (float) mediaDecimal;

        System.out.println(precioTruncado);
        System.out.println(numeroEnByte);
        System.out.println(mediaEnFloat);

        // Pierden informacion el int (se pierden los decimales) y el byte (300 no cabe y se desborda)
    }
}
