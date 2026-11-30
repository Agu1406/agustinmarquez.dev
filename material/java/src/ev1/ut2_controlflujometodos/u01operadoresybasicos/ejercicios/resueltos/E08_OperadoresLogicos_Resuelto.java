package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con {@code mayorDeEdad = true}, {@code tieneEntrada = false} y
 * {@code esSocio = true}, muestra {@code mayorDeEdad && tieneEntrada},
 * {@code mayorDeEdad || tieneEntrada}, {@code !tieneEntrada} y
 * {@code tieneEntrada || esSocio}.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code &&} exige las dos partes, {@code ||} basta con una y {@code !} invierte.
 * Salen false, true, true y true.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E08_OperadoresLogicos_Resuelto {
    public static void main(String[] args) {
        boolean mayorDeEdad = true;
        boolean tieneEntrada = false;
        boolean esSocio = true;

        System.out.println("mayorDeEdad && tieneEntrada -> " + (mayorDeEdad && tieneEntrada));
        System.out.println("mayorDeEdad || tieneEntrada -> " + (mayorDeEdad || tieneEntrada));
        System.out.println("!tieneEntrada               -> " + (!tieneEntrada));
        System.out.println("tieneEntrada || esSocio     -> " + (tieneEntrada || esSocio));
    }
}
