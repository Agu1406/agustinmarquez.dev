package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con {@code valor = 37}, muestra el valor de los bits 0, 1 y 2
 * con la expresión {@code (valor >> n) & 1}.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> 37 es {@code 00100101}. Se desplaza el bit que interesa al final y se enmascara con 1.
 * Salen 1, 0 y 1.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E37_ComprobarBit_Resuelto {
    public static void main(String[] args) {
        int valor = 37;

        System.out.println((valor >> 0) & 1);
        System.out.println((valor >> 1) & 1);
        System.out.println((valor >> 2) & 1);
    }
}
