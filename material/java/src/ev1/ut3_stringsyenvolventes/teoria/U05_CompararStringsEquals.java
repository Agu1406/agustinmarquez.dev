package ev1.ut3_stringsyenvolventes.teoria;

/**
 * Teoria 3.5: comparar {@link String} con equals.
 *
 * Objetivo: entender por que {@code ==} no sirve para comparar el contenido de dos
 * {@code String} y usar {@code equals} / {@code equalsIgnoreCase}. Poner la constante delante
 * ({@code "XOVE".equals(texto)}) evita un fallo si la variable es {@code null}.
 *
 * Bloque anterior: {@link U04_Envolventes}. Siguiente: {@link U06_Repaso}.
 * Relacionado con la practica Galicia tarifas (U2T1). Practica del bloque en
 * {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E41 al E50.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 18/11/2026
 * @see U04_Envolventes
 * @see U06_Repaso
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_CompararStringsEquals {

    public static void main(String[] args) {
        String literal = "XOVE";
        String otroLiteral = "XOVE";
        String desdeTeclado;
        String vacio = null;

        /*
         * MAL para contenido: == pregunta si son EL MISMO objeto en memoria.
         * Dos literales iguales a veces comparten objeto (pool), y parece que
         * funciona... hasta que el texto viene del Scanner.
         */
        System.out.println("literal == otroLiteral -> " + (literal == otroLiteral));

        // Simulamos un texto leido: new String crea otro objeto
        desdeTeclado = new String("XOVE");
        System.out.println("literal == desdeTeclado -> " + (literal == desdeTeclado));
        System.out.println("literal.equals(desdeTeclado) -> " + literal.equals(desdeTeclado));
        System.out.println("equalsIgnoreCase(\"xove\") -> " + literal.equalsIgnoreCase("xove"));

        // Con null, la constante delante no falla
        System.out.println("\"XOVE\".equals(null) -> " + "XOVE".equals(vacio));
    }
}
