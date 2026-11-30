package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Guarda Java en una variable y copia la referencia en otra. Comprueba con == que
 * apuntan al mismo objeto, modifica la primera con + y comprueba que la segunda no cambia.
 *
 * SOLUCIÓN: Al copiar la referencia, ambas variables apuntan al mismo String. Al hacer + se
 * crea otro objeto y solo la primera variable apunta a el.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_ReferenciaMisma_Resuelto {
    public static void main(String[] args) {
        String a = "Java";
        String b = a;

        System.out.println("a == b antes: " + (a == b));
        a = a + " 17";
        System.out.println("a: " + a);
        System.out.println("b: " + b);
        System.out.println("a == b despues: " + (a == b));
    }
}
