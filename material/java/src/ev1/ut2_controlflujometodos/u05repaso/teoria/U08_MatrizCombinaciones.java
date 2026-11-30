package ev1.ut2_controlflujometodos.u05repaso.teoria;

/**
 * Teoria: matriz de combinaciones bucle + condicional y mapa de ejercicios.
 *
 * Objetivo: saber que patron practicar segun el enunciado del examen.
 *
 * Como elegir el bucle en un enunciado nuevo:
 * Rango fijo 1..N o recorrer un array: for.
 * Condicion que puede no ejecutarse nunca: while.
 * Menu o validar entrada al menos una vez: do-while.
 *
 * Como elegir la condicional:
 * Una sola comprobacion o filtro: if.
 * Dos ramas excluyentes: if-else (o cadena if-else if).
 * Muchos casos sobre el mismo valor: switch.
 *
 * Bloques teoricos: {@link U02_ForConCondicionales} a {@link U07_MenusConTeclado}.
 * Practica final: {@code practicas/pruebaslibres2023/}.
 *
 * El main imprime la matriz de ejercicios por combinacion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 08/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U08_MatrizCombinaciones {

    public static void main(String[] args) {
        System.out.println("Matriz de combinaciones UT2 (numero de ejercicio E{NN})");
        System.out.println("bucle    | if            | if-else        | switch");
        System.out.println("for      | 1, 8, 17, 20  | 5, 14, 23, 29  | 3, 11, 26");
        System.out.println("while    | 9, 24         | 2, 12, 21, 27  | 6, 15, 18, 30");
        System.out.println("do-while | 4, 13, 28     | 7, 16, 19      | 10, 22, 25");
    }
}
