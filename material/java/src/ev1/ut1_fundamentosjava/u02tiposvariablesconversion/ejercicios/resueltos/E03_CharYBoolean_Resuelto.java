package ev1.ut1_fundamentosjava.u02tiposvariablesconversion.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Declara un {@code char} con la letra Z, otro {@code char} con el
 * numero 66 (Java lo muestra como letra), un {@code boolean} con valor true y otro con
 * valor false. Imprime los cuatro, uno por linea.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Un {@code char} se escribe entre comillas simples. Si se le asigna
 * el numero 66, Java guarda el simbolo con ese codigo, la letra B. Un {@code boolean}
 * solo admite {@code true} o {@code false}, sin comillas.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E03_CharYBoolean_Resuelto {
    public static void main(String[] args) {
        char letraZeta = 'Z';
        char letraPorCodigo = 66;
        boolean esVerdadero = true;
        boolean esFalso = false;

        System.out.println(letraZeta);
        System.out.println(letraPorCodigo);
        System.out.println(esVerdadero);
        System.out.println(esFalso);
    }
}
