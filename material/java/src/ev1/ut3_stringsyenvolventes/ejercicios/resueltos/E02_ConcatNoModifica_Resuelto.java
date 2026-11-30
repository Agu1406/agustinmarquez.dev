package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Crea el String Hola y otro con concat(" mundo") sin tocar el original. Muestra los
 * dos y comprueba con equals que el original sigue siendo Hola.
 *
 * SOLUCIÓN: concat devuelve un String nuevo. El original no cambia porque String es inmutable,
 * y equals lo confirma.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_ConcatNoModifica_Resuelto {
    public static void main(String[] args) {
        String original = "Hola";
        String ampliado;
        boolean sigueIgual;

        ampliado = original.concat(" mundo");
        sigueIgual = original.equals("Hola");
        System.out.println("original: " + original);
        System.out.println("ampliado: " + ampliado);
        System.out.println("original sigue siendo Hola: " + sigueIgual);
    }
}
