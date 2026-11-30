package ev1.ut1_fundamentosjava.u02tiposvariablesconversion.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con el {@code char} a y el {@code int} 100 ya declarados, obten el
 * codigo numerico de la a, el {@code char} que corresponde al 100, la letra siguiente a la a
 * y la a en mayuscula. Para la mayuscula resta 32 al codigo. Imprime los cuatro resultados,
 * uno por linea.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code (int) 'a'} da 97. {@code (char) 100} da la letra d. Al sumar o
 * restar a un {@code char} el resultado es un {@code int}, asi que hay que volver a
 * castear con {@code (char)}: {@code 'a' + 1} es la b y {@code 'a' - 32} (codigo 65) es la A.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E08_CasteoChar_Resuelto {
    public static void main(String[] args) {
        char letraMinuscula = 'a';
        int codigoCien = 100;
        int codigoLetra;
        char letraDelCodigo;
        char letraSiguiente;
        char letraMayuscula;

        codigoLetra = (int) letraMinuscula;
        letraDelCodigo = (char) codigoCien;
        letraSiguiente = (char) (letraMinuscula + 1);
        letraMayuscula = (char) (letraMinuscula - 32);

        System.out.println(codigoLetra);
        System.out.println(letraDelCodigo);
        System.out.println(letraSiguiente);
        System.out.println(letraMayuscula);
    }
}
