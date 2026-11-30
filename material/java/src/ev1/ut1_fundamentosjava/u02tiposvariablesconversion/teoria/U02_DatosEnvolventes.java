package ev1.ut1_fundamentosjava.u02tiposvariablesconversion.teoria;

/**
 * <p><b>OBJETIVO:</b> Conocer las clases envolventes de los ocho primitivos
 * ({@code Byte}, {@code Short}, {@code Integer}, {@code Long}, {@code Float},
 * {@code Double}, {@code Character} y {@code Boolean}), que son objetos y no tipos
 * primitivos, y ver de pasada un {@code String}.</p>
 *
 * <p>Todo lo de {@code String} (metodos, comparacion, inmutabilidad) se estudia
 * con detalle en UT3; aqui solo se declara y se imprime.</p>
 *
 * <p>Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, E04 y E05.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class U02_DatosEnvolventes {
    public static void main(String[] args) {
        Byte envolventeByte = 42;
        Short envolventeShort = 32000;
        Integer envolventeInteger = 123456;
        Long envolventeLong = 123456789L;
        Float envolventeFloat = 3.14f;
        Double envolventeDouble = 3.1415926535;
        Character envolventeCharacter = 'A';
        Boolean envolventeBoolean = true;
        String texto = "Hola, soy un texto";

        System.out.println("Byte: " + envolventeByte);
        System.out.println("Short: " + envolventeShort);
        System.out.println("Integer: " + envolventeInteger);
        System.out.println("Long: " + envolventeLong);
        System.out.println("Float: " + envolventeFloat);
        System.out.println("Double: " + envolventeDouble);
        System.out.println("Character: " + envolventeCharacter);
        System.out.println("Boolean: " + envolventeBoolean);

        /*
         * Las envolventes guardan constantes utiles, como el valor minimo y maximo
         * de cada tipo, sin tener que memorizar los numeros.
         */
        System.out.println("\nInteger minimo: " + Integer.MIN_VALUE);
        System.out.println("Integer maximo: " + Integer.MAX_VALUE);

        /*
         * String NO es un primitivo ni una envolvente: es una clase de texto.
         * Se escribe entre comillas dobles. Su estudio completo esta en UT3.
         */
        System.out.println("\nString: " + texto);
    }
}
