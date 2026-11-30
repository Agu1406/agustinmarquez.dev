package ev1.ut1_fundamentosjava.u02tiposvariablesconversion.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con el {@code int} 25 y el {@code Double} 7.9 ya declarados, crea un
 * {@code Integer} con {@code valueOf}, otro {@code Integer} por autoboxing, vuelve a sacar un
 * {@code int} por unboxing y obten con {@code intValue} y {@code doubleValue} los primitivos
 * del {@code Double}. Imprime los cinco resultados, uno por linea.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code Integer.valueOf(numeroPrimitivo)} envuelve el 25 de forma
 * explicita. El autoboxing lo hace Java solo con una simple asignacion, y el unboxing
 * hace lo contrario. {@code intValue} sobre 7.9 trunca a 7 y {@code doubleValue} devuelve
 * el 7.9 como primitivo.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E09_AutoboxingValueOf_Resuelto {
    public static void main(String[] args) {
        int numeroPrimitivo = 25;
        Double precioEnvuelto = 7.9;
        Integer envueltoConValueOf;
        Integer envueltoPorAutoboxing;
        int desenvueltoPorUnboxing;
        int precioEntero;
        double precioDecimal;

        envueltoConValueOf = Integer.valueOf(numeroPrimitivo);
        envueltoPorAutoboxing = numeroPrimitivo;
        desenvueltoPorUnboxing = envueltoPorAutoboxing;
        precioEntero = precioEnvuelto.intValue();
        precioDecimal = precioEnvuelto.doubleValue();

        System.out.println(envueltoConValueOf);
        System.out.println(envueltoPorAutoboxing);
        System.out.println(desenvueltoPorUnboxing);
        System.out.println(precioEntero);
        System.out.println(precioDecimal);
    }
}
