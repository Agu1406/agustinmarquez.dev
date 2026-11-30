package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Llama a concat sobre Agustin sin guardar el resultado y muestra que el nombre no
 * cambia. Despues asigna el resultado a la misma variable y vuelve a mostrarlo.
 *
 * SOLUCIÓN: La primera llamada crea un String que se pierde. La segunda guarda el resultado en
 * la variable, que pasa a apuntar al texto nuevo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_ConcatSinAsignar_Resuelto {
    public static void main(String[] args) {
        String nombre = "Agustin";

        nombre.concat(" Pina");
        System.out.println("Sin asignar: " + nombre);
        nombre = nombre.concat(" Pina");
        System.out.println("Asignando: " + nombre);
    }
}
