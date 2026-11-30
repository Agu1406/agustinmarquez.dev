package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Parte de Hola mundo en un StringBuilder. Inserta bello con un espacio entre las dos
 * palabras y despues inserta >> al principio. Muestra cada paso.
 *
 * SOLUCIÓN: insert(posicion, texto) mete el texto en esa posicion y desplaza el resto. La
 * posicion 4 es la del espacio entre Hola y mundo, asi que insertar ahi deja la palabra nueva
 * en medio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E23_InsertEnPosicion_Resuelto {
    public static void main(String[] args) {
        StringBuilder frase = new StringBuilder("Hola mundo");

        frase.insert(4, " bello");
        System.out.println("Paso 1: " + frase);
        frase.insert(0, ">> ");
        System.out.println("Paso 2: " + frase);
    }
}
