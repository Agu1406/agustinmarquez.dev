package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Con un StringBuilder que contenga Hola mundo, pasa la primera letra a minuscula con
 * setCharAt y cambia la palabra mundo por Java con replace. Muestra cada paso.
 *
 * SOLUCIÓN: setCharAt cambia un solo caracter en su posicion. replace(inicio, fin, texto)
 * sustituye ese tramo por el texto nuevo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E26_SetCharAtYReplace_Resuelto {
    public static void main(String[] args) {
        StringBuilder frase = new StringBuilder("Hola mundo");

        frase.setCharAt(0, 'h');
        System.out.println("Tras setCharAt: " + frase);
        frase.replace(5, 10, "Java");
        System.out.println("Tras replace: " + frase);
    }
}
