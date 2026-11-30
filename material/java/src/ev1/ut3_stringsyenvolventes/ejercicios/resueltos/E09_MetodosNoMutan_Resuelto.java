package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Aplica toUpperCase y trim a '  hola  ' sin guardar el resultado y muestra que el
 * original no cambia. Repite guardando el resultado en otra variable.
 *
 * SOLUCIÓN: Los metodos de String devuelven un String nuevo. Si no se guarda el resultado, se
 * pierde y el original queda igual.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_MetodosNoMutan_Resuelto {
    public static void main(String[] args) {
        String texto = "  hola  ";
        String mayusculas;
        String limpio;

        texto.toUpperCase();
        texto.trim();
        System.out.println("original: [" + texto + "]");
        mayusculas = texto.toUpperCase();
        limpio = texto.trim();
        System.out.println("mayusculas: [" + mayusculas + "]");
        System.out.println("limpio: [" + limpio + "]");
    }
}
