package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

/**
 * OBJETIVO: Crea tres metodos void, paso1, paso2 y paso3, que impriman Paso 1, Paso 2 y Paso 3. En
 * main llama a paso1, paso2, paso3 y otra vez paso2.
 *
 * SOLUCIÓN: El orden de ejecucion lo marcan las llamadas de main, no el orden en que estan
 * escritos los metodos en la clase.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_OrdenDeLlamadas_Resuelto {
    public static void paso3() {
        System.out.println("Paso 3: mostrar resultado");
    }

    public static void paso1() {
        System.out.println("Paso 1: leer datos");
    }

    public static void paso2() {
        System.out.println("Paso 2: calcular");
    }

    public static void main(String[] args) {
        paso1();
        paso2();
        paso3();
        paso2();
    }
}
