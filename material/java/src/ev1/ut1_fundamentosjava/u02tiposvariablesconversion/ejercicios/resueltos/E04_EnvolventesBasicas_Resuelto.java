package ev1.ut1_fundamentosjava.u02tiposvariablesconversion.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Declara un {@code Integer} 123456, un {@code Double} 3.1415926535,
 * un {@code Character} A, un {@code Boolean} true y un {@code String} con el texto
 * Hola, soy un texto. Imprime los cinco, uno por linea.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Las envolventes se asignan con el mismo literal que su primitivo.
 * {@code String} no es una envolvente: es una clase de texto y va entre comillas dobles.
 * Cada valor se imprime en su linea.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E04_EnvolventesBasicas_Resuelto {
    public static void main(String[] args) {
        Integer numeroEntero = 123456;
        Double numeroDecimal = 3.1415926535;
        Character letra = 'A';
        Boolean esVerdadero = true;
        String texto = "Hola, soy un texto";

        System.out.println(numeroEntero);
        System.out.println(numeroDecimal);
        System.out.println(letra);
        System.out.println(esVerdadero);
        System.out.println(texto);
    }
}
