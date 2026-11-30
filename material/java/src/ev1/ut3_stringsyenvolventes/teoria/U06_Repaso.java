package ev1.ut3_stringsyenvolventes.teoria;

/**
 * Teoria 3.6: repaso de Strings y envolventes.
 *
 * Objetivo: juntar en un solo programa lo visto en los cinco bloques anteriores. Inmutabilidad
 * (U01), metodos de {@code String} (U02), {@code StringBuilder} (U03), conversion con envolventes
 * (U04) y comparacion con {@code equals} (U05).
 *
 * Ejemplo: se parte una lista de notas en texto, se convierten a numeros, se acumula un resumen
 * y se comprueba el resultado con equals.
 *
 * Bloque anterior: {@link U05_CompararStringsEquals}. Los ejercicios del E01 al E50 cubren cada
 * bloque en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see U01_StringInmutabilidad
 * @see U02_MetodosString
 * @see U03_StringBuilder
 * @see U04_Envolventes
 * @see U05_CompararStringsEquals
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U06_Repaso {

    public static void main(String[] args) {
        String lineaNotas = "  7, 5, abc, 9 ,10  ";
        String[] partes;
        StringBuilder resumen = new StringBuilder();
        String textoLimpio;
        int nota;
        int suma = 0;
        int validas = 0;
        int posicion;

        // U01 y U02: trim devuelve un String nuevo; split separa por comas
        textoLimpio = lineaNotas.trim();
        partes = textoLimpio.split(",");

        // U03: un StringBuilder acumula el resumen sin crear Strings intermedios
        resumen.append("Notas validas:");
        for (posicion = 0; posicion < partes.length; posicion++) {
            try {
                // U04: parseInt convierte el texto; trim quita espacios de cada parte
                nota = Integer.parseInt(partes[posicion].trim());
                suma += nota;
                validas++;
                resumen.append(' ').append(nota);
            } catch (NumberFormatException excepcion) {
                System.out.println("Se ignora: " + partes[posicion].trim());
            }
        }
        System.out.println(resumen);
        System.out.println("Validas: " + validas + ", suma: " + suma);

        // U05: comparar contenido con equals, nunca con ==
        if ("Notas validas: 7 5 9 10".equals(resumen.toString())) {
            System.out.println("El resumen coincide");
        } else {
            System.out.println("El resumen es distinto");
        }
    }
}
